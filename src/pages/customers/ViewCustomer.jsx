import React, { useState, useEffect } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import CustomersService from "../../services/CustomersService";
import BillingShippingService from "../../services/BillingShippingService";
import { useParams, NavLink} from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { FaRegEdit } from "react-icons/fa";
import AddressFormComponent from './components/AddressFormComponent';
import AddressCardComponent from './components/AddressCardComponent';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

const ViewCustomer = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('Customer');
    const [customer, setCustomer] = useState({billingaddresses: [], shippingaddresses: []});
    const [loadingCustomer, setLoadingCustomer] = useState(true);
    const [error, setError] = useState(null);
    const [tabState, setTabState] = useState({
        billing: { isListVisible: true, isFormVisible: false, editData: {}},
        shipping: {isListVisible:true, isFormVisible: false, editData: {}},
        contact: {isListVisible:true, isFormVisible: false, editData: {}}
    });

    const toggleView = (tab, view, editData = {}) => {
        setTabState((prevState) => ({
            ...prevState,
            [tab]: {
                isListVisible: view === 'card',
                isFormVisible: view === 'form',
                editData 
            }
        }))
    }

    const setTab = (type, data, isList, isForm) => {
        if(data?.length < 1){
            setTabState((prevState) => (
            {
                ...prevState, 
                [type]: {
                    ...prevState[type],
                    isListVisible: isList,
                    isFormVisible: isForm,
                    editData: prevState[type].editData
                }
            }
            ))
        }
    }

    useEffect(() => {
        const fetchCustomer = async () => {
            try {
                const response = await CustomersService.get(id);
                if (response.status) {
                    const customerData = response.data.data;
                    setCustomer(customerData);
                    setTab('billing', customerData.billingaddresses, false, true)
                    setTab('shipping', customerData.shippingaddresses, false, true)
                    setTab('contact', customerData.employees, false, true)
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

    const onDelete = async (addressId, addressType) => {
        if (!addressId) return;
        try {
            let updatedAddresses;
            if (addressType === 'billing') {
                await BillingShippingService.deleteBillingAddress(addressId);
                updatedAddresses = customer.billingaddresses.filter(address => address.id !== addressId);
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    billingaddresses: updatedAddresses
                }));
                setTab('billing', updatedAddresses, false, true)
               toast.success("Address deleted successfully!");
            } else if (addressType === 'shipping') {
                await BillingShippingService.deleteShippingAddress(addressId);
                updatedAddresses = customer.shippingaddresses.filter(address => address.id !== addressId);
                setCustomer(prevCustomer => ({
                        ...prevCustomer,
                        shippingaddresses: updatedAddresses
                    })
                );
                setTab('shipping', updatedAddresses, false, true)
                toast.success("Address deleted successfully!");
            }else{
                console.log("Address not found");
                toast.error("Address not found!");
            }
        } catch (err) {
            console.log("Error in delete address", err);
            toast.error(`Failed to delete address: ${err.message}`);
        } 
    };

    const onBillingSubmit = async (data) => {
        try {
            if(tabState.billing.editData.id){
                const updateBillingAddress = await BillingShippingService.updateBillingAddress({data});
                setCustomer(prevCustomer => ({
                        ...prevCustomer,
                        billingaddresses: prevCustomer.billingaddresses.map(address => address.id === data.id ? data : address)
                    })
                );
                toast.success(updateBillingAddress.data.message);
            }else{
                const createBillingAddress = await BillingShippingService.createBillingAddress({data});
                setCustomer(prevCustomer => ({
                        ...prevCustomer,
                        billingaddresses: [...prevCustomer.billingaddresses, createBillingAddress.data.data]
                    })
                );
                toast.success(createBillingAddress.data.message);
            }

        } catch (error) {
            const message = error.response?.data?.data?.message || 'Error saving billing address!';
            toast.error(message);
        }
    };

    const onShippingSubmit = async (data) => {
        try {
            if(tabState.billing.editData.id){
                const updateShippingAddress = await BillingShippingService.updateShippingAddress({data});
                setCustomer(prevCustomer => ({
                        ...prevCustomer,
                        billingaddresses: prevCustomer.billingaddresses.map(address => address.id === data.id ? data : address)
                    })
                );
                toast.success(updateShippingAddress.data.message);
            }else{
                const createShippingAddress = await BillingShippingService.createShippingAddress({data});
                setCustomer(prevCustomer => ({
                        ...prevCustomer,
                        billingaddresses: [...prevCustomer.billingaddresses, createShippingAddress.data.data]
                    })
                );
                toast.success(createShippingAddress.data.message);
            }
        } catch (error) {
            const message = error.response?.data?.data?.message || 'Error saving shipping address!';
            toast.error(message);
        }
    
    };

    const onContactSubmit = async (data) => {
        try {
           console.log(data);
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
                                <li className="nav-item">
                                    <button
                                        type='button'
                                        className={`nav-link text-center ${activeTab === 'contact' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('contact')}
                                    >
                                        Contacts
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
        const tabCurrentState = tabState[tab];
        return tabCurrentState.isListVisible && customer[`${tab}addresses`]?.length ? (
            <AddressCardComponent 
                company={customer.company}
                addresses={addresses} 
                type={tab} 
                toggleView={toggleView}
                onDelete={onDelete}
            />
        ) : (
            tabCurrentState.isFormVisible && (
                <AddressFormComponent 
                    company={customer.company}
                    customerId={customer.id} 
                    editData={tabCurrentState.editData}
                    onSubmit={onSubmit} 
                    toggleView={toggleView}
                    tab={tab}
                />
            )
        );
    }

    const renderContact = (tab, employees, onSubmit) => {
        console.log(employees)
        const tabCurrentState = tabState[tab];
        return tabCurrentState.isListVisible && customer[`employees`]?.length ? (
            
            <EmployeeList
                company={customer.company}
                customerId={customer.id} 
                employees={employees} 
                type={tab} 
                toggleView={toggleView}
                onDelete={onDelete}

            />
        ) : (
            tabCurrentState.isFormVisible && (
                <EmployeeForm
                    company={customer.company}
                    customerId={customer.id} 
                    editData={tabCurrentState.editData}
                    onSubmit={onSubmit} 
                    toggleView={toggleView}
                    tab={tab}

                />
            )
        )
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
                            <div className="container-fluid">
                                <div className=" row">
                                    {renderContentHeader(activeTab)}
                                    <div className="tab-content">
                                        {activeTab === 'Customer' && (renderCustomer(customer))}
                                        {activeTab === 'billing' && renderAddress('billing', customer.billingaddresses, onBillingSubmit)}
                                        {activeTab === 'shipping' && renderAddress('shipping', customer.shippingaddresses, onShippingSubmit)}
                                        {activeTab === 'contact' && (renderContact('contact', customer.employees, onContactSubmit))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ViewCustomer;
