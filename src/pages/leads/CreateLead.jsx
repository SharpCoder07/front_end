import { useEffect, useState, useMemo, useCallback } from 'react';
import LeadsService from '../../services/LeadsService';
import { toast } from 'react-toastify';
import UsersService from '../../services/UsersService';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import { Modal, Button, Form } from 'react-bootstrap';
import ProductService from '../../services/ProductService';
import { leadStatusOptions, leadSourceOptions, empoyeeCountOptions} from '../../utils/OptionUtils';
import { Country, State, City } from 'country-state-city';
import SelectTag from '../../components/SelectTag';
import AsyncSelect from 'react-select/async';
import DesignationService from '../../services/DesignationService';
import AsyncSearchOrCreateField from '../../components/AsyncSearchOrCreateField';
import { DynamicFields } from '../../components/DynamicFields';
import { toProperCase } from '../../utils/ProperCase';
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import CustomMobileNumberInput from '../../components/CustomMobileNumberInput';
import Tags from '../../components/Tags';
import { formatLabel } from '../../utils/FormatLabel';
import useCompanyTypes from "../../hooks/useCompanyTypes";

const CreateLead = ({ show, handleClose, refreshData }) => {
  const { register, handleSubmit, reset, control, formState: { errors, isSubmitting }, setError, setValue, watch, clearErrors } = useForm({
    shouldFocusError: false,
    mode: "onSubmit",
    defaultValues: {
      products: [{ product_id: '', quantity: '' }],
      status: 'enquiry-received',
    }
  });
  const [assigneeList, setAssigneeList] = useState([]);
  const [productList, setProductList] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showTextField, setShowTextField] = useState(false);
  const [typedValue, setTypedValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [customerData, setCustomerData] = useState([]);
  const { companyTypes, fetchCompanyTypes } = useCompanyTypes();
  const companyTypeOptions = companyTypes.map(companyType => ({
    value: companyType.name || companyType.value,
    label: formatLabel(companyType.name || companyType.value)
  }));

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

    useEffect(() => {
      fetchCompanyTypes();
    }, [fetchCompanyTypes]);

  const fetchProducts = async () => {
    try {
      const response = await ProductService.list({ search: "" });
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
  };

  const onSubmit = async (data) => {
    setLoading(true);
    const { assigned_by, assignedBy, fv_assigned_by, fvAssignedBy, ...formData } = data;
    const requestBody = {
      data: {
        ...formData,
        assigned_to: formData.assigned_to?.value || null,
        fv_assigned_to: formData.fv_assigned_to?.value || null,
      }
    };
    console.log("request Body", requestBody)
    try {
      const response = await LeadsService.create(requestBody);
      if (response.status === 201) {
        setLoading(false);
        toast.success(response?.data?.message || 'Lead created successfully');
        reset();
        refreshData();
        handleClose();
      }j
    } catch (error) {
      setLoading(false);
      handleApiError(error);
      if (error.errors) {
        error.errors.forEach((fieldError) => {
          setError(fieldError.field, {
            type: 'manual',
            message: fieldError.message.isNotEmpty
          })
        });
      } else {
        toast.error(error?.response?.data?.message || 'An error occurred while creating lead');
      }
    }
  };

  // Only allow numbers
  const handleInputChange = (e, maxLength) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, maxLength);
  };

  const fetchCountries = useCallback(() => {
    const countries = Country.getAllCountries().map((country) => ({
      value: country.isoCode,
      label: country.name,
    }));
    setCountryList(countries);
  }, []);

  useEffect(() => {
    fetchCountries();
  }, [fetchCountries]);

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

  // Use useMemo to prevent recreation on every render
  const fetchCustomerOptions = useMemo(() =>
    async (inputValue) => {
      const wordCount = inputValue.length;
      try {
        const response = await LeadsService.companyList(inputValue);
        setCustomerData(response?.data?.data || []);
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
        return [];
      }
    }, [setValue]
  );

  const handleCompanyChange = async (selectedOption) => {
    if (!selectedOption.value) {
      reset();
      return;
    };
    try {
        const customer = customerData.find(c => c.id === selectedOption.value);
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
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error fetching customer details:');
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
    }
  };

  const handleCloseCreateModal = () => {
    handleClose();
    clearErrors();
  };

  return (
    <>
      <Modal show={show} onHide={handleCloseCreateModal} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Create Lead</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="row">
              <div className="col-md-3">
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
                      <option key={option.value} value={option.value} disabled={option.value !== 'enquiry-received'}>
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
                  {errors?.source && <div className="text-danger">{errors?.source?.message}</div>}
                </Form.Group>
              </div>
              <div className="col-md-3">
                <Form.Group>
                  <Form.Label>Assigned To</Form.Label>
                  <Controller
                    name="assigned_to"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <Select
                        {...field}
                        ref={null}
                        options={assigneeList}
                        closeMenuOnSelect={true}
                        isClearable={true}
                      />
                    )}
                  />
                </Form.Group>
              </div>
              <div className="col-md-3">
                <Form.Group>
                  <Form.Label>Assigned Field Visit To</Form.Label>
                  <Controller
                    name="fv_assigned_to"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <Select
                        {...field}
                        ref={null}
                        options={assigneeList}
                        closeMenuOnSelect={true}
                        isClearable={true}
                        value={
                          assigneeList?.find(option => option.value === field.value?.value || option.value === field.value) || null
                        }
                        onChange={(selectedOption) => {
                          field.onChange(selectedOption);
                        }}
                      />
                    )}
                  />
                </Form.Group>
              </div>
            </div>
            <div className="row mt-4">
              {showTextField ? (
                <div className="col-12 col-md-6 mb-4">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      {...register('company', {
                        required: "The company field is required."
                      })}
                      value={typedValue}
                      onChange={(e) => {
                        const value = toProperCase(e.target.value);
                        setTypedValue(value);
                        setValue('company', value);
                      }}
                      placeholder="Enter company name"
                    />
                  </Form.Group>
                </div>
              ) : (
                <div className="col-12 col-md-6 mb-4">
                  <Form.Group>
                    <Controller
                      name="company"
                      control={control}
                      rules={{ required: "The company field is required." }}
                      defaultValue=""
                      render={({ field }) => (
                        <>
                          <AsyncSelect
                            {...field}
                            ref={null}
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
                            placeholder="Enter company name"
                          />
                          {errors.company && (
                            <div className="text-danger">
                              {errors.company.message}
                            </div>
                          )}
                        </>
                      )}
                    />
                  </Form.Group>
                </div>
              )}

              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <SelectTag
                    name="company_type"
                    control={control}
                    label="Company Type"
                    options={companyTypeOptions}
                    isRequired={true}
                    errors={errors}
                  />
                  {errors?.company_type && <div className="text-danger">{errors?.company_type?.message}</div>}
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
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
                    placeholder="Enter email address"
                  />
                  {errors?.email && <div className="text-danger">{errors?.email?.message}</div>}
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <CustomMobileNumberInput
                    name="phone"
                    control={control}
                    errors={errors}
                    register={register}
                  />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <SelectTag
                    name="employee_count"
                    control={control}
                    label="employee count"
                    isRequired={true}
                    options={empoyeeCountOptions}
                    errors={errors}
                  />
                </Form.Group>
                {errors?.employee_count && <div className="text-danger">{errors?.employee_count?.message}</div>}
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <Form.Control type="text" {...register('address')} placeholder='Enter the address' />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <Controller
                    name="country"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        ref={null}
                        options={countryList}
                        placeholder="Select country"
                        onChange={(seletedOption) => {
                          field.onChange(seletedOption ? seletedOption.value : null);
                          setSelectedCountry(seletedOption?.value);
                          handleCountryChange(seletedOption || {});
                          setValue("state", null);
                          setValue("city", null);
                        }}
                        value={countryList.find((c) => c.value === field.value) || null}
                      />
                    )}
                  />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <SelectTag
                    name="state"
                    control={control}
                    label="state"
                    options={stateList}
                    onChange={(selectedState) => {
                      handleStateChange(selectedState);
                      setValue("city", null);
                    }}
                  />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <SelectTag
                    name="city"
                    control={control}
                    label="city"
                    options={cityList}
                  />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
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
                    placeholder="Enter zipcode"
                  />
                  {errors?.zipcode && <div className="text-danger">{errors?.zipcode?.message}</div>}
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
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
                    placeholder="Enter contact person name"
                  />
                  {errors?.name && <div className="text-danger">{errors?.name?.message}</div>}
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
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
                    placeholder='Search or create designation'
                  />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <Form.Control type="text" {...register('website')} placeholder='Website' />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <Tags
                    name="tags"
                    control={control}
                    label="Tags"
                    errors={errors}
                    hasError={!!errors.tags}
                  />
                </Form.Group>
              </div>
              <div className="col-12 col-md-6 mb-4">
                <Form.Group>
                  <Form.Control type="text" {...register('bom')} placeholder='Enter BOM(Bill of material) value' />
                </Form.Group>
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

                  {errors?.linkedin_url && <div className="text-danger">{errors?.linkedin_url?.message}</div>}
                </Form.Group>
              </div>
              <div className="col-12 col-md-12 mb-4">
                <Form.Group>
                  <Form.Control as="textarea" {...register('description', {
                    maxLength: {
                      value: 255,
                      message: "Description must be shorter than or equal to 255 characters."
                    }
                  }
                  )} placeholder='Enter description' />
                </Form.Group>
                {errors?.description && <div className="text-danger">{errors?.description?.message}</div>}
              </div>
              <DynamicFields
                name='products'
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
                validationRules={{
                  maxLength: 20,
                }}
                attributes={[
                  { type: 'select', name: 'product_id', value: '', options: productList, placeholder: 'Select Product', required: true, validationRules: {}, className: 'mb-4', colClass: 'col-12 col-md-6' },
                  { type: 'number', name: 'quantity', value: '', placeholder: 'Enter Quantity / Licenses', required: true, validationRules: {}, className: 'mb-0', colClass: 'col-12 col-md-4' },
                ]}
                onChange={(value) => { }}
              />
            </div>
            <div className='text-end'>
              <Button variant="danger" size="sm" onClick={handleCloseCreateModal}>Cancel</Button>
              <Button variant="primary" size="sm" type="submit" className="ms-2">
                {isSubmitting ? 'Creating...' : 'Create'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default CreateLead;