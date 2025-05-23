import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import CustomersService from "../../services/CustomersService";
import 'react-toastify/dist/ReactToastify.css';
import Select from 'react-select'
import { industryOptions, currencyOptions, empoyeeCountOptions } from '../../utils/OptionUtils';
import SelectTag from '../../components/SelectTag';
import { Country, State, City } from 'country-state-city';
import { customerStatusOptions } from '../../utils/OptionUtils';

const EditCustomer = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset, control, formState: { errors }, setValue } = useForm();
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [user, setUser] = useState({});
  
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
        reset(customerData);
        if (customerData.industry_type === "other") {
          setShowOtherInput(true);
        }
      } catch (error) {
        console.error('Error fetching customer data', error);
        toast.error('Failed to load customer data');
      }
    };

    fetchCustomerData();
    fetchCountries();
  }, [id, reset, setValue, fetchCountries]);

  const onSubmit = async (data) => {
    try {
      const response = await CustomersService.update(id, { data });
      if (response.status === 200) {
        toast.success('Customer data updated successfully');
      }
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong');
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
  };

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader userData={handleUserData}/>
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title="Edit Customer" user={user} module='customer' button_label1="Back"
                link_to1="/customers" className1="btn btn-primary btn-sm" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-6 mb-3">
                      {/* Company Name */}
                      <div className="form-group">
                        <label className="form-label">Company Name</label>
                        <input
                          type="text"
                          {...register('company', { required: 'The company name field is required.', validate: value => typeof value === 'string' || 'Company must be a string.' })}
                          className={`form-control ${errors.company ? 'is-invalid' : ''}`}
                        />
                        {errors.company && <div className="text-danger">{errors.company.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* VAT Number */}
                      <div className="form-group">
                        <label className="mb-1">GST Number</label>
                        <input
                          type="text"
                          {...register('gst_no')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* Phone no */}
                      <div className="form-group">
                        <label className="mb-1">Phone no</label>
                        <input
                          type="tel"
                          maxLength={10}
                          {...register('phone', {
                            required: "The phone number field is required.",
                            minLength: {
                              value: 10,
                              message: "The phone number must be 10 digits number"
                            },
                            maxLength: {
                              value: 10,
                              message: "The phone number must be 10 digits number"
                            },
                            pattern: {
                              value: /^[0-9]+$/,
                              message: "Phone number must contain only digits"
                            }
                          })}
                          onInput={handleInputChange}
                          className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* Website */}
                      <div className="form-group">
                        <label className="mb-1">Website</label>
                        <input
                          type="text"
                          {...register('website')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* Group */}
                      <div className="form-group">
                        <label className="form-label">Industry Type</label>
                        <Controller
                          name="industry_type"
                          {...register('industry_type')}
                          control={control}
                          rules={{ required: "The industry field is required" }}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={industryOptions}
                              placeholder="Select an industry"
                              isSearchable
                              classNamePrefix="react-select"
                              value={industryOptions.find(option => option.value === field.value) || null}
                              onChange={(selectedOption) => {
                                field.onChange(selectedOption?.value);
                                setShowOtherInput(selectedOption?.value === 'other');
                                if (selectedOption?.value !== "Other") {
                                  setValue("specify_other", "");
                                }
                              }}
                            />
                          )}
                        />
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
                    <div className="col-12 col-md-6 mb-3">
                      {/* Currency */}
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
                              placeholder="Select a currency"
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
                    <div className="col-12 col-md-6 mb-3">
                      <div className="form-group">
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
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* Address */}
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <input
                          type="text"
                          {...register('address')}
                          className="form-control"
                        />
                      </div>
                    </div>

                  </div>
                  <div className="row">
                    <div className="col-12 col-md-6 mb-3">
                      {/* City */}
                      <div className="form-group">
                        <label className="form-label">Country</label>
                        <SelectTag
                          name="country"
                          control={control}
                          label="Country"
                          options={countryList}
                          onChange={(selectedCountry) => {
                            handleCountryChange(selectedCountry); // Fetch states based on selected country
                            setValue("state", null); // Clear dependent fields
                            setValue("city", null);
                          }}
                        />
                        {errors.country && <div className="text-danger">{errors.country.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* State */}
                      <div className="form-group">
                        <label className="form-label">State</label>
                        <SelectTag
                          name="state"
                          control={control}
                          label="State"
                          options={stateList}
                          onChange={(selectedState) => {
                            handleStateChange(selectedState); // Fetch cities based on selected state
                            setValue("city", null);
                          }}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      <div className="form-group">
                        <label className="form-label">City</label>
                        <SelectTag
                          name="city"
                          control={control}
                          label="City"
                          options={cityList}
                        />
                      </div>
                    </div>
                    {/* <div className="col-12 col-md-6 mb-3">
                      <div className="form-group">
                        <label className="mb-1 form-label">Quantity</label>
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
                        {errors.quantity && <span className="text-danger">Quantity is required</span>}

                      </div>
                    </div> */}
                    <div className="col-12 col-md-6 mb-3">
                      {/* Zipcode */}
                      <div className="form-group">
                        <label className="form-label">Zipcode</label>
                        <input
                          type="text"
                          maxLength={6}
                          {...register('zipcode')}
                          onInput={handleInputChange}
                          className={`form-control ${errors.zipcode ? 'is-invalid' : ''}`} />
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      <div className="form-group">
                        <label className="mb-1 form-label">Official Email</label>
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
                        {errors.official_email && <span className="text-danger">Official email is required</span>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* Status Dropdown */}
                      <div className="form-group">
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
                              value={customerStatusOptions.find(option => option.value === field.value) || null}
                              onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                            />
                          )}
                        />
                        {errors.status && <div className="text-danger">{errors.status.message}</div>}
                      </div>
                    </div>
                  </div>
                  <div className="text-end">
                    <button type="submit" className="btn btn-primary">
                      Save
                    </button>
                  </div>
                </form>
                <ToastContainer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditCustomer;
