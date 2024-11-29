import React, { useState, useEffect } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import CustomersService from "../../services/CustomersService";
import BillingShippingService from "../../services/BillingShippingService";
import { useParams, NavLink} from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { FaRegEdit } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";
import AddressFormComponent from './components/AddressFormComponent';
import AddressCardComponent from './components/AddressCardComponent';


const ViewCustomer = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('Customer');
    const [customer, setCustomer] = useState(null);
    const [loadingCustomer, setLoadingCustomer] = useState(true);
    const [error, setError] = useState(null);
    const companyId = parseInt(id);
    const [billingAddresses, setBillingAddresses] = useState([]);
    const [shippingAddresses, setShippingAddresses] = useState([]);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [addressId, setAddressId] = useState(null);
    const [addressType, setAddressType] = useState('');
    const [addressState, setAddressState] = useState({
        billing: { isCardVisible: true, isFormVisible: false},
        shipping: {isCardVisible:true, isFormVisible: false}
    });
    const toggleAddressView = (tab, view) => {
        setAddressState((prevState) => ({
            ...prevState,
            [tab]: {
                isCardVisible: view === 'card',
                isFormVisible: view === 'form'
            }
        }))
    }

    useEffect(() => {
        const fetchCustomer = async () => {
            try {
                const response = await CustomersService.get(id);
                if (response.status) {
                    setCustomer(response.data.data);
                } else {
                    setError(response.data.message);
                }
            } catch (error) {
                console.log("Some error occured", error);
                setError('Something went wrong');
            } finally {
                setLoadingCustomer(false);
            }
        };

        if (id) {
            fetchCustomer();
        }
    }, [id]);


    if (loadingCustomer) {
        return <div>Loading...</div>; 
    }
    const handleDelete = async () => {
        if (!addressId) return;
        try {
            if (addressType === 'billing') {
                await BillingShippingService.deleteBillingAddress(companyId, addressId);
                setBillingAddresses(billingAddresses.filter(address => address.id !== addressId));
            } else if (addressType === 'shipping') {
                await BillingShippingService.deleteShippingAddress(companyId, addressId);
                setShippingAddresses(shippingAddresses.filter(address => address.id !== addressId));
            }
            toast.success("Address deleted successfully!");

        } catch (err) {
            toast.error(`Failed to delete address: ${err.message}`);
        } finally {
            setShowConfirmModal(false);
            setAddressId(null);
            setAddressType('');
        }
    };

    const onBillingSubmit = async (data) => {
        try {
            const response = await BillingShippingService.createBillingAddress({data});
            toast.success(response.data.message);
            setBillingAddresses((prevAddresses) => [...prevAddresses, response.data.data]);
        } catch (error) {
            const message = error.response?.data?.data?.message || 'Error saving billing address!';
            toast.error(message);
        }
    };

    const onShippingSubmit = async (data) => {
        try {
            const response = await BillingShippingService.createShippingAddress({data});
            toast.success(response.data.message);
            setShippingAddresses((prevAddresses) => [...prevAddresses, response.data.data]);
        } catch (error) {
            const message = error.response?.data?.data?.message || 'Error saving shipping address!';
            toast.error(message);
        }
    
    };

    const renderCustomer = (customer) => {
        return <div>
        <div className="row">
            <div className="col-12 col-md-12 col-lg-8 mb-4">
                <div className="card p-4">
                    <p className='d-flex justify-content-between'><strong>Company Name:</strong> {customer.company}</p>
                    <p className='d-flex justify-content-between'><strong>VAT Number:</strong> {customer.vatNumber}</p>
                    <p className='d-flex justify-content-between'><strong>Phone:</strong> {customer.phone}</p>
                    <p className='d-flex justify-content-between'><strong>Website:</strong> {customer.website}</p>
                    <p className='d-flex justify-content-between'><strong>Groups:</strong> {customer.groups}</p>
                    <p className='d-flex justify-content-between'><strong>Currency:</strong> {customer.currency}</p>
                    <p className='d-flex justify-content-between'><strong>Address:</strong> {customer.address}</p>
                    <p className='d-flex justify-content-between'><strong>City:</strong> {customer.city}</p>
                    <p className='d-flex justify-content-between'><strong>State:</strong> {customer.state}</p>
                    <p className='d-flex justify-content-between'><strong>Zipcode:</strong> {customer.zipCode}</p>
                    <p className='d-flex justify-content-between'><strong>Country:</strong> {customer.country}</p>
                </div>
            </div>
            {/* Recent Activity Section */}
            <div className="col-12 col-md-12 col-lg-4 mb-4">
                <div className="card">
                    <div className="card-header">
                        <h4 className="card-header-title">Recent Activity</h4>
                        <a className="small" href="#!">View all</a>
                    </div>
                    <div className="card-body">
                        <div className="list-group list-group-flush list-group-activity my-n3">
                            {/* Example static content */}
                            <div className="list-group-item">
                                <div className="row">
                                    <div className="col-auto">
                                        <div className="avatar avatar-sm">
                                            <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                <i className="fe fe-mail"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col ms-n2">
                                        <h5 className="mb-1">Launchday 1.4.0 update email sent</h5>
                                        <p className="small text-gray-700 mb-0">Sent to all 1,851 subscribers over a 24 hour period</p>
                                        <small className="text-body-secondary">2m ago</small>
                                    </div>
                                </div>
                            </div>
                            {/* Add more list-group items as needed */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    }
    const renderContentHeader = (activeTab) => {
        return <header className="header ">
                <div className="header-body">
                    <div className="row align-items-end">
                        <div className="col-auto">
                            <ul className="nav nav-tabs header-tabs">
                                <li className="nav-item">
                                    <button
                                        type='button'
                                        className={`nav-link text-center ${activeTab === 'Customer' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('Customer')}
                                    >
                                        Customer
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        type='button'
                                        className={`nav-link text-center ${activeTab === 'billing' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('billing')}
                                    >
                                        Billing Address
                                    </button>
                                </li>
                                <li className="nav-item">
                                    <button
                                        type='button'
                                        className={`nav-link text-center ${activeTab === 'shipping' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('shipping')}
                                    >
                                        Shipping Address
                                    </button>
                                </li>

                            </ul>
                        </div>
                        {activeTab === 'Customer' && (
                        <div>
                            <NavLink className='float-end' to={`/customers/${id}/edit`}>
                                <FaRegEdit size={20} />
                            </NavLink>
                        </div>
                        )}

                    </div>
                </div>
            </header>
    }

    const renderAddress = (tab, addresses, onSubmit) => {
        const tabState = addressState[tab];

        return tabState.isCardVisible && customer[`${tab}addresses`]?.length ? (
            <AddressCardComponent 
                addresses={addresses} 
                type={tab} 
                toggleView={toggleAddressView}
            />
        ) : (
            tabState.isFormVisible && (
                <AddressFormComponent 
                    customerId={customer.id} 
                    onSubmit={onSubmit} 
                    toggleView={toggleAddressView}
                    tab={tab}
                />
            )
        );
    }

    if (loadingCustomer) return <p>Loading customer...</p>;
    if (error) return <p>Error: {error}</p>;
    return (
        <>
            <ToastContainer />
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader
                                title='Customer Details'
                                button_label="Call Logs"
                                // button_label1={<MdEditSquare />}
                                button_label2="Assign"
                                // link_to1={`/customers/${id}/edit`}
                                buttonAttributes={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#exampleModal' }}
                                buttonAttributes2={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#assignModal' }}
                                className="btn btn-primary mx-1"
                                // className1="btn btn-secondary me-1"
                                className2="btn btn-info me-1 "

                            />
                            <div className="container-fluid">
                                <div className=" row">
                                    {renderContentHeader(activeTab)}
                                    <div className="tab-content">
                                        {activeTab === 'Customer' && (
                                            renderCustomer(customer)
                                        )}
                                        {activeTab === 'billing' && renderAddress('billing', customer.billingaddresses, onBillingSubmit)}
                                        {activeTab === 'shipping' && renderAddress('shipping', customer.shippingaddresses, onShippingSubmit)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Modals */}
                {/* Call Logs Modal */}
                {/* Assign Modal */}
                {/* Delete Confirmation Modal */}
            </div>
        </>
    );
}

export default ViewCustomer;
