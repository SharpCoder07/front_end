import { useEffect, useState, useRef, useCallback } from 'react';
import LeadsService from '../../services/LeadsService';
import { toast, ToastContainer } from 'react-toastify';
import UsersService from '../../services/UsersService';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import { Modal, Button, Form } from 'react-bootstrap';
import ProductService from '../../services/ProductService';
import { leadStatusOptions, leadSourceOptions, empoyeeCountOptions, companyTypeOptions } from '../../utils/OptionUtils';
import { Country, State, City } from 'country-state-city';
import SelectTag from '../../components/SelectTag';
import CustomersService from '../../services/CustomersService';
import AsyncSelect from 'react-select/async';
import DesignationService from '../../services/DesignationService';
import AsyncSearchOrCreateField from '../../components/AsyncSearchOrCreateField';

const CreateLead = ({ show, handleClose, refreshData }) => {
  const { register, handleSubmit, reset, control, formState: { errors, isSubmitting }, setError, setValue, watch } = useForm();
  const [AssigneeList, setAssigneeList] = useState([]);
  const [ProductList, setProductList] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showTextField, setShowTextField] = useState(false);
  const companyTextInputRef = useRef(null);
  const [typedValue, setTypedValue] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAssignees = async () => {
      try {
        const response = await UsersService.list();
        const assignees = response.data.data;
        const formattedAssigneeList = assignees.map((assignee) => ({
          value: assignee.id,
          label: assignee.name + '-' + assignee.email,
        }));
        setAssigneeList(formattedAssigneeList);
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Failed to load assignees');
        console.error('Error in loading assignees', error);
      }
    };

    fetchAssignees();
    fetchProducts();

  }, []);

  const fetchProducts = async () => {
    try {
      const response = await ProductService.list({
        search: "",
      });
      if (response.status === 200) {
        const productData = response?.data?.data;
        const options = productData.map((product) => ({
          id: product.id,
          name: product.name,
        }));
        setProductList(options);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error fetching products');
      console.error('Error fetching products', error);
    }
  }

  const onSubmit = async (data) => {
    setLoading(true);
    const requestBody = {
      data: {
        ...data,
        assigned_to: data.assigned_to?.value || null,
        country: data.country?.value || null
      }
    };

    try {
      const response = await LeadsService.create(requestBody);
      if (response.status === 201) {
        setLoading(false);
        toast.success(response?.data?.message || 'Lead created successfully');
        reset();
        refreshData();
        handleClose();
      }

    } catch (error) {
      setLoading(false);
      if (error.errors) {
        error.errors.forEach((fieldError) => {
          setError(fieldError.field, {
            type: 'manual',
            message: fieldError.message.isNotEmpty
          })
        });
      } else {
        console.log('Error in creating new lead:', [error]);
        toast.error(error?.response?.data?.message || 'An error occurred while creating lead');
      }
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e, maxLength) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, maxLength);
  };

  const fetchCountries = useCallback(() => {
    const countries = Country.getAllCountries().map((country) => ({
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
  }, [setValue]);
  useEffect(() => {
    fetchCountries();
  }, [fetchCountries])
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

  const fetchCustomerOptions = async (inputValue) => {
    const wordCount = inputValue.length;
    try {
      const response = await CustomersService.listAll(inputValue);
      const customers = response?.data?.data;

      const formattedOptions = customers.map(customer => ({
        value: customer.id,
        label: customer.company,
      }));

      if (formattedOptions.length === 0 && wordCount > 2) {
        setShowTextField(true);
        setTypedValue(inputValue);
        setValue('company', inputValue);
        return [];
      } else {
        setShowTextField(false);
        return formattedOptions;
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to load customers');
      console.error('Error in loading customers', error);
      return [];
    }
  };

  const handleCompanyChange = async (selectedOption) => {
    if (!selectedOption.value) {
      reset();
      return;
    };
    try {
      const response = await CustomersService.getDetailsById(selectedOption.value);
      if (response.status === 200 && response.data.success) {
        const customer = response?.data?.data;

        // Set basic company information
        setValue("company", customer.company);
        setValue("company_type", customer.company_type);
        setValue("email", customer.official_email);
        setValue("phone", customer.phone);
        setValue("address", customer.address);
        setValue("employee_count", customer.employee_count);
        setValue("website", customer.website);
        setValue("zipcode", customer.zipcode);

        if (customer?.country) {
          setValue("country", customer.country);
          setSelectedCountry(customer.country);
          const states = State.getStatesOfCountry(customer.country).map((state) => ({
            value: state.isoCode,
            label: state.name,
          }));
          setStateList(states);

          if (customer?.state) {
            setValue("state", customer.state);
            const cities = City.getCitiesOfState(customer.country, customer.state).map((city) => ({
              value: city.name,
              label: city.name,
            }));
            setCityList(cities);
            if (customer?.city) {
              setValue("city", customer.city);
            }
          }
        }

        if (customer?.employees?.length > 0) {
          const contactPerson = customer.employees.find(employee => employee.is_contact_person);
          if (contactPerson) {
            setValue('name', `${contactPerson.first_name} ${contactPerson.last_name}`.trim());
            if (contactPerson.designation?.name) {
              setValue('designation', contactPerson.designation.name);
            }
          }
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error fetching customer details:');
      console.error('Error fetching customer details:', error);
    }
  };

  useEffect(() => {
    if (showTextField && typedValue.trim() === '') {
      setShowTextField(false);
      setSelectedCustomer(null);
      setValue('company', '');
    }
  }, [typedValue, showTextField, setValue]);

  if (loading) {
    return <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>;
  }

  const fetchDesignationOptions = async (departmentId = '', inputValue = '') => {
    try {
      const response = await DesignationService.listAll({
        departmentId,
        search: inputValue,
      });
      if (response.status === 200 && response.data.success) {
        const designations = response?.data?.data;
        return designations.map(designation => ({
          value: designation.id,
          label: designation.name
        }));
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching designations');
      console.error('Error in fetching designations', error);
    }
  };


  return (
    <>
      <ToastContainer />
      <Modal show={show} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Create Lead</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="row">
              <div className="col-md-4">
                <Form.Group>
                  <Form.Label>Status</Form.Label>
                  <Form.Control
                    as="select"
                    {...register('status', {
                      required: "The status field is required"
                    })}
                    isInvalid={!!errors?.status}
                    className={errors?.status ? "is-invalid" : ""}
                  >
                    <option value="">Select Status</option>
                    {leadStatusOptions.map((option) => (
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
              <div className="col-md-4">
                <Form.Group>
                  <Form.Label>Source</Form.Label>
                  <Form.Control
                    as="select"
                    {...register('source', { required: "The source field is required." })}
                    isInvalid={!!errors?.source}
                    className={errors?.source ? "is-invalid" : ""}
                  >
                    <option value="">Select Source</option>
                    {leadSourceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Control>
                  {errors?.source && <div className="invalid-feedback">{errors?.source?.message}</div>}
                </Form.Group>
              </div>

              <div className="col-md-4">
                <Form.Group>
                  <Form.Label>Assigned To</Form.Label>
                  <Controller
                    name="assigned_to"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={AssigneeList}
                        closeMenuOnSelect={true}
                        isClearable={true}
                      />
                    )}
                  />
                </Form.Group>
              </div>
            </div>

            <div className="row">
              {showTextField ? (
                <div className="col-12 col-md-6 mt-2">
                  <Form.Group>
                    <Form.Label>Company</Form.Label>
                    <Form.Control
                      ref={companyTextInputRef}
                      type="text"
                      {...register('company')}
                      value={typedValue}
                      onChange={(e) => {
                        setTypedValue(e.target.value);
                        setValue('company', e.target.value);
                      }}
                      placeholder="Enter company name"
                    />
                  </Form.Group>
                </div>
              ) : (
                <div className="col-12 col-md-6 mt-2">
                  <Form.Group>
                    <Form.Label>Company</Form.Label>
                    <Controller
                      name="company"
                      control={control}
                      defaultValue=""
                      render={({ field }) => (
                        <AsyncSelect
                          {...field}
                          closeMenuOnSelect={true}
                          isClearable={true}
                          loadOptions={fetchCustomerOptions}
                          onChange={(selectedOption) => {
                            field.onChange(selectedOption ? selectedOption.label : null);
                            setSelectedCustomer(selectedOption);
                            handleCompanyChange(selectedOption || {});
                          }}
                          onInputChange={(val) => {
                            setTypedValue(val);
                          }}
                          value={selectedCustomer || null}
                        />
                      )}
                    />
                  </Form.Group>
                </div>
              )}

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Company Type</Form.Label>
                  <SelectTag
                    name="company_type"
                    control={control}
                    label="Company Type"
                    options={companyTypeOptions}
                    isRequired={true}
                  />
                  {errors?.company_type && <div className="invalid-feedback">{errors?.company_type?.message}</div>}
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    {...register('email', {
                      required: "The email field is required.",
                      pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Email must be a valid email address"
                      }
                    })}
                    className={`form-control ${errors?.email ? 'is-invalid' : ''}`}
                  />
                  {errors?.email && <div className="invalid-feedback">{errors?.email?.message}</div>}
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    maxLength={10}
                    {...register('phone', {
                      required: 'The phone number field is required.',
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
                </Form.Group>
              </div>

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>No. of employees</Form.Label>
                  <SelectTag
                    name="employee_count"
                    control={control}
                    label="Employee Count"
                    options={empoyeeCountOptions}
                    isRequired={true}
                  />
                </Form.Group>
                {errors?.employee_count && <div className="invalid-feedback">{errors?.employee_count?.message}</div>}
              </div>

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Address</Form.Label>
                  <Form.Control type="text" {...register('address')} />
                </Form.Group>
              </div>

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Country</Form.Label>
                  <Controller
                    name="country"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={countryList}
                        placeholder="Select country"
                        onChange={(seletedOption) => {
                          field.onChange(seletedOption ? seletedOption.value : null);
                          setSelectedCountry(seletedOption);
                          handleCountryChange(seletedOption || {});
                          setValue("state", null);
                          setValue("city", null);
                        }}
                        value={selectedCountry || null}
                      />
                    )}
                  />
                </Form.Group>
              </div>

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>State</Form.Label>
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
                </Form.Group>
              </div>

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>City</Form.Label>
                  <SelectTag
                    name="city"
                    control={control}
                    label="city"
                    options={cityList}
                  />
                </Form.Group>
              </div>

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Zip Code</Form.Label>
                  <Form.Control
                    type="text"
                    maxLength={6}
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
                    className={`form-control ${errors?.zipcode ? 'is-invalid' : ''}`}
                  />
                  {errors?.zipcode && <div className="invalid-feedback">{errors?.zipcode?.message}</div>}
                </Form.Group>
              </div>

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Contact Person Name</Form.Label>
                  <Form.Control
                    type="text"
                    {...register('name', {
                      required: "The name field is required.",
                      minLength: {
                        value: 2,
                        message: "Name must be longer than or equal to 2 characters"
                      }
                    })}
                    className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                  />
                  {errors?.name && <div className="invalid-feedback">{errors?.name?.message}</div>}
                </Form.Group>
              </div>

              {/* <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Department</Form.Label>
                  <Form.Control type="text" {...register('department')} />
                </Form.Group>
              </div> */}

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Designation</Form.Label>
                  <AsyncSearchOrCreateField
                    name="designation"
                    label="Designation"
                    control={control}
                    register={register}
                    setValue={setValue}
                    errors={errors}
                    fetchOptions={(inputValue) =>
                      fetchDesignationOptions(watch("department_id") || "", inputValue)
                    }
                  />
                </Form.Group>
              </div>

              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Website</Form.Label>
                  <Form.Control type="text" {...register('website')} />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Tags</Form.Label>
                  <Form.Control type="text" {...register('tags')} />
                </Form.Group>
              </div>
              <div className="col-12 col-md-12 mt-2">
                <Form.Group>
                  <Form.Label>Description</Form.Label>
                  <Form.Control as="textarea" {...register('description')} />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>Product</Form.Label>
                  <Controller
                    name="product_id"
                    rules={{ required: "The product field is required" }}
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <Select
                          {...field}
                          options={ProductList}
                          getOptionLabel={(option) => option.name}
                          getOptionValue={(option) => option.id}
                          value={ProductList.find(option => option.id === field.value) || null}
                          onChange={(option) => field.onChange(option?.id || '')}
                          isClearable={true}
                          className={error ? "is-invalid" : ""}
                          classNamePrefix="select"
                        />
                        {error && (
                          <div className="invalid-feedback d-block">
                            {error.message}
                          </div>
                        )}
                      </>
                    )}
                  />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mt-2">
                <Form.Group>
                  <Form.Label>No. of users/Licence</Form.Label>
                  <Form.Control
                    type="text"
                    {...register('value', {
                      required: "The no of users field is required.",
                      maxLength: {
                        value: 20,
                        message: "The no of users must be less than or equal to 20 characters"
                      },
                      pattern: {
                        value: /^[0-9]+$/,
                        message: "Only numeric values are allowed"
                      }
                    })}
                    className={`form-control ${errors?.value ? 'is-invalid' : ''}`}
                  />
                  {errors?.value && <div className="invalid-feedback">{errors?.value?.message}</div>}
                </Form.Group>
              </div>
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" size="sm" onClick={handleClose}>Cancel</Button>
          <Button variant="primary" size="sm" disabled={isSubmitting} onClick={handleSubmit(onSubmit)}>
            {isSubmitting ? 'Creating...' : 'Create'}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default CreateLead;
