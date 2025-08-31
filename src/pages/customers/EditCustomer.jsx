import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'react-toastify';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import CustomersService from "../../services/CustomersService";
import Select from 'react-select'
import { industryOptions, currencyOptions, empoyeeCountOptions, companyTypeOptions } from '../../utils/OptionUtils';
import SelectTag from '../../components/SelectTag';
import { Country, State, City } from 'country-state-city';
import { customerStatusOptions } from '../../utils/OptionUtils';
import AsyncSearchOrCreateField from '../../components/AsyncSearchOrCreateField';
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import { useNavigate } from 'react-router-dom';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import CustomCategoryService from '../../services/CustomCategoryService';
import AsyncSelect from 'react-select/async';
import TagsInput from '../../components/TagsInput';
import CustomMobileNumberInput from '../../components/CustomMobileNumberInput';

const EditCustomer = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset, control, formState: { errors }, setValue, watch, getValues } = useForm();
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  const { showFullSidebar } = useSidebar();
  const [selectedCustomerCategory, setSelectedCustomerCategory] = useState(null);
  const [tags, setTags] = useState([]);

  const handleUserData = (user) => {
    setUser(user);
  }

  const fetchCountries = useCallback(async () => {
    const countries = Country.getAllCountries().map((country) => ({
      value: country.isoCode,
      label: country.name,
    }));
    setCountryList(countries);
  }, []);
  const handleCountryChange = (selectedCountry) => {
    if (selectedCountry) {
      setSelectedCountry(selectedCountry);
      const states = State.getStatesOfCountry(selectedCountry.value).map(state => ({
        value: state.isoCode,
        label: state.name
      }));
      setStateList(states);
      setValue("state", null);
    } else {
      setStateList([]);
      setValue("state", null);
    }
  };

  const handleStateChange = (selectedState) => {
    if (selectedState && selectedCountry) {
      const cities = City.getCitiesOfState(selectedCountry.value || selectedCountry, selectedState.value).map(city => ({
        value: city.name,
        label: city.name
      }));
      setCityList(cities);
      setValue("city", null);
    } else {
      setCityList([]);
      setValue("city", null);
    }
  };

  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        const response = await CustomersService.get(id);
        const customerData = response?.data?.data;
        if (customerData.country && customerData.state) {
          setSelectedCountry(customerData.country);

          const states = State.getStatesOfCountry(customerData.country).map((state) => ({
            value: state.isoCode,
            label: state.name,
          }));
          setStateList(states);
          const cities = City.getCitiesOfState(customerData.country, customerData.state).map((city) => ({
            value: city.name,
            label: city.name,
          }));
          setCityList(cities);
        }
        if (customerData?.customerCategory) {
          setSelectedCustomerCategory({
            value: customerData.customerCategory.id,
            label: customerData.customerCategory.name
          });
        }
        reset(customerData);
        if (customerData.industry_type === "other") {
          setShowOtherInput(true);
        }

        const tags = formattedTags(customerData?.tags);
        setTags(tags);
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Error fetching customer data');
        console.error('Failed to load customer data', error);
      }
    };

    fetchCustomerData();
    fetchCountries();
  }, [id, reset, setValue, fetchCountries]);

  const formattedTags = (tags) => {
    if (typeof tags === "string") {
      try {
        tags = JSON.parse(tags);
      } catch (error) {
        console.error("Error parsing tags:", error);
        tags = [];
      }
    }

    const timestamp = new Date().getTime();
    return tags?.map((tag, index) => ({
      id: `${timestamp}-${index}`,
      text: tag,
    })) || [];
  };


  const onSubmit = async (data) => {
    try {
      data.tags = tags?.map(tag => tag.text) || [];
      const response = await CustomersService.update(id, { data });
      if (response.status === 200) {
        toast.success(response?.data?.message || 'Customer data updated successfully');
        reset(response.data.data);
        navigate(-1); // Go back to the previous page
      }
    } catch (error) {
      handleApiError(error);
      console.error('Error while updating customer data', error);
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
  };

  const fetchCustomerOptions = async (inputValue) => {
    try {
      if (!inputValue) return [];
      const response = await CustomersService.listAll(inputValue);
      if (response.status === 200 && response.data.success) {
        return response.data.data.map(customer => ({
          value: customer.id,
          label: customer.company
        }));
      }
    } catch (error) {
      console.error("Error fetching customer options:", error);
    }
    return [];
  };

  const fetchCustomerCategoriesOptions = async (inputValue) => {
    try {
      if (!inputValue) return [];
      const response = await CustomCategoryService.list({
        search: inputValue
      });
      if (response.status === 200 && response.data.success) {
        return response.data.data.map(customer => ({
          value: customer.id,
          label: customer.name,
          // isDisabled: (customer.parent_id === null ? true: false),
          // color: "#5243AA"
        }));
      }
    } catch (error) {
      console.error("Error fetching customer category options:", error);
    }
    return [];
  };

  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader
                title="Edit Customer"
                user={user}
                module="customer"
                buttons={[
                  {
                    label: "Back",
                    to: "/customer",
                    className: "btn btn-primary btn-sm"
                  }
                ]}
              />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row gy-3">
                    {/* Company Info */}
                    <div className="col-md-6">
                      <label className="form-label">Company Name</label>
                      <AsyncSearchOrCreateField
                        name="company"
                        label="company"
                        control={control}
                        register={register}
                        setValue={setValue}
                        errors={errors}
                        fetchOptions={(inputValue) => fetchCustomerOptions(inputValue)}
                        placeholder="Start typing..."
                        defaultValue={watch('company')}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Company Type</label>
                      <SelectTag
                        name="company_type"
                        control={control}
                        label="company type"
                        isRequired={true}
                        options={companyTypeOptions}
                      />
                      {errors.company_type && <div className="text-danger">{errors.company_type.message}</div>}
                    </div>

                    {/* GST Number */}
                    <div className="col-md-6">
                      <label className="form-label">GST Number</label>
                      <input type="text" {...register('gst_no')} className="form-control" />
                    </div>

                    {/* Phone */}
                    <div className="col-md-6">
                      <label className="form-label">Phone no</label>
                      <CustomMobileNumberInput
                        name="phone"
                        control={control}
                        errors={errors}
                        register={register}
                        isRequired={true}
                      />
                    </div>

                    {/* Website */}
                    <div className="col-md-6">
                      <label className="form-label">Website</label>
                      <input type="text" {...register('website')} className="form-control" />
                    </div>

                    {/* Industry Type */}
                    <div className="col-md-6">
                      <label className="form-label">Industry Type</label>
                      <Controller
                        name="industry_type"
                        control={control}
                        rules={{ required: "The industry field is required" }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={industryOptions}
                            placeholder="Select an industry"
                            isSearchable
                            classNamePrefix="react-select"
                            value={industryOptions.find(opt => opt.value === field.value) || null}
                            onChange={(selected) => {
                              field.onChange(selected?.value);
                              setShowOtherInput(selected?.value === 'other');
                              if (selected?.value !== 'other') {
                                setValue("specify_other", "");
                              }
                            }}
                          />
                        )}
                      />
                      {errors.industry_type && <div className="text-danger">{errors.industry_type.message}</div>}

                      {showOtherInput && (
                        <input
                          type="text"
                          {...register('specify_other')}
                          className="form-control mt-2"
                          placeholder="Please specify the industry"
                        />
                      )}
                    </div>

                    {/* Currency */}
                    <div className="col-md-6">
                      <label className="form-label">Currency</label>
                      <Controller
                        name="currency"
                        control={control}
                        rules={{ required: "The currency field is required" }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={currencyOptions}
                            placeholder="Select currency"
                            isSearchable
                            classNamePrefix="react-select"
                            value={currencyOptions.find(opt => opt.value === field.value) || null}
                            onChange={(selected) => field.onChange(selected?.value)}
                          />
                        )}
                      />
                      {errors.currency && <div className="text-danger">{errors.currency.message}</div>}
                    </div>

                    {/* Employee Count */}
                    <div className="col-md-6">
                      <label className="form-label">Employee Count</label>
                      <SelectTag
                        name="employee_count"
                        control={control}
                        label="employee count"
                        isRequired={true}
                        options={empoyeeCountOptions}
                      />
                      {errors.employee_count && <div className="text-danger">{errors.employee_count.message}</div>}
                    </div>

                    {/* Address */}
                    <div className="col-md-6">
                      <label className="form-label">Address</label>
                      <input type="text" {...register('address')} className="form-control" />
                    </div>

                    {/* Location: Country, State, City */}
                    <div className="col-md-6">
                      <label className="form-label">Country</label>
                      <SelectTag
                        name="country"
                        control={control}
                        label="Country"
                        options={countryList}
                        onChange={(selected) => {
                          handleCountryChange(selected);
                          setValue("state", null);
                          setValue("city", null);
                        }}
                      />
                      {errors.country && <div className="text-danger">{errors.country.message}</div>}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">State</label>
                      <SelectTag
                        name="state"
                        control={control}
                        label="State"
                        options={stateList}
                        onChange={(selected) => {
                          handleStateChange(selected);
                          setValue("city", null);
                        }}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">City</label>
                      <SelectTag name="city" control={control} label="City" options={cityList} />
                    </div>

                    {/* Zipcode */}
                    <div className="col-md-6">
                      <label className="form-label">Zipcode</label>
                      <input
                        type="text"
                        maxLength={6}
                        {...register('zipcode')}
                        onInput={handleInputChange}
                        className={`form-control ${errors.zipcode ? 'is-invalid' : ''}`}
                      />
                    </div>

                    {/* Official Email */}
                    <div className="col-md-6">
                      <label className="form-label">Official Email</label>
                      <input
                        type="text"
                        {...register('official_email', {
                          required: "Official email is required",
                          pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                            message: "Invalid email format"
                          }
                        })}
                        className={`form-control ${errors.official_email ? 'is-invalid' : ''}`}
                      />
                      {errors.official_email && <div className="text-danger">{errors.official_email.message}</div>}
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Anniversary</label>
                        <input
                          type="date"
                          {...register('anniversary', {
                          })}
                          className={`form-control ${errors.anniversary ? 'is-invalid' : ''}`}
                        />
                        {errors.anniversary && <span className="text-danger">{errors.anniversary.message}</span>}

                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">LinkedIn URL</label>
                        <input
                          type="text"
                          {...register('linkedin_url', {
                          })}
                          className={`form-control ${errors.linkedin_url ? 'is-invalid' : ''}`}
                        />
                        {errors.linkedin_url && <span className="text-danger">{errors.linkedin_url.message}</span>}
                      </div>
                    </div>

                    {/* Status */}
                    <div className="col-12 col-md-6">
                      <label className="form-label">Status</label>
                      <Controller
                        name="status"
                        control={control}
                        rules={{ required: "The status field is required" }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            options={customerStatusOptions}
                            placeholder="Select status"
                            isSearchable
                            classNamePrefix="react-select"
                            value={customerStatusOptions.find(opt => opt.value === field.value) || null}
                            onChange={(selected) => field.onChange(selected?.value)}
                          />
                        )}
                      />
                      {errors.status && <div className="text-danger">{errors.status.message}</div>}
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label">Category</label>
                        <Controller
                          name="cust_cat_id"
                          control={control}
                          render={({ field }) => (
                            <AsyncSelect
                              {...field}
                              loadOptions={fetchCustomerCategoriesOptions}
                              classNamePrefix="react-select"
                              className={`react-select-container ${errors.cust_cat_id ? 'is-invalid' : ''}`}
                              isClearable
                              isSearchable
                              onChange={(selectedOption) => {
                                setSelectedCustomerCategory(selectedOption);
                                field.onChange(selectedOption ? selectedOption.value : null);
                              }}
                              value={selectedCustomerCategory}

                            />
                          )}
                        />
                        {errors.cust_cat_id && <div className="text-danger">{errors.cust_cat_id.message}</div>}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <TagsInput tags={tags} setTags={setTags} />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">CIN Number</label>
                        <input
                          type="text"
                          {...register('cin_number', {
                            pattern: {
                              value: /^[A-Z0-9]{21}$/,
                              message: "CIN Number must be 21 characters long and contain only uppercase letters and digits"
                            },
                            maxLength: {
                              value: 25,
                              message: "Maximum length is 25 characters"
                            }
                          })}
                          className={`form-control ${errors.cin_number ? 'is-invalid' : ''}`}
                          onBlur={() => {
                            const cinValue = getValues('cin_number')?.trim();
                            if (cinValue) {
                              const formattedCIN = cinValue
                                .toUpperCase()
                                .replace(/[^A-Z0-9]/g, '')
                                .slice(0, 21);

                              setValue('cin', formattedCIN, { shouldValidate: true, shouldDirty: true });
                            }
                          }}

                        />
                        {errors.cin_number && <span className="text-danger">{errors.cin_number.message}</span>}
                      </div>
                    </div>
                  </div>



                  {/* Submit */}
                  <div className="text-end mt-4">
                    <button type="submit" className="btn btn-primary">Save</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditCustomer;
