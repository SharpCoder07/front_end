import { useState, useEffect, useRef } from 'react';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';
import UsersService from '../../services/UsersService';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import { companyTypeOptions, empoyeeCountOptions, profilingStatusOptions } from '../../utils/OptionUtils';
import { Country, State, City } from 'country-state-city';
import SelectTag from '../../components/SelectTag';
import { Form } from 'react-bootstrap';
import { toProperCase } from "../../utils/ProperCase";
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import CustomMobileNumberInput from '../../components/CustomMobileNumberInput';
import Tags from '../../components/Tags';

const CreateProfiling = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, control, formState: { errors, isSubmitting }, setValue, reset , setError } = useForm({
    defaultValues: {
      source: 'Profiling',
      status: 'pending'
    }

  });

  const [assigneeList, setAssigneeList] = useState();
  const [companyList, setCompanyList] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("IN");
  const [user, setUser] = useState({});
  const [companySearch, setCompanySearch] = useState('');
  const [showCompanyInput, setShowCompanyInput] = useState(false);
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const { showFullSidebar } = useSidebar();
  const handleUserData = (user) => {
    setUser(user);
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, customersRes] = await Promise.all([
          UsersService.list(),
          ProfilingService.getCompanies()
        ]);

        setAssigneeList(usersRes.data.data.map(assignee => ({
          value: assignee.id,
          label: `${assignee.name} - ${assignee.email}`,
        })));

        setCompanyList(customersRes.data.data.map(company => ({
          value: company.company,
          label: company.company,
        })));

        const countries = Country.getAllCountries().map(country => ({
          value: country.isoCode,
          label: country.name,
        }));
        setCountryList(countries);
        const india = countries.find(c => c.label.toLowerCase() === 'india');
        if (india) {
          setTimeout(() => {
            setValue('country', india);
            setSelectedCountry(india);
          }, 0);

          const states = State.getStatesOfCountry(india.value).map(state => ({
            value: state.isoCode,
            label: state.name
          }));
          setStateList(states);
        }

      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Failed to load profiling data');
        console.error('Error in loading profiling data:', error);
      }
    };

    fetchData();
  }, [setValue]);


  useEffect(() => {
    if (companySearch.length >= 2) {
      const filtered = companyList.filter(company =>
        company.label.toLowerCase().includes(companySearch.toLowerCase())
      );

      const isEmpty = companySearch.trim().length === 0;

      if (isEmpty || filtered.length > 0) {
        setShowCompanyInput(false);
        setValue('company', null);
      } else {
        setShowCompanyInput(true);
        setValue('company', companySearch);
      }
    } else {
      // Reset if less than 2 characters
      setShowCompanyInput(false);
      setValue('company', null);
    }
  }, [companySearch, companyList, setValue]);


  useEffect(() => {
    if (showCompanyInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showCompanyInput]);


  const onSubmit = async (data) => {
    setLoading(true);

    const requestBody = {
      data: {
        ...data,
        assigned_to: data?.assigned_to || null,
        fv_assigned_to: data?.fv_assigned_to || null,
        product_id: data?.product_id?.value || null,
        country: data.country.value || null
      },
    };

    try {
      const response = await ProfilingService.createProfiling(requestBody);
      if (response?.status === 201) {
        toast.success(response.data?.message || 'Profiling data created successfully');
        reset();
        setValue('company', '');

        setLoading(false);
        setTimeout(() => navigate('/profiling'), 1500);
      } else {
        throw new Error('Unexpected response');
      }
    } catch (error) {
      handleApiError(error, setError);
      console.error('Create profiling error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e, maxLength) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, maxLength);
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

  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader
                title="Create Profiling"
                user={user}
                module="profiling"
                buttons={[
                  {
                    label: "Back",
                    to: "/profiling",
                    className: "btn btn-sm btn-primary"
                  }
                ]}
              />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="row mb-4">
                      <div className="col-md-3">
                        <Form.Group>
                          <Form.Control
                            as="select"
                            {...register('status', {
                              required: "The status field is required"
                            })}
                            isInvalid={!!errors?.status}
                            className={errors?.status ? "is-invalid" : ""}
                            placeholder='Select status'
                          >
                            <option value="">Select Status</option>
                            {profilingStatusOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </Form.Control>
                          {errors?.status && (
                            <Form.Control.Feedback type="invalid">
                              {errors.status.message}
                            </Form.Control.Feedback>
                          )}
                        </Form.Group>
                      </div>
                      <div className="col-md-3">
                        <input
                          type="text"
                          {...register('source', {
                            minLength: {
                              value: 2,
                              message: "Source name must be longer than or equal to 2 characters"
                            }
                          })}
                          className={`form-control ${errors?.source ? 'is-invalid' : ''}`}
                          placeholder='Select source'
                          readOnly
                        />
                        {errors?.source && <div className="invalid-feedback">{errors?.source?.message}</div>}
                      </div>
                      <div className="col-md-3">
                        <Form.Group>
                          <SelectTag
                            name="assigned_to"
                            label='Assign to'
                            control={control}
                            options={assigneeList}
                            defaultValue={user?.id ? { value: user.id, label: `${user.name} - ${user.email}` } : null}
                          />
                        </Form.Group>
                      </div>
                      <div className="col-md-3">
                        <Form.Group>
                          <SelectTag
                            name="fv_assigned_to"
                            control={control}
                            options={assigneeList}
                            defaultValue={user?.id ? { value: user.id, label: `${user.name} - ${user.email}` } : null}
                            label="Field visit assign to"
                          />
                        </Form.Group>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        {showCompanyInput ? (
                          <input
                            type="text"
                            {...register('company', {
                              required: "Company name is required",
                              onChange: (e) => {
                                const value = toProperCase(e.target.value);
                                e.target.value = value; // Update the input value
                                setCompanySearch(value); // Update the local state
                                setValue('company', value); // Update the form state
                              }
                            })}
                            className={`form-control ${errors.company ? 'is-invalid' : ''}`}
                            placeholder="Enter new company"
                            ref={(e) => {
                              register('company').ref(e);
                              inputRef.current = e;
                            }}
                            value={companySearch}
                          />
                        ) : (
                          <Controller
                            name="company"
                            control={control}
                            rules={{
                              required: "Company name is required"
                            }}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={companySearch.length >= 2 ? companyList : []}
                                isClearable
                                placeholder="Search company"
                                noOptionsMessage={() => companySearch.length >= 2 ? "No companies found" : "Type atleast 2 letters to search..."}
                                onInputChange={(inputValue, { action }) => {
                                  if (action === 'input-change') {
                                    setCompanySearch(inputValue);
                                    field.onChange(null);
                                  }
                                }}
                                onChange={(selectedOption) => {
                                  const companyExists = companyList.some(company => company.label.toLowerCase() === selectedOption?.label.toLowerCase());

                                  if (companyExists) {
                                    toast.error('This company already exists. You cannot create a profiling with the same company again.');

                                    // Switch to input field to allow entering a new company name
                                    setShowCompanyInput(true);
                                    setCompanySearch(selectedOption.label); // Set the search value to the selected company's name
                                    field.onChange(null); // Clear selection in the dropdown
                                  } else {
                                    setShowCompanyInput(false);
                                  }
                                }}
                              />
                            )}
                          />
                        )}
                        {errors.company && <div className="text-danger">{errors.company.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <SelectTag
                          name="company_type"
                          control={control}
                          label="Company Type"
                          options={companyTypeOptions}
                        />
                        {errors?.company_type && <div className="invalid-feedback">{errors?.company_type?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <input
                          type="email"
                          placeholder='Enter email'
                          {...register('email', {
                            pattern: {
                              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                              message: "Email must be a valid email address"
                            }
                          })}
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        />
                        {errors?.email && <div className="invalid-feedback">{errors?.email?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        {/* <input
                          type="tel"
                          maxLength={10}
                          {...register('phone', {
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
                          onInput={(e) => handleInputChange(e, 10)}
                          placeholder='Phone no'
                          className={`form-control ${errors?.phone ? 'is-invalid' : ''}`}
                        />
                        {errors?.phone && <div className="invalid-feedback">{errors?.phone?.message}</div>} */}
                        <CustomMobileNumberInput
                          name="phone"
                          control={control}
                          errors={errors}
                          register={register}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <input
                          type="text"
                          {...register('industry_type')}
                          placeholder='Industry type'
                          className="form-control"
                        />
                        {errors.industry_type && <span className="text-danger">{errors?.industry_type?.message}</span>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <SelectTag
                          name="employee_count"
                          control={control}
                          label="Employee count"
                          options={empoyeeCountOptions}
                        />
                        {errors.employee_count && <span className="text-danger">{errors?.employee_count?.message}</span>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <textarea
                          {...register('address')}
                          className="form-control"
                          placeholder='Address'
                          rows={1}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <Controller
                          name="country"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={countryList}
                              placeholder="Select country"
                              value={field.value}
                              onChange={(selectedCountry) => {
                                field.onChange(selectedCountry);
                                handleCountryChange(selectedCountry);
                                setValue("state", null);
                                setValue("city", null);
                              }}
                            />
                          )}
                        />

                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <SelectTag
                          name="state"
                          control={control}
                          label="state"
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
                        <SelectTag
                          name="city"
                          control={control}
                          label="city"
                          options={cityList}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <input
                          maxLength={6}
                          type="tel"
                          {...register('zipcode', {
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
                          placeholder='Zipcode'
                          className={`form-control ${errors?.zipcode ? 'is-invalid' : ''} `}
                        />
                        {errors?.zipcode && <div className="invalid-feedback">{errors?.zipcode?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <input
                          type="text"
                          {...register('name', {
                            minLength: {
                              value: 2,
                              message: "Name must be longer than or equal to 2 characters"
                            },
                            onChange: (e) => {
                              const value = toProperCase(e.target.value);
                              e.target.value = value;
                              setValue('name', value);
                            }
                          })}
                          className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                          placeholder='Contact person name'
                        />
                        {errors?.name && <div className="invalid-feedback">{errors?.name?.message}</div>}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <input
                          type="text"
                          {...register('designation')}
                          className="form-control"
                          placeholder='Designation'
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-4">
                      <Form.Group>
                        <Form.Control type="text"
                          className={`form-control ${errors?.linkedin_url ? 'is-invalid' : ''}`}
                          {...register('linkedin_url', {
                            maxLength: {
                              value: 255,
                              message: "LinkedIn profile URL must be shorter than or equal to 255 characters."
                            }
                          })} placeholder='LinkedIn profile URL' />
                        {errors?.linkedin_url && <div className="invalid-feedback">{errors?.linkedin_url?.message}</div>}
                      </Form.Group>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                       <Tags
                          name="tags"
                          control={control}
                          label="Tags"
                          errors={errors}
                          hasError={!!errors.tags}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-end">
                    <button
                      type="submit"
                      className="btn btn-primary btn-sm"
                      disabled={isSubmitting || loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Creating...
                        </>
                      ) : 'Create'}
                    </button>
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

export default CreateProfiling;
