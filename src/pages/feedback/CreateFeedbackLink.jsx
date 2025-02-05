import React, { useEffect, useState } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import { toast, ToastContainer } from 'react-toastify'
import CustomerService from '../../services/CustomersService'
import { useForm, Controller } from 'react-hook-form';


const CreateFeedbackLink = () => {
    const { control } = useForm();
    const [customerOptions, setCustomerOptions] = useState([]);
    const [shortLink, setShortLink] = useState(null);
    const [copied, setCopied] = useState(false);
    const [productOptions, setProductOptions] = useState([]);
    const [customer, setCustomer] = useState({});
    const base_url = process.env.REACT_APP_BASE_URL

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
    const fetchCustomerDetails = async (id) => {
        try {
            const response = await CustomerService.get(id);
            if (response.status === 200) {
                const customer = response?.data?.data;
                if (customer.products.length > 0) {
                    const options = customer?.products.map(product => ({
                        value: product?.product?.id,
                        label: product?.product?.name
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
    const handleSelectChange = (value) => {
        fetchCustomerDetails(value);
    }
    const handleProductChange = (value) => {
        const data = {
            customer_id: customer.id,
            product_id: value
        }
        const encryptedData = btoa(JSON.stringify(data));
        const shortUrl = `${base_url}/feedbacks/create?data=${encryptedData}`
        setShortLink(shortUrl);
    }
    const handleCopy = () => {
        navigator.clipboard.writeText(shortLink || "")
            .then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            })
            .catch(err => console.error("Failed to copy:", err));
    };
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader title="Create Feedback Link" />
                            <div className="tab-content">
                                <div
                                    className="tab-pane fade show active"
                                    id="contactsListPane"
                                    role="tabpanel"
                                    aria-labelledby="contactsListTab"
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
                                                    <div className="col-md-6">
                                                    <label className="form-label">Products</label>
                                                    <Controller
                                                            name="product_id"
                                                            control={control}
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
                                                    </div>
                                                </div>
                                                <div className="row mt-3">
                                                    <div className="col-12">
                                                        <label className="form-label fw-bold">Short Link</label>
                                                        <div className="input-group shadow-sm">
                                                            <input
                                                                type="text"
                                                                className="form-control rounded-start"
                                                                placeholder="Short Link"
                                                                value={shortLink || ""}
                                                                readOnly
                                                            />
                                                        </div>
                                                        <button
                                                            type='button'
                                                            className="btn btn-primary rounded-end fw-bold btn-sm"
                                                            onClick={handleCopy}
                                                        >
                                                            📋 Copy
                                                        </button>
                                                        {copied && <div className="text-success mt-2 fw-bold">✅ Copied to clipboard!</div>}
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