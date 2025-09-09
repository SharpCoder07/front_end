import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'react-toastify';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import CustomersService from "../../services/CustomersService";
import { useNavigate } from 'react-router-dom';
import Select from 'react-select'
import { industryOptions, currencyOptions, empoyeeCountOptions, companyTypeOptions, genderOptions } from '../../utils/OptionUtils';
import { Country, State, City } from 'country-state-city';
import SelectTag from '../../components/SelectTag';
import DesignationService from '../../services/DesignationService';
import AsyncSelect from 'react-select/async';
import AsyncSearchOrCreateField from '../../components/AsyncSearchOrCreateField';
import MobileNumberInput from '../../components/MobileNumberInput';
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import CustomCategoryService from '../../services/CustomCategoryService';
import Tags from '../../components/Tags';
import CustomMobileNumberInput from '../../components/CustomMobileNumberInput';

const CreateCustomer = () => {
  const [showOtherInput, setShowOtherInput] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, control, formState: { errors, isSubmitting }, setValue, reset, getValues } = useForm();
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [user, setUser] = useState({});
  const [showContactForm, setShowContactForm] = useState(false);
  const [selectedDesignation, setSelectedDesignation] = useState(null);
  const [selectedCustomerCategory, setSelectedCustomerCategory] = useState(null);
  const { showFullSidebar } = useSidebar();

  const handleUserData = (user) => {
    setUser(user);
  }

  const onSubmit = async (data) => {

    try {
      const response = await CustomersService.create({ data });
      if (response.status === 201) {
        toast.success(response?.data?.message || 'Customer created successfully');
        reset();
        setTimeout(() => {
          navigate('/customer');
        }, 1000);
      }
    } catch (error) {
      handleApiError(error);
      console.error('Error creating customer', error);
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
  };

  const fetchCountries = () => {
    const countries = Country.getAllCountries().map((country) => ({
      value: country.isoCode,
      label: country.name,
    }));
    setCountryList(countries);
  };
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
      const cities = City.getCitiesOfState(selectedCountry.value, selectedState.value).map(city => ({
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
    fetchCountries();
  }, []);

  const fetchDesignationOptions = async () => {
    try {
      const response = await DesignationService.listAll();
      if (response.status === 200) {
        return response?.data?.data.map((item) => ({
          value: item.id,
          label: item.name
        }));
      }
    } catch (error) {
      console.log(error)
    }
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
        search: inputValue,
        type: 'customer'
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
                title="Customer"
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
              <div className="container-fluid">
                <div className="card row p-4">
                  <form id="customer-form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="row">
                      <div className="col-12 col-md-6">
                        <div className="form-group">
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
                          />
                          {errors.company && <div className="text-danger">{errors.company.message}</div>}
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label htmlFor="company_type" className="form-label">Company Type</label>
                          <SelectTag
                            name="company_type"
                            control={control}
                            isRequired={true}
                            options={companyTypeOptions}
                            label="company type"
                          />
                          {errors.company_type && <div className="text-danger">{errors.company_type.message}</div>}
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">GST Number</label>
                          <input
                            type="text"
                            {...register('gst_no', {
                              maxLength: {
                                value: 15,
                                message: "The GST number must be 15 characters long."
                              },
                              pattern: {
                                value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}[Z]{1}[A-Z0-9]{1}$/,
                                message: "The GST number format is invalid."
                              }
                            })}
                            className="form-control"
                          />
                          {errors.gst_no && <div className="text-danger">{errors.gst_no.message}</div>}
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Phone no</label>
                          <CustomMobileNumberInput
                            name="phone"
                            control={control}
                            errors={errors}
                            register={register}
                            isRequired={true}
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Website</label>
                          <input
                            type="text"
                            {...register('website')}
                            className="form-control"
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Industry Type</label>
                          <Controller
                            name="industry_type"
                            control={control}
                            rules={{ required: "The industry field is required" }}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={industryOptions}
                                placeholder="Select"
                                isSearchable
                                classNamePrefix="react-select"
                                value={industryOptions.find(option => option.value === field.value) || null}
                                onChange={(selectedOption) => {
                                  field.onChange(selectedOption?.value);
                                  setShowOtherInput(selectedOption?.value === 'other');
                                }}
                              />
                            )}
                          />
                          {errors.industry_type && <span className="text-danger">{errors.industry_type.message}</span>}
                        </div>
                        {showOtherInput && (
                          <div className="form-group mt-2">
                            <input
                              type="text"
                              {...register('specify_other')}
                              className="form-control"
                              placeholder="Please specify the industry"
                            />
                          </div>
                        )}
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Currency</label>
                          <Controller
                            name="currency"
                            control={control}
                            rules={{ required: "The currency field is required" }}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={currencyOptions}
                                placeholder="Select"
                                isSearchable
                                classNamePrefix="react-select"
                                value={currencyOptions.find(option => option.value === field.value) || null}
                                onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                              />
                            )}
                          />
                          {errors.currency && <div className="text-danger">{errors.currency.message}</div>}
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Employee Count</label>
                          <SelectTag
                            name="employee_count"
                            control={control}
                            isRequired={true}
                            options={empoyeeCountOptions}
                            label="employee count"
                          />
                          {errors.employee_count && <div className="text-danger">{errors.employee_count.message}</div>}
                        </div>
                      </div>

                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Address</label>
                          <input
                            type="text"
                            {...register('address')}
                            className="form-control"
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Country</label>
                          <SelectTag
                            name="country"
                            control={control}
                            options={countryList}
                            onChange={(selectedCountry) => {
                              handleCountryChange(selectedCountry);
                              setValue("state", null);
                              setValue("city", null);
                            }}
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">State</label>
                          <SelectTag
                            name="state"
                            control={control}
                            options={stateList}
                            onChange={(selectedState) => {
                              handleStateChange(selectedState); // Fetch cities based on selected state
                              setValue("city", null);
                            }}
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <SelectTag
                            name="city"
                            control={control}
                            options={cityList}
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Zip Code</label>
                          <input
                            type="text"
                            maxLength={6}
                            {...register('zipcode')}
                            onInput={handleInputChange}
                            className={`form-control ${errors.zipcode ? 'is-invalid' : ''}`}
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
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
                          {errors.official_email && <span className="text-danger">{errors.official_email.message}</span>}

                        </div>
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
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label className="form-label">Qty</label>
                          <input
                            type="text"
                            {...register('quantity', {
                              required: "Quantity is required",
                              pattern: {
                                value: /^[0-9]+$/,
                                message: "Quantity must contain only digits"
                              }
                            })}
                            className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
                          />
                          {errors.quantity && <span className="text-danger">{errors.quantity.message}</span>}

                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label className="form-label">Category</label>
                          <Controller
                            name="cust_cat_id"
                            control={control}
                            rules={{ required: "Category is required" }}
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
                          <label className="form-label">Tags</label>
                          <Tags
                            name="tags"
                            control={control}
                            label="Tags"
                            errors={errors}
                            hasError={!!errors.tags}
                          />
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

                                setValue('cin_number', formattedCIN, { shouldValidate: true, shouldDirty: true });
                              }
                            }}

                          />
                          {errors.cin_number && <span className="text-danger">{errors.cin_number.message}</span>}
                        </div>
                      </div>

                      {/* Add Contact Person Section */}
                      <div className="col-12">
                        <button
                          type="button"
                          className="btn btn-primary mb-3 btn-sm"
                          onClick={() => setShowContactForm(prev => !prev)}                        >
                          Add Contact Person
                        </button>
                      </div>

                      {showContactForm && (
                        <fieldset className="mb-4 border p-3 rounded">
                          <legend className="visually-hidden">Contact Person Details</legend>
                          <div className="row">
                            <div className="col-md-6">
                              <div className="form-group">
                                <label className="form-label">First Name</label>
                                <input
                                  type="text"
                                  {...register('contact_person.first_name', { required: 'First name is required' })}
                                  className={`form-control ${errors.contact_person?.first_name ? 'is-invalid' : ''}`}
                                />
                                {errors.contact_person?.first_name && <div className="text-danger">{errors.contact_person.first_name.message}</div>}
                              </div>
                            </div>

                            <div className="col-md-6">
                              <div className="form-group">
                                <label className="form-label">Last Name</label>
                                <input
                                  type="text"
                                  {...register('contact_person.last_name', { required: 'Last name is required' })}
                                  className={`form-control ${errors.contact_person?.last_name ? 'is-invalid' : ''}`}
                                />
                                {errors.contact_person?.last_name && <div className="text-danger">{errors.contact_person.last_name.message}</div>}
                              </div>
                            </div>

                            <div className="col-md-6">
                              <div className="form-group">
                                <label className="form-label">Phone</label>
                                <MobileNumberInput
                                  name="contact_person.phone"
                                  control={control}
                                  isRequired={true}
                                  error={errors.contact_person?.phone}
                                />
                                {errors.contact_person?.phone && <div className="text-danger">{errors.contact_person.phone.message}</div>}
                              </div>
                            </div>

                            <div className="col-md-6">
                              <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                  type="email"
                                  {...register('contact_person.email', {
                                    required: "Email is required",
                                    pattern: {
                                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                      message: "Invalid email format"
                                    }
                                  })}
                                  className={`form-control ${errors.contact_person?.email ? 'is-invalid' : ''}`}
                                />
                                {errors.contact_person?.email && <div className="text-danger">{errors.contact_person.email.message}</div>}
                              </div>
                            </div>

                            <div className="col-md-6">
                              <div className="form-group">
                                <label className="form-label">Gender</label>
                                <Controller
                                  name="contact_person.gender"
                                  control={control}
                                  rules={{ required: "Gender is required" }}
                                  render={({ field }) => (
                                    <Select
                                      {...field}
                                      options={genderOptions}
                                      placeholder="Select gender"
                                      classNamePrefix="react-select"
                                      value={field.value ? { label: field.value, value: field.value } : null}
                                      onChange={(val) => field.onChange(val.value)}
                                    />
                                  )}
                                />
                                {errors.contact_person?.gender && <div className="text-danger">{errors.contact_person.gender.message}</div>}
                              </div>
                            </div>

                            <div className="col-md-6">
                              <div className="form-group">
                                <label className="form-label">Designation</label>
                                <Controller
                                  name="contact_person.designation_id"
                                  control={control}
                                  rules={{ required: "Designation is required" }}
                                  render={({ field }) => (
                                    <AsyncSelect
                                      {...field}
                                      loadOptions={fetchDesignationOptions}
                                      placeholder="Select designation"
                                      classNamePrefix="react-select"
                                      onChange={(selectedOption) => {
                                        setSelectedDesignation(selectedOption);
                                        field.onChange(selectedOption ? selectedOption.value : null);
                                      }}
                                      value={selectedDesignation}

                                    />
                                  )}
                                />
                                {errors.contact_person?.designation && <div className="text-danger">{errors.contact_person.designation.message}</div>}
                              </div>
                            </div>
                            <input type="hidden"
                              {...register('contact_person.is_contact_person')}
                              defaultValue={1} />
                          </div>
                        </fieldset>
                      )}

                    </div>
                    <div className="text-end">
                      <button type="submit" className="btn btn-primary btn-sm" disabled={isSubmitting}>
                        {isSubmitting ? 'Creating...' : 'Create'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateCustomer;
