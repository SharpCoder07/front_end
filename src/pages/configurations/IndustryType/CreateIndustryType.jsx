import { useState } from 'react';
import { useForm, } from 'react-hook-form';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import IndustryTypeService from '../../../services/IndustryTypeService';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';
import { handleApiError } from '../../../handlers/ValidationErrorHandler';

const CreateIndustryType = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, setError } = useForm();
    const [loading, setLoading] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    const convertToStandardFormat = (text) => {
        return text.toLowerCase().replace(/\s+/g, '-');
    };

    const onSubmit = async (data) => {
        setLoading(true);
        const formattedName = convertToStandardFormat(data.name);
        const payload = {
            ...data,
            name: formattedName,
        };
        try {
            const response = await IndustryTypeService.create({ data: payload });
            if (response?.status === 201) {
                toast.success(response?.data?.message);
                setTimeout(() => {
                    navigate('/industry-types');
                }, 2000);
            }
        } catch (error) {
            handleApiError(error, setError);
            console.error('Error creating industry type', error);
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
                                title="Create Industry Type"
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
                                        {/* Industry Type */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Industry Type</label>
                                                <input
                                                    type="text"
                                                    {...register('name', {
                                                        required: 'Industry Type is required',
                                                        minLength: { value: 2, message: 'Industry Type must be at least 2 characters' }
                                                    })}
                                                    className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                                                />
                                                {errors?.name && <div className="text-danger">{errors?.name?.message}</div>}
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

export default CreateIndustryType;