import React, { useState } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import { useForm } from "react-hook-form";
import ConfigurationService from '../../services/ConfigurationsServices'
import { toast, ToastContainer } from 'react-toastify';

const CreateConfiguration = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const [loading, setLoading] = useState(false);
    const onSubmit = async (data) => {
        try {
            setLoading(true);
            const response = await ConfigurationService.createConfiguration({ data });
            if (response.status === 201) {
                setLoading(false);
                toast.success(response?.data?.message);
                reset();
            } else {
                setLoading(false);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            setLoading(false);
            toast.error(error?.message || "An error occurred");
        }
    };
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Create Configuration"
                                button_label1="Back"
                                link_to1="/configurations"
                                className1="btn btn-sm btn-primary"
                            />
                            <div className="row mt-5">
                                <div className="col-12 col-xl-12">
                                    <div className="card">
                                        <div className="card-body">
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                <div className="row">

                                                    {/* Name */}
                                                    <div className="col-12 col-md-6 mb-2">
                                                        <label className="form-label">Name</label>
                                                        <input
                                                            type="text"
                                                            className={`form-control ${errors.name ? "is-invalid" : ""}`}
                                                            {...register("name", {
                                                                required: "Name is required",
                                                                maxLength: {
                                                                    value: 100,
                                                                    message: "Name cannot exceed 100 characters",
                                                                },
                                                            })}
                                                            placeholder="Enter Name"
                                                        />
                                                        {errors.name && (
                                                            <p className="text-danger">{errors.name.message}</p>
                                                        )}
                                                    </div>
                                                    {/* Label */}
                                                    <div className="col-12 col-md-6 mb-2">
                                                        <label className="form-label">Type</label>
                                                        <input
                                                            type="text"
                                                            className={`form-control ${errors.type ? "is-invalid" : ""}`}
                                                            {...register("type", {
                                                                maxLength: {
                                                                    value: 100,
                                                                    message: "Type cannot exceed 100 characters",
                                                                },
                                                            })}
                                                            placeholder="Enter type"
                                                        />
                                                        {errors.type && (
                                                            <p className="text-danger">{errors.type.message}</p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    {/* Value */}
                                                    <div className="col-12 mb-2">
                                                        <label className="form-label">Value</label>
                                                        <input
                                                            type="text"
                                                            className={`form-control ${errors.value ? "is-invalid" : ""}`}
                                                            {...register("value", {
                                                                maxLength: {
                                                                    value: 100,
                                                                    message: "Value cannot exceed 100 characters",
                                                                },
                                                            })}
                                                            placeholder="Enter Value"
                                                        />
                                                        {errors.value && (
                                                            <p className="text-danger">{errors.value.message}</p>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="text-end">
                                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                                        {loading ? 'Saving...' : 'Save'}
                                                    </button>
                                                    {loading && (
                                                        <div className="mt-3">
                                                            <div className="spinner-border text-primary" role="status">
                                                                <span className="sr-only">Loading...</span>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>

    )
}

export default CreateConfiguration