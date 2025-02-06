import React from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import { ToastContainer } from 'react-toastify'
import { Controller, useForm } from 'react-hook-form'

const FeedbackSettings = () => {
    const { control } = useForm();
    const customerOptions = [
        { value: 1, label: 'Customer 1' },
        { value: 2, label: 'Customer 2' },
        { value: 3, label: 'Customer 3' },
        { value: 4, label: 'Customer 4' },
        { value: 5, label: 'Customer 5' },
        { value: 6, label: 'Customer 6' },
        { value: 7, label: 'Customer 7' },
        { value: 8, label: 'Customer 8' },
        { value: 9, label: 'Customer 9' },
        { value: 10, label: 'Customer 10' }
    ]
    const handleSelectChange = (value) => {
        console.log(value);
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
                                            <form>
                                                <div className="row g-3">
                                                    <div className="col-md-6">
                                                        <label className="form-label">Customers</label>
                                                        <Controller
                                                            name="customer_id"
                                                            control={control}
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
                                                                    <option value="" disabled>Select a customer</option>
                                                                    {customerOptions.map((option) => (
                                                                        <option key={option.value} value={option.value}>
                                                                            {option.label}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            )}
                                                        />
                                                    </div>
                                                    {/* <div className="col-md-6">
                                                    <label className="form-label">Products</label>

                                                    </div> */}
                                                </div>
                                                <div className="row mt-3">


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