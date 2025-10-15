import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import IndustryTypeService from '../../../services/IndustryTypeService';
import { toast } from 'react-toastify';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';
import { handleApiError } from '../../../handlers/ValidationErrorHandler';

const EditIndustryType = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { register, handleSubmit, reset, formState: { errors }, setError } = useForm();
    const [loading, setLoading] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    const convertToStandardFormat = (text) => {
        return text.toLowerCase().replace(/\s+/g, '-');
    };

    const fetchData = useCallback(async () => {
        try {
            const response = await IndustryTypeService.get(id);
            const responseData = response.data.data;

            if (responseData) {
                reset({
                    ...responseData,
                });
            } else {
                toast.error(response?.data?.message || "Industry type data is empty or undefined");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching industry type data');
            console.error('Error fetching industry type', error);
        }
    }, [id, reset]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const onSubmit = async (data) => {
        setLoading(true);
        const formattedName = convertToStandardFormat(data.name);
        const payload = {
            ...data,
            name: formattedName,
        };
        try {
            const response = await IndustryTypeService.update(id, { data: payload });
            if (response?.status === 200) {
                toast.success(response?.data?.message || 'Industry type updated successfully.');
                setTimeout(() => {
                    navigate('/industry-types');
                }, 2000);
            }
        } catch (error) {
            handleApiError(error, setError);
            console.error('Error updating industry type', error);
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
                                title="Edit Industry Type"
                                user={user}
                                module="industry-type"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/industry-types",
                                        className: "btn btn-sm btn-primary"
                                    }
                                ]}
                            />
                            <div className="card p-4">
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        {/* Industry type */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Industry Type</label>
                                                <input
                                                    type="text"
                                                    {...register('name', {
                                                        required: 'Industry type is required',
                                                        minLength: { value: 2, message: 'Industry type must be at least 2 characters' }
                                                    })}
                                                    className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                                                />
                                                {errors?.name && <div className="invalid-feedback">{errors?.name?.message}</div>}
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

export default EditIndustryType;