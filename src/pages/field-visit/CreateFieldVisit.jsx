import { useState } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
// import FieldVisitService from '../../services/FieldVisitService'
import CustomersService from '../../services/CustomersService'
import { toast, ToastContainer } from 'react-toastify'
import { Controller, useForm } from 'react-hook-form'
import AsyncCreatableSelect from 'react-select/async-creatable';
import CreateCustomer from './modal/CreateCustomer'
import UploadFile from '../../components/UploadFile'
import SelectTag from '../../components/SelectTag'
import { fieldVisitOptions } from '../../utils/OptionUtils'

const CreateFieldVisit = () => {
    const { register, handleSubmit, control, formState: { errors }, setValue } = useForm()
    const [loading, setLoading] = useState(false)
    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [showCustomerModal, setShowCustomerModal] = useState(false)

    const fetchCustomerOptions = async (inputValue) => {
        try {
            if (!inputValue) return [];
            const response = await CustomersService.listAll(inputValue);
            if (response.status === 200 && response.data.success) {
                return response.data.data.map(customer => ({
                    value: customer.id,
                    label: customer.company
                }));
            }
        } catch (error) {
            console.error("Error fetching customer options:", error);
        }
        return [];
    };

    const createNewCustomer = async (data) => {
        setShowCustomerModal(true);
    }

    const onFieldVisitSubmit = (data) => {
        setLoading(true)
        console.log("Form data submitted:", data)
    }
    const onCustomerSubmit = async (data) => {
        try {
            const response = await CustomersService.create({ data });
            if (response.status === 201) {
                fetchCustomerOptions();
                toast.success(response?.data?.message);
                setShowCustomerModal(false);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while creating new customer');
            console.error('Error creating new customer', error);
        }
    }
    const handleFileUpload = (urls) => {
        console.log("Uploaded URLs:", urls)
    }
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    return (
        <>
            <AppSidebar />
            <div className="main-content">
            <AppHeader userData={handleUserData}/>
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Create Field Visit"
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
                                                <div className="mb-3">
                                                    <label htmlFor="customer_id" className="form-label">Customer</label>
                                                    <Controller
                                                        name="customer_id"
                                                        control={control}
                                                        render={({ field }) => (
                                                            <AsyncCreatableSelect
                                                                {...field}
                                                                cacheOptions
                                                                isClearable
                                                                isSearchable
                                                                loadOptions={(inputValue) => fetchCustomerOptions(inputValue)} onChange={(selectedOption) => {
                                                                    field.onChange(selectedOption);
                                                                    setSelectedCustomer(selectedOption);
                                                                }}
                                                                value={selectedCustomer}
                                                                onCreateOption={(inputValue) => {
                                                                    return createNewCustomer(inputValue);
                                                                }}
                                                            />
                                                        )}
                                                    />

                                                    {errors.name && (
                                                        <p className="text-danger">{errors.name.message}</p>
                                                    )}
                                                </div>

                                                <div className="mb-3">
                                                    <label className="form-label">Visit Date</label>
                                                    <input type="date" className="form-control" {...register("visit_date")} />
                                                    {errors.visit_date && (
                                                        <p className="text-danger">{errors.visit_date?.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Origin</label>
                                                    <input type="text" className="form-control" {...register("origin")} />
                                                    {errors.origin && (
                                                        <p className="text-danger">{errors.origin?.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Destination</label>
                                                    <input type="text" className="form-control" {...register("destination")} />
                                                    {errors.destination && (
                                                        <p className="text-danger">{errors.destination?.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Purpose</label>
                                                    <SelectTag
                                                        name="purpose"
                                                        label="purpose"
                                                        isRequired={true}
                                                        control={control}
                                                        options={fieldVisitOptions}
                                                    />
                                                    {errors.purpose && (
                                                        <p className="text-danger">{errors.purpose?.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Remark</label>
                                                    <textarea className="form-control" {...register("remark")} />
                                                    {errors.remark && (
                                                        <p className="text-danger">{errors.remark?.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <div className="col">
                                                        <label className="form-label">Images</label>
                                                        <UploadFile folderName="field-visit" onFileUpload={handleFileUpload} />
                                                    </div>
                                                </div>
                                                <div className="text-end">
                                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                                        {loading ? 'Creating...' : 'Create'}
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

            {showCustomerModal &&
                <CreateCustomer
                    show={showCustomerModal}
                    onClose={() => setShowCustomerModal(false)}
                    onSubmit={onCustomerSubmit}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    register={register}
                    setValue={setValue}
                />
            }
        </>
    )
}

export default CreateFieldVisit