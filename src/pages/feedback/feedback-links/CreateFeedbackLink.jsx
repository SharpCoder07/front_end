import React, { useEffect, useState } from 'react'
import AppSidebar from '../../../components/AppSidebar'
import AppHeader from '../../../components/AppHeader'
import PageHeader from '../../../components/PageHeader'
import { toast, ToastContainer } from 'react-toastify'
import CustomerService from '../../../services/CustomersService'
import { useForm, Controller } from 'react-hook-form';
import EmployeeService from '../../../services/EmployeeService';
import FeedbackLinkService from '../../../services/FeedbackLinkService';


const CreateFeedbackLink = () => {
    const { control, handleSubmit, formState: { errors }, reset, register } = useForm();
    const [customerOptions, setCustomerOptions] = useState([]);
    const [link, setLink] = useState(null);
    const [productOptions, setProductOptions] = useState([]);
    const [customer, setCustomer] = useState({});
    const base_url = process.env.REACT_APP_BASE_URL
    const [employeeOptions, setEmployeeOptions] = useState([]);
    const [productId, setProductId] = useState('');

    const fetchCustomerList = async () => {
        try {
            const response = await CustomerService.listAll();
            if (response.status === 200) {
                const options = response.data.data.map(category => ({
                    value: category.id,
                    label: category.company
                }));
                setCustomerOptions(options);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    useEffect(() => {
        fetchCustomerList();
    }, [])
    const fetchCustomerProducts = async (id) => {
        try {
            const response = await CustomerService.customerProductList(id);
            if (response.status === 200) {
                const productList = response?.data?.data;
                if (productList.length > 0) {
                    const options = productList?.map(product => ({
                        value: product?.id,
                        label: product?.name
                    }))
                    setProductOptions(options);
                    const customerData = {
                        id: customer.id,
                        company: customer.company
                    }
                    setCustomer(customerData);
                } else {
                    toast.error("No products found for this customer");
                }
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    const handleSelectChange = (customerId) => {
        setCustomer(customerOptions.find(option => option.value === customerId) || {});
        setEmployeeOptions([{ value: "", label: "Select an Employee" }]);
        setLink(null);
        fetchCustomerProducts(customerId);
        employeeList(customerId);
    }
    const handleEmployeeChange = (employeeId) => {
        const data = {
            customer_id: customer.id,
            employee_id: employeeId,
            product_id: productId,
            timestamp: new Date().getTime()
        }
        const encryptedData = btoa(JSON.stringify(data));
        const shortUrl = `${base_url}/feedbacks/create?data=${encryptedData}`
        setLink(shortUrl);
    }
    const employeeList = async (customerId) => {
        try {
            const response = await EmployeeService.list(customerId);
            if (response.status === 200) {
                const options = response.data.data.map(employee => ({
                    value: employee.id,
                    label: employee.name
                }));
                setEmployeeOptions(options);
            } else {
                toast.error("No employees found for this customer");
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    const handleProductChange = (productId) => {
        setProductId(productId);
    }
    const onSubmit = async (data) => {
       try {
        data.type = 'product_feedback';
        data.link = link;
        const response = await FeedbackLinkService.create({data});
        if (response.status === 201) {
            toast.success(response?.data?.message);
            reset();
            setLink(null);
        }
       } catch (error) {
        toast.error(error?.message || "An error occurred");
       }
    }
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader title="Create Feedback Link" button_label1="Back" link_to1="/feedback-links"  />
                            <div className="tab-content">
                                <div
                                    className="tab-pane fade show active"
                                    id="TabPane"
                                    role="tabpanel"
                                    aria-labelledby="TabTab"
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
                                                    <div className="col-md-6">
                                                        <label className="form-label">Customers</label>
                                                        <Controller
                                                            name="customer_id"
                                                            control={control}
                                                            rules={{ required: 'Customer is required.' }}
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
                                                        {errors.customer_id && <p className="text-danger">{errors.customer_id.message}</p>}
                                                    </div>
                                                    <div className="col-md-6">
                                                    <label className="form-label">Products</label>
                                                    <Controller
                                                            name="product_id"
                                                            control={control}
                                                            rules={{ required: 'Product is required.' }}
                                                            render={({ field }) => (
                                                                <select
                                                                    {...field}
                                                                    className="form-select"
                                                                    value={field.value || ""}
                                                                    onChange={(e) => {
                                                                        field.onChange(e.target.value);
                                                                        handleProductChange(e.target.value);
                                                                    }}
                                                                    disabled={productOptions.length === 0}
                                                                >
                                                                    <option value="" disabled>Select a product</option>
                                                                    {productOptions.map((option) => (
                                                                        <option key={option.value} value={option.value}>
                                                                            {option.label}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            )}
                                                        />
                                                        {errors.product_id && <p className="text-danger">{errors.product_id.message}</p>}
                                                    </div>
                                                </div>
                                                <div className="row mt-3">
                                                    <div className="col-12">
                                                        <label className="form-label fw-bold">Employees</label>
                                                        <div className="input-group shadow-sm">
                                                        <Controller
                                                            name="employee_id"
                                                            rules={{ required: 'Employee is required.' }}
                                                            control={control}
                                                            render={({ field }) => (
                                                                <select
                                                                    {...field}
                                                                    className="form-select"
                                                                    value={field.value || ""}
                                                                    onChange={(e) => {
                                                                        field.onChange(e.target.value);
                                                                        handleEmployeeChange(e.target.value);
                                                                    }}
                                                                    disabled={employeeOptions.length === 0}
                                                                >
                                                                    <option value="" disabled>Select an Employee</option>
                                                                    {employeeOptions.map((option) => (
                                                                        <option key={option.value} value={option.value}>
                                                                            {option.label}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            )}
                                                        />
                                                        {errors.employee_id && <p className="text-danger">{errors.employee_id.message}</p>}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row mt-3">
                                                    <div className="col-12">
                                                        <label className="form-label fw-bold">Short Link</label>
                                                        <div className="input-group shadow-sm">
                                                            <input
                                                                type="text"
                                                                name="link"
                                                                {...register("link")}
                                                                className="form-control rounded-start"
                                                                placeholder="Short Link"
                                                                value={link || ""}
                                                                readOnly
                                                            />
                                                        </div>
                                                        <button
                                                            type='submit'
                                                            className="btn btn-primary rounded-end fw-bold ms-2"
                                                        >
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

export default CreateFeedbackLink