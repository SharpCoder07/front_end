import React from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import { toast, ToastContainer } from 'react-toastify'
import { Controller, useForm } from 'react-hook-form'

const FeedbackSettings = () => {
    const { register, handleSubmit, control, formState: { errors } } = useForm();
    const sourceOptions = [
        { value: 'google', label: 'Google' },
        { value: 'facebook', label: 'Facebook' },
        { value: 'linkedin', label: 'LinkedIn' },
        { value: 'twitter', label: 'Twitter' },
        { value: 'microsoft', label: 'Microsoft' },
    ]
    const handleSelectChange = (value) => {
        console.log(value);
    }
    const onSubmit = (data) => {
        console.log(data);
        toast.success("Feedback link created successfully!");
    }
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader title="Feedback Settings" />
                            <div className="tab-content">
                                <div
                                    className="tab-pane fade show active"
                                    id="FeedbackSettingsPane"
                                    role="tabpanel"
                                    aria-labelledby="FeedbackSettingsTab"
                                >
                                    <div className="card">
                                        {/* <div className="card-header">
                                            <div className="card-title">
                                                <div className="row align-items-end">
                                                    <div className="col">
                                                        <h2 className="header-title">Create Feedback Link</h2>
                                                    </div>
                                                </div>
                                            </div>
                                        </div> */}
                                        <div className="card-body">
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                <div className="row g-3">
                                                    <div className="col-12">
                                                        <label className="form-label">Source</label>
                                                        <Controller
                                                            name="source"
                                                            control={control}
                                                            rules={{ required: "Source is required" }}
                                                            render={({ field }) => (
                                                                <select
                                                                    {...field}
                                                                    className="form-select"
                                                                    value={field.value || ""}
                                                                    onChange={(e) => {
                                                                        field.onChange(e.target.value);
                                                                        handleSelectChange(e.target.value);
                                                                    }}
                                                                >
                                                                    <option value="" disabled>Select a Source</option>
                                                                    {sourceOptions.map((option) => (
                                                                        <option key={option.value} value={option.value}>
                                                                            {option.label}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            )}
                                                        />
                                                        {errors?.source &&
                                                            <p className="text-danger">{errors?.source?.message}</p>
                                                        }
                                                    </div>

                                                    <div className="col-12">
                                                        <label className="form-label">Link</label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            placeholder="Enter Link"
                                                            {...register("link", { required: "Link is required" })}
                                                        />
                                                        {errors?.link &&
                                                            <p className="text-danger">{errors?.link?.message}</p>
                                                        }
                                                    </div>
                                                </div>
                                                <div className="row mt-3">
                                                    <div className="col-12">
                                                        <button type="submit" className="btn btn-primary">
                                                            Save
                                                        </button>
                                                    </div>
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

export default FeedbackSettings