import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';
import UsersService from '../../services/UsersService';
import Select from 'react-select';
import ProductService from '../../services/ProductService';
import { industryOptions, empoyeeCountOptions, profilingStatusOptions } from '../../utils/OptionUtils';
import { Country, State, City } from 'country-state-city';
import SelectTag from '../../components/SelectTag';

const EditProfiling = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset, control, setValue, formState: { errors } } = useForm({});
  const [assigneeList, setAssigneeList] = useState({});
  const [productList, setProductList] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      const profileResponse = await ProfilingService.getProfiling(id);
      const assigneeResponse = await UsersService.list();
      const productResponse = await ProductService.list();

      const profiling = profileResponse.data.data;
      const assignees = assigneeResponse.data.data;
      const products = productResponse.data.data;
      if (profiling) {
        const formattedAssignees = assignees.map((assignee) => ({
          value: assignee.id,
          label: assignee.name + '-' + assignee.email,
        }));

        const formattedProducts = products.map((product) => ({
          value: product.id,
          label: product.name,
        }));
        setAssigneeList(formattedAssignees);
        setProductList(formattedProducts);
        if (profiling.country && profiling.state) {
          setSelectedCountry(profiling.country);

          const states = State.getStatesOfCountry(profiling.country).map((state) => ({
            value: state.isoCode,
            label: state.name,
          }));
          setStateList(states);
          const cities = City.getCitiesOfState(profiling.country, profiling.state).map((city) => ({
            value: city.name,
            label: city.name,
          }));
          setCityList(cities);
        }
        reset({
          ...profiling,
          assigned_to: profiling.assignedTo
            ? formattedAssignees.find((a) => a.value === profiling.assignedTo.id) || null
            : null,
          product_id: profiling.product
            ? formattedProducts.find((a) => a.value === profiling.product.id) || null
            : null,

        });
        if (profiling.industry_type === "other") {
          setShowOtherInput(true);
        }
        setIsLoading(false);
      } else {
        toast.error('Profile data is empty or undefined');
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error fetching data', error);
      toast.error('Error fetching data');
      setIsLoading(false);
    }
  }, [id, reset]);



  const onSubmit = async (data) => {
    const requestBody = {
      data: {
        ...data,
        assigned_to: data.assigned_to?.value || null,
        product_id: data.product_id?.value || null,
      }
    };

    try {
      const response = await ProfilingService.updateProfiling(id, requestBody);
      if (response.status === 200) {
        toast.success('Profiling data updated successfully');
      }
    } catch (error) {
      console.error('Something went wrong', error);
      toast.error('Something went wrong while updating the data');
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e, maxLength) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, maxLength);
  };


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
    fetchData();
    fetchCountries();
  }, [fetchData, fetchCountries]);

  if (isLoading) {
    return <p>Loading...</p>; // Prevent rendering before data is loaded
  }

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title="Edit Profiling" button_label1="Back"
                link_to1="/profiling" className1="btn btn-primary btn-sm" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="row mb-4">
                      <div className="col-md-4">
                        <label className="form-label">Status</label>
                        <select {...register('status')}
                          className="form-select">
                          {profilingStatusOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        {errors?.status && <p className="text-danger">{errors?.status?.message}</p>}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Source</label>
                        <input
                          type="text"
                          {...register('source', {
                            required: 'The source field is required.'
                          })}
                          className={`form-control ${errors?.source ? 'is-invalid' : ''} `}
                        />
                        {errors?.source && <p className="invalid-feedback">{errors?.source?.message}</p>}
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label className="form-label">Assigned To</label>
                          <Controller
                            name="assigned_to"
                            control={control}
                            render={({ field }) => {
                              return (
                                <Select
                                  {...field}
                                  value={assigneeList.find(assignee => assignee.value === field.value?.value) || null}
                                  onChange={field.onChange}
                                  options={assigneeList}
                                  closeMenuOnSelect={true}
                                  isClearable={true}
                                />
                              )
                            }
                            }
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Product Name</label>
                        <Controller
                          name="product_id"
                          control={control}
                          defaultValue=""
                          render={({ field }) => {
                            return (
                              <Select
                                {...field}
                                value={field.value || null}
                                onChange={field.onChange}
                                options={productList}
                                closeMenuOnSelect={true}
                                isClearable={true}
                              />
                            )
                          }
                          }
                        />
                        {errors?.product_id && <div className="invalid-feedback">{errors?.product_id?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Name</label>
                        <input
                          type="text"
                          {...register('name', { required: 'The name field is required.', minLength: { value: 3, message: 'Name must be longer than or equal to 3 characters' } })}
                          className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                        />
                        {errors?.name && <div className="invalid-feedback">{errors?.name?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Email address</label>
                        <input
                          type="email"
                          {...register('email', { required: 'The email field is required.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' } })}
                          className={`form-control ${errors?.email ? 'is-invalid' : ''}`}
                        />
                        {errors?.email && <div className="invalid-feedback">{errors?.email?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Phone No</label>
                        <input
                          type="text"
                          {...register('phone', {
                            minLength: {
                              value: 10,
                              message: "The phone number must be 10 digits long"
                            },
                            maxLength: {
                              value: 10,
                              message: "The phone number must be 10 digits long"
                            },
                            pattern: {
                              value: /^[0-9]{10}$/,
                              message: 'Phone number must be exactly 10 digits.'
                            }
                          })}
                          onInput={(e) => handleInputChange(e, 10)}
                          className={`form-control ${errors?.phone ? 'is-invalid' : ''}`}
                        />
                        {errors?.phone && <div className="invalid-feedback">{errors?.phone?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Mobile No</label>
                        <input
                          type="text"
                          {...register('mobile_no', {
                            required: 'The mobile number field is required.',
                            minLength: {
                              value: 10,
                              message: "The mobile number must be 10 digits long"
                            },
                            maxLength: {
                              value: 10,
                              message: "The mobile number must be 10 digits long"
                            },
                            pattern: {
                              value: /^[0-9]{10}$/,
                              message: 'Mobile number must be exactly 10 digits.'
                            }
                          })}
                          onInput={(e) => handleInputChange(e, 10)}
                          className={`form-control ${errors?.mobile_no ? 'is-invalid' : ''}`}
                        />
                        {errors?.mobile_no && <div className="invalid-feedback">{errors?.mobile_no?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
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
                              placeholder="Select an industry"
                              isSearchable
                              classNamePrefix="react-select"
                              value={industryOptions.find(option => option.value === field.value) || null}
                              onChange={(selectedOption) => {
                                field.onChange(selectedOption?.value);
                                setShowOtherInput(selectedOption?.value === 'other');
                                if (selectedOption?.value !== "other") {
                                  setValue("specify_other", "");
                                }
                              }}
                            />
                          )}
                        />
                        {errors.industry_type && <span className="text-danger">The industry field is required</span>}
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
                      <div className="form-group">
                        <label className="form-label">No. of employees</label>
                        <Controller
                          name="employee_count"
                          control={control}
                          rules={{ required: "The employee count field is required" }}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={empoyeeCountOptions}
                              placeholder="Select employee count"
                              isSearchable
                              classNamePrefix="react-select"
                              value={empoyeeCountOptions.find(option => option.value === field.value) || null}
                              onChange={(selectedOption) => {
                                field.onChange(selectedOption?.value);
                                setShowOtherInput(selectedOption?.value === 'other');
                              }}
                            />
                          )}
                        />
                        {errors.employee_count && <span className="text-danger">{errors?.employee_count?.message}</span>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Address</label>
                        <textarea
                          {...register('address')}
                          className="form-control"
                          rows={1}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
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

                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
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
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">City</label>
                        <SelectTag
                          name="city"
                          control={control}
                          label="City"
                          options={cityList}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Company</label>
                        <input
                          type="text"
                          {...register('company', { required: 'The company field is required.' })}
                          className={`form-control ${errors?.company ? 'is-invalid' : ''}`}
                        />
                        {errors?.company && <div className="invalid-feedback">{errors?.company?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Department</label>
                        <input
                          type="text"
                          {...register('department')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Designation</label>
                        <input
                          type="text"
                          {...register('designation')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Zip Code</label>
                        <input
                          maxLength={6}
                          type="text"
                          {...register('zipcode', {
                            required: "The zipcode field is required.",
                            minLength: {
                              value: 6,
                              message: "Zipcode must be longer than or equal to 6 numbers"
                            },
                            pattern: {
                              value: /^[0-9]+$/,
                              message: ""
                            }
                          })}
                          onInput={(e) => handleInputChange(e, 6)}
                          className={`form-control ${errors?.zipcode ? 'is-invalid' : ''} `}
                        />
                        {errors?.zipcode && <div className="invalid-feedback">{errors?.zipcode?.message}</div>}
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

export default EditProfiling;
