import { useEffect, useState } from 'react'
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import { useForm, Controller } from 'react-hook-form';
import PageHeader from '../../components/PageHeader';
import UsersService from '../../services/UsersService';
import { toast, ToastContainer } from 'react-toastify';
import CompanyService from '../../services/CompanyService';
import AsyncSelect from 'react-select/async';
import { useNavigate, useParams } from 'react-router-dom/dist';
import RolesService from '../../services/RolesService';
import DepartmentService from '../../services/DepartmentService';
import DesignationService from '../../services/DesignationService';
import Select from 'react-select'
import MobileNumberInput from '../../components/MobileNumberInput';
import { handleApiError } from '../../handlers/ValidationErrorHandler';

const EditUser = () => {
    const { register, handleSubmit, control, reset, formState: { errors }, trigger, setValue } = useForm();
    const { id: userId } = useParams();
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);
    const navigate = useNavigate();
    const [departmentOptions, setDepartmentOptions] = useState([]);
    const [designationOptions, setDesignationOptions] = useState([]);
    const [user, setUser] = useState({});

    const handleUserData = (user) => {
        setUser(user);
    }

    useEffect(() => {
        const fetchUser = async () => {
            try {
                if (userId) {
                    const response = await UsersService.get(userId);
                    if (response.status) {
                        const userData = response?.data?.data;
                        reset(userData);
                        if (userData.company_id && userData.company.name) {
                            setSelectedCompany({
                                value: userData.company_id,
                                label: userData.company.name,
                            });
                        }
                        if (userData.roles && userData.roles.length > 0) {
                            setSelectedRole(
                                userData.roles.map(role => ({
                                    value: role.id,
                                    label: role.label
                                }))
                            );
                        }
                        if (userData.department_id && userData.department?.name) {
                            await fetchDesignationOptions(userData.department_id);
                        }
                        reset({
                            ...userData,
                            roles: userData.roles.map(role => role.id),
                            profile: {
                                ...userData.profile,
                                doj: userData?.profile?.doj ? userData?.profile?.doj.split('T')[0] : '',
                                dob: userData?.profile?.dob ? userData?.profile?.dob.split('T')[0] : '',
                                dol: userData?.profile?.dol ? userData?.profile?.dol.split('T')[0] : '',
                                ext: userData?.profile?.ext || '',
                                company_phone: userData?.profile?.company_phone || '',
                            }
                        })
                    }
                }
            } catch (error) {
                console.error('Error fetching user detail:', error);
                throw new Error(error);
            }
        }
        fetchUser();
    }, [userId, reset])

    const onSubmit = async (data) => {
        try {
            const response = await UsersService.update(userId, { data })
            if (response.status === 200) {
                toast.success(response?.data?.message || 'User updated successfully!');
                setTimeout(() => {
                    navigate('/user');
                }, 1000);
            }
        } catch (error) {
            handleApiError(error);
            console.log('Error in updating user:', [error]);
        }
    }

    const fetchCompanyOptions = async (inputValue) => {
        try {
            const companyList = await CompanyService.listAll(inputValue);
            if (companyList && Array.isArray(companyList.data.data)) {
                return companyList.data.data.map(company => ({
                    value: company.id,
                    label: company.name
                }));
            } else {
                console.error('Expected an array in companyList.data.data, but got:', companyList.data);
                return [];
            }
        } catch (error) {
            console.error('Error fetching companies:', error);
            return [];
        }
    }

    const fetchRoleOptions = async (inputValue) => {
        try {
            const roleList = await RolesService.listAll(inputValue);
            if (roleList && Array.isArray(roleList.data.data)) {
                return roleList.data.data.map(role => ({
                    value: role.id,
                    label: role.label
                }));
            } else {
                console.error('Expected an array in roleList.data.data, but got:', roleList.data);
                return [];
            }
        } catch (error) {
            console.error('Error fetching roles:', error);
            return [];
        }
    }
    const fetchDepartmentOptions = async () => {
        try {
            const response = await DepartmentService.listAll();
            if (response && Array.isArray(response.data.data)) {
                const departmentlist = response.data.data.map(department => ({
                    value: department.id,
                    label: department.name
                }));
                setDepartmentOptions(departmentlist);
            } else {
                console.error('Expected an array in departmentList.data.data, but got:', response.data);
                return [];
            }
        } catch (error) {
            console.error('Error fetching departments:', error);
            return [];
        }
    }

    const fetchDesignationOptions = async (departmentId) => {
        try {
            const response = await DesignationService.listAll(departmentId);
            if (response && Array.isArray(response.data.data)) {
                const designationlist = response.data.data.map(designation => ({
                    value: designation.id,
                    label: designation.name
                }));
                setDesignationOptions(designationlist);
            } else {
                console.error('Expected an array in designationList.data.data, but got:', response.data);
                return [];
            }
        } catch (error) {
            console.error('Error fetching designations:', error);
            return [];
        }
    }
    useEffect(() => {
        fetchDepartmentOptions();
    }, []);

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader
                                title='User'
                                user={user}
                                module='user'
                                button_label="Back"
                                className="btn btn-primary btn-sm"
                                link_to="/user"

                            />
                            <div className="card row p-4">
                                <form id="customer-form" onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="form-label">Company</label>
                                                <Controller
                                                    name="company_id"
                                                    control={control}
                                                    rules={{ required: "Company is required" }}
                                                    render={({ field }) => (
                                                        <AsyncSelect
                                                            {...field}
                                                            cacheOptions
                                                            defaultOptions
                                                            loadOptions={fetchCompanyOptions}
                                                            onChange={(selectedOption) => {
                                                                setSelectedCompany(selectedOption);
                                                                field.onChange(selectedOption ? selectedOption.value : null);
                                                            }}
                                                            value={selectedCompany}
                                                            placeholder="Select a company" />
                                                    )}
                                                />
                                                {errors.company_id && <div className="text-danger">{errors.company_id.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="form-label">Name</label>
                                                <input
                                                    type="text"
                                                    {...register('name', {
                                                        required: 'The name field is required.',
                                                        validate: value => typeof value === 'string' || 'Name must be a string'
                                                    })}
                                                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                                />
                                                {errors.name && <div className="text-danger">{errors.name.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="form-label">Employee Id</label>
                                                <input
                                                    type="text"
                                                    {...register('profile.emp_id', {
                                                        maxLength: {
                                                            value: 14,
                                                            message: 'Employee ID must be at most 14 characters'
                                                        }})}
                                                    className={`form-control ${errors.emp_id ? 'is-invalid' : ''}`}
                                                />
                                                {errors.emp_id && <div classemp_id="text-danger">{errors.emp_id.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Email Address</label>
                                                <input
                                                    type="email"
                                                    {...register('email', {
                                                        required: "The email field is required.",
                                                        pattern: {
                                                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                            message: "Email must be a valid email address"
                                                        }
                                                    })}
                                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                                />
                                                {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Phone No</label>
                                                <MobileNumberInput
                                                    name="phone"
                                                    control={control}
                                                    error={errors?.phone}
                                                    isRequired={true}
                                                />
                                                {errors.phone && <div className="text-danger">{errors.phone.message}</div>}

                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Company Phone No</label>
                                                <MobileNumberInput
                                                    name="profile.company_phone"
                                                    control={control}
                                                    error={errors?.profile?.company_phone}
                                                    isRequired={false}
                                                />
                                                {errors?.profile?.company_phone && <div className="text-danger">{errors.profile.company_phone.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Phone Extension</label>
                                                <input type='text' className="form-control" {...register('profile.ext',
                                                    {
                                                        pattern: {
                                                            value: /^[0-9]*$/,
                                                            message: "Phone extension must be a number"
                                                        }
                                                    }
                                                )}
                                                    onChange={async (e) => {
                                                        const value = e.target.value;
                                                        setValue('profile.ext', value);
                                                        await trigger('profile.ext');
                                                    }}
                                                />
                                                {errors?.profile?.ext && <div className="text-danger">{errors.profile.ext.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Joining Date</label>
                                                <input type='date' className="form-control" {...register('profile.doj')} />
                                                {errors?.profile?.doj && <div className="text-danger">{errors.profile.doj.message}</div>}

                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Date of Birth</label>
                                                <input type='date' className="form-control" {...register('profile.dob')} max={new Date().toISOString().split('T')[0]} />
                                                {errors?.profile?.dob && <div className="text-danger">{errors.profile.dob.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Date of Leaving</label>
                                                <input type='date' className="form-control" {...register('profile.dol')} />
                                                {errors?.profile?.dol && <div className="text-danger">{errors.profile.dol.message}</div>}

                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="form-label">Department</label>
                                                <Controller
                                                    name="department_id"
                                                    control={control}
                                                    rules={{ required: "The department field is required" }}
                                                    render={({ field }) => (
                                                        <Select
                                                            {...field}
                                                            options={departmentOptions}
                                                            placeholder="Select a department"
                                                            isSearchable
                                                            classNamePrefix="react-select"
                                                            value={departmentOptions.find(option => option.value === field.value) || null}
                                                            onChange={(selectedOption) => {
                                                                field.onChange(selectedOption?.value);
                                                                fetchDesignationOptions(selectedOption?.value);
                                                            }}
                                                        />
                                                    )}
                                                />
                                                {errors.department_id && <div className="text-danger">{errors.department_id.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="form-label">Designation</label>
                                                <Controller
                                                    name="designation_id"
                                                    control={control}
                                                    rules={{ required: "The designation field is required" }}
                                                    render={({ field }) => (
                                                        <Select
                                                            {...field}
                                                            options={designationOptions}
                                                            placeholder="Select a designation"
                                                            isSearchable
                                                            classNamePrefix="react-select"
                                                            value={designationOptions.find(option => option.value === field.value) || null}
                                                            onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                                                        />
                                                    )}
                                                />
                                                {errors.designation_id && <div className="text-danger">{errors.designation_id.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Role</label>
                                                <Controller
                                                    name="roles"
                                                    control={control}
                                                    rules={{ required: "Role is required" }}
                                                    render={({ field }) => (
                                                        <AsyncSelect
                                                            {...field}
                                                            cacheOptions
                                                            defaultOptions
                                                            isMulti={true}
                                                            loadOptions={fetchRoleOptions}
                                                            onChange={(selectedOption) => {
                                                                setSelectedRole(selectedOption);
                                                                field.onChange(selectedOption ? selectedOption.map(opt => opt.value) : []);
                                                            }}
                                                            value={selectedRole}
                                                            placeholder="Select a role" />
                                                    )}
                                                />
                                                {errors.roles && <div className="text-danger">{errors.roles.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <div className="form-group">
                                                <label className="mb-1 form-label">Status</label>
                                                <select {...register('status')}
                                                    className="form-select">
                                                    <option value="">Select</option>
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                </select>
                                                {errors.status && <div className="text-danger">{errors.status.message}</div>}
                                            </div>
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-primary">
                                        Save
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default EditUser