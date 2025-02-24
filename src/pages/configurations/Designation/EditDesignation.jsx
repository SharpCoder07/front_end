import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AppSidebar from '../../../components/AppSidebar';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import DesignationService from '../../../services/DesignationService';
import { ToastContainer, toast } from 'react-toastify';

const EditDesignation = () => {
    const { id } = useParams();
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);

    const fetchData = useCallback(async () => {
        try {
            const Response = await DesignationService.get(id);
            const designationData = Response.data.data;

            if (designationData) {
                reset({
                    ...designationData,
                });
            } else {
                toast.error('Designation data is empty or undefined');
            }
        } catch (error) {
            console.error('Error fetching data', error);
            toast.error('Error fetching data');
        }
    }, [id, reset]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const onSubmit = async (data) => {
        setLoading(true);
        const requestBody = {
            data: {
                ...data,
            }
        };
        try {
            const response = await DesignationService.update(id, requestBody);
            if (response.status === 200) {
                toast.success('Designation data updated successfully');
            }
        } catch (error) {
            toast.error('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader title='Edit Designation' button_label2="Back"
               link_to2="/designations" className2="btn btn-primary btn-sm text-white" />
                            <div className="card p-4">
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        {/* Designation Name */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Name</label>
                                                <input
                                                    type="text"
                                                    {...register('name', {
                                                        required: 'Name is required',
                                                        minLength: { value: 3, message: 'Name must be at least 3 characters' }
                                                    })}
                                                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                                />
                                                {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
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
                                                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                                    rows="4"
                                                />
                                                {errors.description && <div className="invalid-feedback">{errors.description.message}</div>}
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
                                                {errors.status && <div className="invalid-feedback">{errors.status.message}</div>}
                                            </div>
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Saving...' : 'Save'}
                                    </button>
                                </form>
                                <ToastContainer />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EditDesignation;