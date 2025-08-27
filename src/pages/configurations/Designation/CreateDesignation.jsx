import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import DesignationService from '../../../services/DesignationService';
import DepartmentService from '../../../services/DepartmentService';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';

const CreateDesignation = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, control, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const [departmentList, setDepartmentList] = useState([]);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    useEffect(() => {

        const fetchDepartment = async () => {
            try {
                const response = await DepartmentService.listAll();
                const departmentList = response?.data?.data;
                const formattedDepartmentList = departmentList?.map((department) => ({
                    value: department.id,
                    label: department.name,
                }));
                setDepartmentList(formattedDepartmentList);
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error while fetching departments');
                console.error('Failed to load departments', error);
            }
        };

        fetchDepartment();
    }, []);

    const onSubmit = async (data) => {
        setLoading(true);
        const requestBody = {
            data: {
                ...data,
                department_id: data?.department ? data?.department?.value : null,
            }
        };
        try {
            const response = await DesignationService.create(requestBody);
            if (response?.status === 201) {
                toast.success(response?.data?.message || 'Designation created successfully');
                setTimeout(() => {
                    navigate('/designations');
                }, 500);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while creating designation');
            console.error('Error creating designation', error);
        } finally {
            setLoading(false);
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
                                title="Create Designation"
                                user={user}
                                module="designations"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/designations",
                                        className: "btn btn-sm btn-primary"
                                    }
                                ]}
                            />
                            <div className="card p-4">
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        {/* Department Name */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Name</label>
                                                <input
                                                    type="text"
                                                    {...register('name', {
                                                        required: 'Name is required',
                                                        minLength: { value: 3, message: 'Name must be at least 3 characters' }
                                                    })}
                                                    className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                                                />
                                                {errors?.name && <div className="invalid-feedback">{errors?.name?.message}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Department List*/}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Department</label>
                                                <Controller
                                                    name="department"
                                                    control={control}
                                                    rules={{ required: "Department field is required" }}
                                                    defaultValue=""
                                                    render={({ field }) => (
                                                        <Select
                                                            {...field}
                                                            options={departmentList}
                                                            closeMenuOnSelect={true}
                                                            isClearable={true}
                                                        />
                                                    )}
                                                />
                                                {errors?.department && <div className="invalid-feedback d-block">{errors?.department?.message}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Description Box */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Description</label>
                                                <textarea
                                                    {...register('description', {
                                                        maxLength: { value: 255, message: 'Description must be at least 255 characters' }
                                                    })}
                                                    className={`form-control ${errors?.description ? 'is-invalid' : ''}`}
                                                    rows="4"
                                                />
                                                {errors?.description && <div className="invalid-feedback">{errors?.description?.message}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                    </div>
                                    <div className='text-end'>
                                        <button type="submit" className="btn btn-primary" disabled={loading}>
                                            {loading ? 'Creating...' : 'Create'}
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

export default CreateDesignation;