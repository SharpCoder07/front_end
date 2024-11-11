import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import LeadsService from '../../services/LeadsService';

const EditLead = () => {
    const { id: leadId } = useParams();
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    useEffect(() => {
        const fetchLead = async () => {
            if (leadId) {
                const response = await LeadsService.getLeads(leadId);
                if (response.status) {
                    const leadData = response.data.data;
                    reset(leadData);
                }
            }
        };
        fetchLead();
    }, [leadId, reset]);

    const onSubmit = async (data) => {
        const requestBody = {
            data: { ...data },
        };

        try {
            await LeadsService.updateLeads(leadId, requestBody);
            toast.success('Lead updated successfully!');
        } catch (error) {
            toast.error('Failed to update lead: ' + (error.message || 'Unknown error'));
        }
    };

        // Function to only allow numbers
        const handleInputChange = (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
        };

    return (
        <>
            <ToastContainer />
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader title="Edit Lead" />
                            <div className="card p-4">
                                <form className="row g-3" onSubmit={handleSubmit(onSubmit)}>
                                    <div className="col-md-4">
                                        <label className="form-label">Status</label>
                                        <select {...register('status', { required: "The status must be open, converted, or closed." })} className="form-select">
                                            <option value="">Select</option>
                                            <option value="open">Open</option>
                                            <option value="closed">Closed</option>
                                            <option value="converted">Converted</option>
                                        </select>
                                        {errors.status && <p className="text-danger">{errors.status.message}</p>}
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label">Source</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            {...register('source', { required: "The source field is required." })}
                                        />
                                        {errors.source && <p className="text-danger">{errors.source.message}</p>}
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label">Assigned</label>
                                        <select {...register('assigned')} className="form-select">
                                            <option value="">Select</option>
                                            <option value="ajeet">Ajeet</option>
                                            <option value="sumit">Sumit</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            {...register('name', {
                                                required: "The name field is required.",
                                                minLength: { value: 3, message: "The name must be at least 3 characters." },
                                            })}
                                        />
                                        {errors.name && <p className="text-danger">{errors.name.message}</p>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            {...register('email', {
                                                required: "The email field is required.",
                                                pattern: {
                                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                    message: "Email must be a valid email address.",
                                                },
                                            })}
                                        />
                                        {errors.email && <p className="text-danger">{errors.email.message}</p>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Phone</label>
                                        <input
                                            type="tel"
                                            maxLength={10}
                                            {...register('phone', {
                                                required: "The phone number field is required.",
                                                minLength: { 
                                                    value: 10, 
                                                    message: "The phone number must be a 10-digit number." },
                                                maxLength: { 
                                                    value: 10, 
                                                    message: "The phone number must be a 10-digit number." },
                                                pattern: {
                                                    value: /^\d+$/,
                                                    message: "Phone number must contain only digits.",
                                                }

                                            })}

                                            onInput={handleInputChange}
                                            className={`form-control ${errors.mobile_no ? 'is-invalid' : ''}`}
                                        />
                                        {errors.phone && <p className="text-danger">{errors.phone.message}</p>}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Address</label>
                                        <input type="text" className="form-control" {...register('address')} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Designation</label>
                                        <input type="text" className="form-control" {...register('designation')} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">City</label>
                                        <input type="text" className="form-control" {...register('city')} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">State</label>
                                        <input type="text" className="form-control" {...register('state')} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Website</label>
                                        <input type="text" className="form-control" {...register('website')} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Department</label>
                                        <input type="text" className="form-control" {...register('department')} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Country</label>
                                        <input type="text" className="form-control" {...register('country')} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Zipcode</label>
                                        <input type="text" className="form-control" {...register('zipcode')} />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Lead Value</label>
                                        <input type="text" className="form-control" {...register('value')} />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Company</label>
                                        <input type="text" className="form-control" {...register('company')} />
                                    </div>
                                    <div className="col-12">
                                        <button type="submit" className="btn btn-primary">Save Lead</button>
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
