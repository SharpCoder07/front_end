import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import DepartmentService from '../../../services/DepartmentService';
import { toast } from 'react-toastify';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';

const EditDepartment = () => {
    const { id } = useParams();
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    const fetchData = useCallback(async () => {
        try {
            const Response = await DepartmentService.get(id);
            const departmentData = Response.data.data;

            if (departmentData) {
                reset({
                    ...departmentData,
                });
            } else {
                toast.error(Response?.data?.message || "Department data is empty or undefined");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching department');
            console.error('Error fetching department', error);
        }
    }, [id, reset]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const response = await DepartmentService.update(id, { data });
            if (response?.status === 200) {
                toast.success(response?.data?.message || 'Department updated successfully.');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while updating department');
            console.error('Error updating department', error);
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
                                title="Edit Department"
                                user={user}
                                module="departments"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/departments",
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
                                                        minLength: { value: 2, message: 'Name must be at least 2 characters' }
                                                    })}
                                                    className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                                                />
                                                {errors?.name && <div className="invalid-feedback">{errors?.name?.message}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Description Box */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Description</label>
                                                <textarea
                                                    {...register('description', {
                                                        required: 'Description is required',
                                                        minLength: { value: 10, message: 'Description must be at least 10 characters' }
                                                    })}
                                                    className={`form-control ${errors?.description ? 'is-invalid' : ''}`}
                                                    rows="4"
                                                />
                                                {errors?.description && <div className="invalid-feedback">{errors?.description?.message}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Status*/}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group pb-4">
                                                <label className="mb-1 form-label">Status</label>
                                                <select
                                                    {...register('status', {
                                                        required: 'Status is required'
                                                    })}
                                                    className={`form-select ${errors.status ? 'is-invalid' : ''}`}
                                                >
                                                    <option value="">Select</option>
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                </select>
                                                {errors?.status && <div className="invalid-feedback">{errors?.status?.message}</div>}
                                            </div>
                                        </div>
                                    </div>
                                    <div className='text-end'>
                                        <button type="submit" className="btn btn-primary" disabled={loading}>
                                            {loading ? 'Saving...' : 'Save'}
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

export default EditDepartment;