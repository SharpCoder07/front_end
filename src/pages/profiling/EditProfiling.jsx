import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';
import UsersService from '../../services/UsersService';
import { empoyeeCountOptions, profilingStatusOptions } from '../../utils/OptionUtils';
import { Country, State, City } from 'country-state-city';
import SelectTag from '../../components/SelectTag';
import AsyncSearchOrCreateField from '../../components/AsyncSearchOrCreateField';
import { Form } from 'react-bootstrap';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import CustomMobileNumberInput from '../../components/CustomMobileNumberInput';
import Tags from '../../components/Tags';
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import { formatLabel } from '../../utils/FormatLabel';
import useCompanyTypes from "../../hooks/useCompanyTypes";
import useIndustryTypes from '../../hooks/useIndustryTypes';

const EditProfiling = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset, control, setValue, formState: { errors }, setError, watch } = useForm({
    defaultValues: {
      source: "Profiling"
    }
  });
  const [assigneeList, setAssigneeList] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const { showFullSidebar } = useSidebar();
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
  }
  const { companyTypes, fetchCompanyTypes } = useCompanyTypes();
  const { industryTypes, fetchIndustryTypes } = useIndustryTypes();

  const companyTypeOptions = companyTypes.map(companyType => ({
    value: companyType.name || companyType.value,
    label: formatLabel(companyType.name || companyType.value)
  }));

  const industryTypeOptions = industryTypes.map(industryType => ({
    value: industryType.name || industryType.value,
    label: formatLabel(industryType.name || industryType.value)
  }));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [assigneeRes, profileRes] = await Promise.all([
          UsersService.list(),
          ProfilingService.getProfiling(id),
        ]);

        const assignees = assigneeRes.data.data;
        const profiling = profileRes.data.data;

        setAssigneeList(assignees.map(assignee => ({
          value: assignee.id,
          label: `${assignee.name} - ${assignee.email}`,
        })));

        const countries = Country.getAllCountries().map(country => ({
          value: country.isoCode,
          label: country.name,
        }));
        setCountryList(countries);

        if (profiling) {
          const selectedCountry = countries.find(c => c.value === profiling.country);
          const selectedState = profiling.state;

          if (selectedCountry) {
            setSelectedCountry(selectedCountry);
            setValue('country', selectedCountry);

            const states = State.getStatesOfCountry(selectedCountry.value).map(state => ({
              value: state.isoCode,
              label: state.name,
            }));
            setStateList(states);

            if (selectedState) {
              const cities = City.getCitiesOfState(selectedCountry.value, selectedState).map(city => ({
                value: city.name,
                label: city.name,
              }));
              setCityList(cities);
            }
          }
          reset(profiling);
        } else {
          toast.error(profileRes?.data?.message || 'Profile data is empty or undefined');
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Error fetching data');
        console.error('Error fetching data', error);
      }
    };

    fetchData();
  }, [id, reset, setValue]);

  useEffect(() => {
    fetchCompanyTypes();
    fetchIndustryTypes();
  }, [fetchCompanyTypes , fetchIndustryTypes]);

  const fetchCompanies = async (inputValue = '') => {
    try {
      const response = await ProfilingService.getCompanies({
        search: inputValue,
      });
      if (response.status === 200 && response.data.success) {
        const companies = response?.data?.data;
        return companies.map(company => ({
          value: company.company,
          label: company.company
        }));
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching designations');
      console.error('Error in fetching designations', error);
    }
  };


  const onSubmit = async (data) => {
    try {
      const { assigned_by, assignedBy, fv_assigned_by, fvAssignedBy, ...formData } = data;
      const requestBody = {
        data: {
          ...formData,
          assigned_to: data?.assigned_to || null,
          fv_assigned_to: data?.fv_assigned_to || null,
        }
      };
      const response = await ProfilingService.updateProfiling(id, requestBody);
      if (response.status === 200) {
        toast.success(response?.data?.message || 'Profiling data updated successfully');
      }
    } catch (error) {
      handleApiError(error, setError);
      console.error('Error updating profiling data:', error);
    }
  };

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

  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader
                title="Edit Profiling"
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
                        <Form.Group>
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
                        </Form.Group>
                      </div>
                      <div className="col-md-3">
                        <Form.Group>
                          <SelectTag
                            name="assigned_to"
                            control={control}
                            options={assigneeList}
                            label='Assign to'
                          />
                        </Form.Group>
                      </div>
                      <div className="col-md-3">
                        <Form.Group>
                          <SelectTag
                            name="fv_assigned_to"
                            control={control}
                            options={assigneeList}
                            label='Field visit assign to'
                          />
                        </Form.Group>
                      </div>
                    </div>
                    <div className='row'>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <AsyncSearchOrCreateField
                            name="company"
                            label="Company"
                            control={control}
                            register={register}
                            setValue={setValue}
                            errors={errors}
                            fetchOptions={(inputValue) => fetchCompanies(inputValue)}
                            defaultValue={watch("company")}
                            validateCompanySelection={(selectedOption, allOptions) => {
                              const exists = allOptions.find(opt => opt.value === selectedOption.value);
                              if (exists) {
                                toast.error("This company already exists. You cannot create a profiling with the same company again.");
                                return false;
                              }
                              return true;
                            }}
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <SelectTag
                            name="company_type"
                            control={control}
                            label="Company type"
                            options={companyTypeOptions}
                          />
                          {errors?.company_type && <div className="invalid-feedback">{errors?.company_type?.message}</div>}
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <input
                            type="email"
                            {...register('email', { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' } })}
                            className={`form-control ${errors?.email ? 'is-invalid' : ''}`}
                            placeholder='Email address'
                          />
                          {errors?.email && <div className="invalid-feedback">{errors?.email?.message}</div>}
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <CustomMobileNumberInput
                            register={register}
                            name="phone"
                            control={control}
                            errors={errors}
                          />
                        </div>
                      </div>
                      {/* Industry Type */}
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <SelectTag
                            name="industry_type"
                            control={control}
                            label="Industry Type"
                            options={industryTypeOptions}
                          />
                          {errors.industry_type && <span className="text-danger">{errors.industry_type.message}</span>}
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
                          <SelectTag
                            name="country"
                            control={control}
                            label="Select country"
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
                          <SelectTag
                            name="state"
                            control={control}
                            label="Select state"
                            options={stateList}
                            onChange={(selectedState) => {
                              handleStateChange(selectedState);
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
                            label="Select city"
                            options={cityList}
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <input
                            maxLength={6}
                            type="text"
                            {...register('zipcode', {
                              minLength: {
                                value: 6,
                                message: "Zipcode must be longer than or equal to 6 numbers"
                              },
                              pattern: {
                                value: /^[0-9]+$/,
                                message: "Zipcode must be a number"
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
                            {...register('name')}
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
                  </div>
                  <div className="text-end">
                    <button type="submit" className="btn btn-primary">
                      Save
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

export default EditProfiling;
