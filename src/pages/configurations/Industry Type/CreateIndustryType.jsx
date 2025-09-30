import { useState } from 'react';
import { useForm, } from 'react-hook-form';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import IndustryTypeService from '../../../services/IndustryTypeService';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';

const CreateIndustryType = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const response = await IndustryTypeService.create({ data });
            if (response?.status === 201) {
                toast.success(response?.data?.message);
                // setTimeout(() => {
                //     navigate('/industry-types');
                // }, 2000);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while creating industry type');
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
                                        {/* Industry Name */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Industry Name</label>
                                                <input
                                                    type="text"
                                                    {...register('name', {
                                                        required: 'Industry Name is required',
                                                        minLength: { value: 2, message: 'Industry Name must be at least 2 characters' }
                                                    })}
                                                    className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                                                />
                                                {errors?.name && <div className="text-danger">{errors?.name?.message}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Description Box */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Type</label>
                                                <input
                                                    type="text"
                                                    {...register('type', {
                                                        required: 'Type is required',
                                                    })}
                                                    className={`form-control ${errors?.type ? 'is-invalid' : ''}`}
                                                    rows="4"
                                                />
                                                {errors?.type && <div className="text-danger">{errors?.type?.message}</div>}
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