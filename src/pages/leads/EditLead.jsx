import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'react-toastify';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import LeadsService from '../../services/LeadsService';
import UsersService from '../../services/UsersService';
import Select from 'react-select';
import ProductService from '../../services/ProductService';
import { leadStatusOptions, leadSourceOptions, empoyeeCountOptions} from '../../utils/OptionUtils';
import { Country, State, City } from 'country-state-city';
import SelectTag from '../../components/SelectTag';
import AsyncSearchOrCreateField from '../../components/AsyncSearchOrCreateField';
import DesignationService from '../../services/DesignationService';
import { Form } from 'react-bootstrap';
import { DynamicFields } from '../../components/DynamicFields';
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import CustomMobileNumberInput from '../../components/CustomMobileNumberInput';
import Tags from '../../components/Tags';
import { formatLabel } from '../../utils/FormatLabel';
import useCompanyTypes from "../../hooks/useCompanyTypes";

const EditLead = () => {
    const { id } = useParams();
    const { register, handleSubmit, reset, control, formState: { errors, isSubmitting }, setValue, watch } = useForm({
        defaultValues: {
            products: []
        },
    });
    const [assigneeList, setAssigneeList] = useState([]);
    const [productList, setProductList] = useState([]);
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
    const companyTypeOptions = companyTypes.map(companyType => ({
    value: companyType.name || companyType.value,
    label: formatLabel(companyType.name || companyType.value)
    }));

    /** Fetches the lead data and assignee list based on the lead ID from the URL parameters.
     * It sets the form values with the fetched data and populates the country, state, and city lists.
     * It also transforms the products data to match the expected format for the form.
     */
    const fetchData = useCallback(async () => {
        try {
            const leadResponse = await LeadsService.get(id);
            const assigneeResponse = await UsersService.list();
            const leadData = leadResponse.data.data;
            const assignees = assigneeResponse.data.data;

            if (leadData) {
                let assignedToData = {};
                if (leadData.assignedTo) {
                    assignedToData = {
                        value: leadData.assignedTo.id,
                        label: leadData.assignedTo.name
                    };
                }
                let fvAssignedToData = {};
                if (leadData.fvAssignedTo) {
                    fvAssignedToData = {
                        value: leadData.fvAssignedTo.id,
                        label: leadData.fvAssignedTo.name
                    };
                }
                setAssigneeList(
                    assignees.map((assignee) => ({
                        value: assignee.id,
                        label: assignee.name + '-' + assignee.email,
                    }))
                );
                if (leadData.country && leadData.state) {
                    setSelectedCountry(leadData.country);

                    const states = State.getStatesOfCountry(leadData.country).map((state) => ({
                        value: state.isoCode,
                        label: state.name,
                    }));
                    setStateList(states);
                    const cities = City.getCitiesOfState(leadData.country, leadData.state).map((city) => ({
                        value: city.name,
                        label: city.name,
                    }));
                    setCityList(cities);
                }
                const transformedProducts = leadData.products && leadData.products.length > 0
                    ? leadData.products.map((product) => ({
                        product_id: product.id || product.product_id,
                        quantity: product?.LeadProduct?.quantity || product.quantity,
                    }))
                    : leadData.product_id
                        ? [
                            {
                                product_id: leadData.product_id,
                                quantity: leadData.value,
                            },
                        ]
                        : [{
                            product_id: '',
                            quantity: '',
                        }];
                reset({
                    ...leadData,
                    assigned_to: assignedToData,
                    fv_assigned_to: fvAssignedToData,
                    products: transformedProducts,
                });
            } else {
                toast.error(leadResponse?.data?.message || "Lead data is empty or undefined");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Failed to fetch lead data');
            console.error('Error fetching data', error);
        }
    }, [id, reset]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

     useEffect(() => {
      fetchCompanyTypes();
    }, [fetchCompanyTypes]);

    const onSubmit = async (data) => {
        const { assigned_by, assignedBy, fv_assigned_by, fvAssignedBy, ...formData } = data;
        const requestBody = {
            data: {
                ...formData,
                assigned_to: formData.assigned_to?.value || null,
                fv_assigned_to: formData.fv_assigned_to?.value || null,
            }
        };
        console.log("Request Body in EditLead", requestBody);
        try {
            const response = await LeadsService.update(id, requestBody);
            if (response.status === 200) {
                toast.success(response?.data?.message || 'Lead updated successfully');
            }
        } catch (error) {
            handleApiError(error);
            console.error('Error in updating lead', error);
        }
    };

    // Function to only allow numbers
    const handleInputChange = (e, maxLength) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, maxLength);
    };
    const fetchProducts = useCallback(async () => {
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
            console.log(error)
        }
    }, []);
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
        fetchProducts();
        fetchCountries();
    }, [fetchProducts, fetchCountries]);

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
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader
                                title="Edit Lead"
                                user={user}
                                module="lead"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/leads",
                                        className: "btn btn-primary btn-sm"
                                    }
                                ]}
                            />
                            <div className="card p-4">
                                <form className="row g-3" onSubmit={handleSubmit(onSubmit)}>
                                    <div className="col-md-3">
                                        <label className="form-label">Status</label>
                                        <Controller
                                            name="status"
                                            control={control}
                                            rules={{ required: "The status field is required" }}
                                            render={({ field }) => (
                                                <Select
                                                    {...field}
                                                    options={leadStatusOptions}
                                                    placeholder="Select status"
                                                    isSearchable
                                                    classNamePrefix="react-select"
                                                    value={leadStatusOptions.find(option => option.value === field.value) || null}
                                                    onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                                                />
                                            )}
                                        />
                                        {errors?.status && <p className="invalid-feedback">{errors?.status?.message}</p>}
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label">Source</label>
                                        <Controller
                                            name="source"
                                            control={control}
                                            rules={{ required: "The source field is required" }}
                                            render={({ field }) => (
                                                <Select
                                                    {...field}
                                                    options={leadSourceOptions}
                                                    placeholder="Select source"
                                                    isSearchable
                                                    classNamePrefix="react-select"
                                                    value={leadSourceOptions.find(option => option.value === field.value) || null}
                                                    onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                                                />
                                            )}
                                        />
                                        {errors?.source && <p className="invalid-feedback">{errors?.source?.message}</p>}
                                    </div>
                                    <div className="col-md-3">
                                        <div className="form-group">
                                            <label className="form-label">Assigned To</label>
                                            <Controller
                                                name="assigned_to"
                                                control={control}
                                                render={({ field }) => (
                                                    <Select
                                                        {...field}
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
                                        </div>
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
                                    <div className="col-12 col-md-6">
                                        <input type="text" className="form-control" {...register('company', { required: "The company field is required." })} placeholder='Enter company name' />
                                        {errors?.company && <p className="text-danger">{errors?.company?.message}</p>}
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <SelectTag
                                            name="company_type"
                                            control={control}
                                            errors={errors}
                                            label="Company Type"
                                            options={companyTypeOptions}
                                            isRequired={true}
                                            placeholder="Select company type"
                                        />
                                        {errors?.company_type && <small className="text-danger">{errors?.company_type?.message}</small>}
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <input
                                            type="email"
                                            {...register('email', {
                                                required: "The email field is required.",
                                                pattern: {
                                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                    message: "Email must be a valid email address.",
                                                },
                                            })}
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                            placeholder='Enter email address'
                                        />
                                        {errors?.email && <p className="text-danger">{errors?.email?.message}</p>}
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <CustomMobileNumberInput
                                            name="phone"
                                            control={control}
                                            errors={errors}
                                            register={register}
                                        />
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <SelectTag
                                            name="employee_count"
                                            isRequired={true}
                                            control={control}
                                            label="Employee Count"
                                            options={empoyeeCountOptions}
                                            placeholder="Select employee count"
                                        />
                                        {errors?.employee_count && <small className="text-danger">{errors?.employee_count?.message}</small>}
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <input type="text" className="form-control" {...register('address')} placeholder='Enter address' />
                                    </div>
                                    <div className="col-12 col-md-6">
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
                                            placeholder="Select country"
                                        />
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <SelectTag
                                            name="state"
                                            control={control}
                                            label="State"
                                            options={stateList}
                                            onChange={(selectedState) => {
                                                handleStateChange(selectedState); // Fetch cities based on selected state
                                                setValue("city", null);
                                            }}
                                            placeholder="Select state"
                                        />
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <SelectTag
                                            name="city"
                                            control={control}
                                            label="City"
                                            options={cityList}
                                            placeholder="Select city"
                                        />
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="form-group mb-0">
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
                                                        message: ""
                                                    }
                                                })}
                                                onInput={(e) => handleInputChange(e, 6)}
                                                className={`form-control ${errors?.zipcode ? 'is-invalid' : ''} `}
                                                placeholder='Enter zipcode'
                                            />
                                            {errors?.zipcode && <div className="invalid-feedback">{errors?.zipcode?.message}</div>}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <input
                                            type="text"
                                            className="form-control"
                                            {...register('name', {
                                                required: "The name field is required.",
                                                minLength: { value: 2, message: "The name must be at least 2 characters." },
                                            })}
                                            placeholder='Enter contact person name'
                                        />
                                        {errors?.name && <p className="text-danger">{errors?.name?.message}</p>}
                                    </div>

                                    <div className="col-12 col-md-6">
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
                                            defaultValue={watch("designation")}
                                            placeholder="Search or create designation"
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <input type="text" className="form-control" {...register('website')} placeholder='Website' />
                                    </div>
                                    <div className="col-md-6">
                                        <Tags
                                            name="tags"
                                            control={control}
                                            label="Tags"
                                            errors={errors}
                                            hasError={!!errors.tags}
                                        />
                                    </div>
                                    <div className="col-12 col-md-6">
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
                                            {errors?.linkedin_url && <div className="invalid-feedback">{errors?.linkedin_url?.message}</div>}
                                        </Form.Group>
                                    </div>
                                    <div className="col-12 col-md-12">
                                        <Form.Group>
                                            <Form.Control as="textarea" {...register('description')} placeholder='Enter description' />
                                        </Form.Group>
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
                                            { type: 'select', name: 'product_id', options: productList, placeholder: 'Select Product', required: true, validationRules: {}, className: 'mb-4', colClass: 'col-12 col-md-6' },
                                            { type: 'number', name: 'quantity', placeholder: 'Enter Quantity / Licenses', required: true, validationRules: {}, className: 'mb-4', colClass: 'col-12 col-md-4' },
                                        ]}
                                        onChange={(value) => {
                                            console.log('custom_fields', value);
                                        }}
                                    />
                                    <div className="text-end">
                                        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Save</button>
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

export default EditLead;
