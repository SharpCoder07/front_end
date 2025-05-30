import { useState, useEffect, useRef } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';
import UsersService from '../../services/UsersService';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import ProductService from '../../services/ProductService';
import { empoyeeCountOptions, profilingStatusOptions } from '../../utils/OptionUtils';
import { Country, State, City } from 'country-state-city';
import SelectTag from '../../components/SelectTag';
import CustomersService from '../../services/CustomersService';

const CreateProfiling = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, control, formState: { errors }, setValue, reset } = useForm({
    defaultValues: {
      source: 'Profliling',
    }

  });
  const [assigneeList, setAssigneeList] = useState();
  const [productList, setProductList] = useState();
  const [companyList, setCompanyList] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [user, setUser] = useState({});
  const [companySearch, setCompanySearch] = useState('');
  const [showCompanyInput, setShowCompanyInput] = useState(false);
  const inputRef = useRef(null);
  const [isExistingCompany, setIsExistingCompany] = useState(false);

  const handleUserData = (user) => {
    setUser(user);
  }

  const fetchCountries = () => {
    const countries = Country.getAllCountries().map((country) => ({
      value: country.isoCode,
      label: country.name,
    }));
    setCountryList(countries);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, productsRes, customersRes] = await Promise.all([
          UsersService.list(),
          ProductService.list(),
          CustomersService.listAll()
        ]);

        setAssigneeList(usersRes.data.data.map(assignee => ({
          value: assignee.id,
          label: `${assignee.name} - ${assignee.email}`,
        })));

        setProductList(productsRes.data.data.map(product => ({
          value: product.id,
          label: product.name,
        })));

        setCompanyList(customersRes.data.data.map(company => ({
          value: company.id,
          label: company.company,
        })));

        setCountryList(Country.getAllCountries().map(country => ({
          value: country.isoCode,
          label: country.name,
        })));

      } catch (err) {
        toast.error('Failed to load data');
      }
    };

    fetchData();
  }, []);


  useEffect(() => {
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
  }, [companySearch, companyList, setValue]);


  useEffect(() => {
    if (showCompanyInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showCompanyInput]);


  const onSubmit = async (data) => {

    const requestBody = {
      data: {
        ...data,
        assigned_to: data?.assigned_to?.value || null,
        product_id: data?.product_id?.value || null,
      }
    };

    try {
      const response = await ProfilingService.createProfiling(requestBody);
      if (response.status === 201) {
        reset();
        toast.success(response?.data?.message || 'Profiling data created successfully');
        setTimeout(() => {
          navigate('/profiling');
        }, 2000);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to create profiling data');
      console.error('Error creating profiling data:', error);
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
      <AppSidebar />
      <div className="main-content">
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title='Create Profiling' user={user} module='profiling' button_label1="Back"
                link_to1="/profiling" className1="btn btn-primary btn-sm" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="row">
                      <div className="col-md-4">
                        <label className="form-label">Status</label>
                        <select {...register('status')}
                          className="form-select" defaultValue="pending">
                          <option value="">Select Status</option>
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
                            minLength: {
                              value: 2,
                              message: "Source name must be longer than or equal to 2 characters"
                            }
                          })}
                          className={`form-control ${errors?.source ? 'is-invalid' : ''}`}
                          readOnly
                        />
                        {errors?.source && <div className="invalid-feedback">{errors?.source?.message}</div>}
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label className="form-label">Assigned To</label>
                          <Controller
                            name="assigned_to"
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={assigneeList}
                                closeMenuOnSelect={true}
                                isClearable={true}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Product</label>
                        <Controller
                          name="product_id"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={productList}
                              closeMenuOnSelect={true}
                              isClearable={true}
                            />
                          )}
                        />
                        {errors?.product_id && <div className="invalid-feedback">{errors?.product_id?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Company</label>
                        {showCompanyInput ? (
                          <input
                            type="text"
                            {...register('company', {
                              required: "Company name is required"
                            })}
                            className={`form-control ${errors.company ? 'is-invalid' : ''}`}
                            placeholder="Enter new company"
                            ref={(e) => {
                              register('company').ref(e);
                              inputRef.current = e;
                            }}
                            value={companySearch}
                            onChange={(e) => setCompanySearch(e.target.value)}
                          />
                        ) : (
                          <Controller
                            name="company"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={companyList}
                                isClearable
                                placeholder="Search company"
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
                                    setIsExistingCompany(true); // Mark that we're now using the input field
                                    setCompanySearch(selectedOption.label); // Set the search value to the selected company's name
                                    field.onChange(null); // Clear selection in the dropdown
                                  } else {
                                    setShowCompanyInput(false);
                                    setIsExistingCompany(false); // Reset the flag when user selects a new company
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
                        <label className="form-label">Company Type</label>
                        <input
                          type="text"
                          {...register('company_type', {
                            minLength: {
                              value: 2,
                              message: "Company type must be longer than or equal to 2 characters"
                            },
                            maxLength: {
                              value: 20,
                              message: "Company type must be shorter than or equal to 20 characters"
                            }
                          })}
                          placeholder='e.g. Private Limited, Public, LLP etc.'
                          className={`form-control ${errors?.company_type ? 'is-invalid' : ''}`}
                        />
                        {errors?.company_type && <div className="invalid-feedback">{errors?.company_type?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Email address</label>
                        <input
                          type="email"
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
                        <label className="form-label">Phone no</label>
                        <input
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
                          className={`form-control ${errors?.phone ? 'is-invalid' : ''}`}
                        />
                        {errors?.phone && <div className="invalid-feedback">{errors?.phone?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Mobile No</label>
                        <input
                          type="tel"
                          maxLength={10}
                          {...register('mobile_no', {
                            minLength: {
                              value: 10,
                              message: "The mobile number must be 10 digits number"
                            },
                            maxLength: {
                              value: 10,
                              message: "The mobile number must be 10 digits number"
                            },
                            pattern: {
                              value: /^[0-9]+$/,
                              message: "Mobile number must contain only digits"
                            }
                          })}
                          onInput={(e) => handleInputChange(e, 10)}
                          className={`form-control ${errors?.mobile_no ? 'is-invalid' : ''}`}
                        />
                        {errors?.mobile_no && <div className="invalid-feedback">{errors?.mobile_no?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Industry Type</label>
                        <input
                          type="text"
                          {...register('industry_type')}
                          className="form-control"
                        />
                        {errors.industry_type && <span className="text-danger">{errors?.industry_type?.message}</span>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">No. of employees</label>
                        <SelectTag
                          name="employee_count"
                          control={control}
                          label="employee count"
                          options={empoyeeCountOptions}
                        />
                        {errors.employee_count && <span className="text-danger">{errors?.employee_count?.message}</span>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <textarea
                          {...register('address')}
                          className="form-control"
                          rows={1}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Country</label>
                        <SelectTag
                          name="country"
                          control={control}
                          label="country"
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
                        <label className="form-label">City</label>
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
                        <label className="form-label">Name</label>
                        <input
                          type="text"
                          {...register('name', {
                            minLength: {
                              value: 2,
                              message: "Name must be longer than or equal to 2 characters"
                            }
                          })}
                          className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                        />
                        {errors?.name && <div className="invalid-feedback">{errors?.name?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Department</label>
                        <input
                          type="text"
                          {...register('department')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Designation</label>
                        <input
                          type="text"
                          {...register('designation')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="form-label">Zip Code</label>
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
                          className={`form-control ${errors?.zipcode ? 'is-invalid' : ''} `}
                        />
                        {errors?.zipcode && <div className="invalid-feedback">{errors?.zipcode?.message}</div>}
                      </div>
                    </div>
                  </div>
                  <div className="text-end">
                    <button type="submit" className="btn btn-primary">
                      Create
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

export default CreateProfiling;
