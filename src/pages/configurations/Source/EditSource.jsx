import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import SourceService from '../../../services/SourceService';
import { toast } from 'react-toastify';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';
import { handleApiError } from '../../../handlers/ValidationErrorHandler';

const EditSource = () => {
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
            const Response = await SourceService.get(id);
            const responseData = Response.data.data;

            if (responseData) {
                reset({
                    ...responseData,
                });
            } else {
                toast.error(Response?.data?.message || "Source data is empty or undefined");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching source data');
            console.error('Error fetching source', error);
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
            const response = await SourceService.update(id, { data: payload });
            if (response?.status === 200) {
                toast.success(response?.data?.message || 'Source updated successfully.');
                setTimeout(() => {
                    navigate('/sources');
                }, 2000);
            }
        } catch (error) {
            handleApiError(error, setError);
            console.error('Error updating source', error);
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
                                title="Edit Source"
                                user={user}
                                module="source"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/sources",
                                        className: "btn btn-sm btn-primary"
                                    }
                                ]}
                            />
                            <div className="card p-4">
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        {/* Sources */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Sources</label>
                                                <input
                                                    type="text"
                                                    {...register('name', {
                                                        required: 'Source is required',
                                                        minLength: { value: 2, message: 'Source must be at least 2 characters' }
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

export default EditSource;