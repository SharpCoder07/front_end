import React, { useEffect, useState, useCallback } from 'react'
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { toast, ToastContainer } from 'react-toastify'
import { Controller, useForm } from 'react-hook-form'
import SelectTag from '../../components/SelectTag';
import { fieldVisitOptions } from '../../utils/OptionUtils';
import { fieldVisitStatusOptions } from '../../utils/OptionUtils';
import UploadFile from '../../components/UploadFile';
import AsyncCreatableSelect from 'react-select/async-creatable';
import CustomersService from '../../services/CustomersService'
import { useParams } from 'react-router-dom';
import FieldVisitService from '../../services/FieldVisitService';


const UpdateFieldVisit = () => {
    const { register, handleSubmit, control, formState: { errors }, reset } = useForm();
    const [user, setUser] = useState({});
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const handleUserData = (user) => {
        setUser(user);
    }
    const fetchCustomerOptions = async (inputValue) => {
        setLoading(true);
        try {
            if (!inputValue) return [];
            const response = await CustomersService.listAll(inputValue);
            if (response.status === 200 && response.data.success) {
                setLoading(false);
                return response.data.data.map(customer => ({
                    value: customer.id,
                    label: customer.company
                }));
            }
        } catch (error) {
            setLoading(false);
            toast.error(error?.response?.data?.message || error?.message);
            console.error("Error fetching customer options:", error);
        }
        return [];
    };
    const fetchFieldVisit = useCallback(async () => {
        try {
            const response = await FieldVisitService.get(id);
            if (response.status === 200 && response.data.success) {
                const fieldVisit = response.data.data;
                const formattedDate = fieldVisit?.visit_date
                    ? new Date(fieldVisit.visit_date).toISOString().split('T')[0]
                    : '';

                const customerOption = {
                    value: fieldVisit.customer_id,
                    label: fieldVisit.customer?.company || 'Customer', // fallback label
                };

                reset({
                    ...fieldVisit,
                    visit_date: formattedDate,
                });
                setSelectedCustomer(customerOption);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message);
            console.error("Error fetching field visit:", error);
        }
    }, [id, reset]);

    useEffect(() => {
        fetchFieldVisit();
    }, [fetchFieldVisit, id])
    const onFieldVisitSubmit = async (data) => {
        try {
            const response = await FieldVisitService.update(id, { data });
            if (response.status === 200) {
                const responseData = response?.data?.data;
                toast.success(response?.data?.message);
                const formattedDate = responseData?.visit_date
                    ? new Date(responseData.visit_date).toISOString().split('T')[0]
                    : '';
                reset({
                    ...responseData,
                    visit_date: formattedDate,
                });
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message);
            console.error("Error updating field visit:", error);
        }
    }
    const handleFileUpload = (urls) => {
        console.log("Uploaded URLs:", urls)
    }
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Update Field Visit"
                                button_label1="Back"
                                link_to1="/field-visits"
                                className1="btn btn-sm btn-primary"
                                user={user}
                                module="field-visits"
                            />
                            <div className="row">
                                <div className="col-12 col-xl-12">
                                    <div className="card">
                                        <div className="card-body">
                                            <form onSubmit={handleSubmit(onFieldVisitSubmit)}>

                                                <div className="row mb-3">
                                                    <div className="col-md-6">
                                                        <label htmlFor="customer_id" className="form-label">Customer</label>
                                                        <Controller
                                                            name="customer_id"
                                                            control={control}
                                                            rules={{ required: "The customer field is required" }}
                                                            render={({ field }) => (
                                                                <AsyncCreatableSelect
                                                                    {...field}
                                                                    cacheOptions
                                                                    isClearable
                                                                    isSearchable
                                                                    loadOptions={fetchCustomerOptions}
                                                                    onChange={(selectedOption) => {
                                                                        setSelectedCustomer(selectedOption);
                                                                        field.onChange(selectedOption?.value || null);
                                                                    }}
                                                                    value={selectedCustomer}
                                                                />
                                                            )}
                                                        />

                                                        {errors.customer_id && <p className="text-danger">{errors.customer_id.message}</p>}
                                                    </div>

                                                    <div className="col-md-6">
                                                        <label className="form-label">Visit Date</label>
                                                        <input type="date" className="form-control" {...register("visit_date", { required: "The visit date field is required" })} />
                                                        {errors.visit_date && <p className="text-danger">{errors.visit_date.message}</p>}
                                                    </div>
                                                </div>

                                                <div className="row mb-3">
                                                    <div className="col-md-6">
                                                        <label className="form-label">Origin</label>
                                                        <input type="text" className="form-control" {...register("origin", { required: "The origin field is required" })} />
                                                        {errors.origin && <p className="text-danger">{errors.origin.message}</p>}
                                                    </div>

                                                    <div className="col-md-6">
                                                        <label className="form-label">Destination</label>
                                                        <input type="text" className="form-control" {...register("destination", { required: "The destination field is required" })} />
                                                        {errors.destination && <p className="text-danger">{errors.destination.message}</p>}
                                                    </div>
                                                </div>

                                                <div className="row mb-3">
                                                    <div className="col-md-6">
                                                        <label className="form-label">Contact Person</label>
                                                        <input type="text" className="form-control" {...register("contact_person_name", { required: "The contact person field is required" })} />
                                                        {errors.contact_person_name && <p className="text-danger">{errors.contact_person_name.message}</p>}
                                                    </div>

                                                    <div className="col-md-6">
                                                        <label className="form-label">Contact Person Number</label>
                                                        <input
                                                            type="tel"
                                                            className="form-control"
                                                            maxLength={10}
                                                            {...register("contact_person_number", {
                                                                required: "The contact person number field is required",
                                                                pattern: {
                                                                    value: /^[0-9]{10}$/,
                                                                    message: "Phone number must be 10 digits"
                                                                }
                                                            })}
                                                        />
                                                        {errors.contact_person_number && <p className="text-danger">{errors.contact_person_number.message}</p>}
                                                    </div>

                                                </div>
                                                <div className="row mb-3">
                                                    {/* <div className="col-md-6">
                                                <label className="form-label">Contact Person Number II</label>
                                                <input type="text" className="form-control" {...register("contact_person_number2")} />
                                                {errors.contact_person_number2 && <p className="text-danger">{errors.contact_person_number2.message}</p>}
                                            </div> */}
                                                    <div className="col-md-6">
                                                        <label className="form-label">Contact Person Email</label>
                                                        <input type="text" className="form-control" {...register("contact_person_email", {
                                                            required: "The contact person email field is required",
                                                            pattern: {
                                                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                                message: "Email must be a valid email address"
                                                            }
                                                        })} />
                                                        {errors.contact_person_email && <p className="text-danger">{errors.contact_person_email.message}</p>}
                                                    </div>

                                                    <div className="col-md-6">
                                                        <label className="form-label">Purpose</label>
                                                        <SelectTag
                                                            name="purpose"
                                                            label="purpose"
                                                            control={control}
                                                            options={fieldVisitOptions}
                                                        />
                                                        {errors.purpose && <p className="text-danger">{errors.purpose.message}</p>}
                                                    </div>

                                                </div>


                                                <div className="row mb-3">
                                                    <div className="col-12">
                                                        <label className="form-label">Remarks</label>
                                                        <textarea className="form-control" {...register("remarks", { required: "The remark field is required" })} />
                                                        {errors.remarks && <p className="text-danger">{errors.remarks.message}</p>}
                                                    </div>
                                                </div>

                                                <div className="row mb-3">
                                                    <div className="col-12">
                                                        <label className="form-label">Images</label>
                                                        <UploadFile folderName="field-visit" onFileUpload={handleFileUpload} />
                                                    </div>
                                                </div>
                                                <div className="row mb-3">
                                                    <div className="col-12">
                                                        <label className="form-label">Status</label>
                                                        <SelectTag
                                                            name="status"
                                                            label="status"
                                                            control={control}
                                                            options={fieldVisitStatusOptions}
                                                            isRequired={true}
                                                        />
                                                        {errors.status && <p className="text-danger">{errors.status.message}</p>}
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

export default UpdateFieldVisit