import React, { useState, useEffect } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import CustomersService from "../../services/CustomersService";
import BillingShippingService from "../../services/BillingShippingService";
import { useParams, NavLink } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { FaRegEdit } from "react-icons/fa";
import AddressFormComponent from './components/AddressFormComponent';
import AddressCardComponent from './components/AddressCardComponent';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import EmployeeService from '../../services/EmployeeService';
import Subscription from './components/Subscription';
import TicketService from '../../services/TicketService';
import { useAuth } from '../../contexts/AuthContext';
import { ListTicket } from './components/ListTicket';
import ListProduct from './components/ListProduct';
import RecentActivity from '../../components/RecentActivity';

const ViewCustomer = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('Customer');
    const [customer, setCustomer] = useState({ billingaddresses: [], shippingaddresses: [], employees: [], subscriptions: [], planTickets: [], products: [] });
    const [loadingCustomer, setLoadingCustomer] = useState(true);
    const [error, setError] = useState(null);
    const [tabState, setTabState] = useState({
        billing: { isListVisible: true, isFormVisible: false, editData: {} },
        shipping: { isListVisible: true, isFormVisible: false, editData: {} },
        contact: { isListVisible: true, isFormVisible: false, editData: {} },
        subscription: { isListVisible: true, isFormVisible: false, editDazta: {} },
        planTicket: { isListVisible: true, isFormVisible: false, editDazta: {} },
        product: { isListVisible: true, isFormVisible: false, editDazta: {} }
    });
    const { user } = useAuth();
    const [planId, setPlanId] = useState(null);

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
        if (data?.length < 1) {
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
                    setTab('subscription', customerData?.subscriptions, false, true)
                    setTab('planTicket', customerData?.planTickets, false, true)
                    setTab('product', customerData?.products, false, true)

                    customerData?.subscriptions?.forEach((subscription) => {
                        if (subscription.plan) {
                            setPlanId(subscription.plan.id);
                        }
                    });
                } else {
                    setError(response?.data?.message);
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

    const onDelete = async (id, type) => {
        if (!id) return;
        try {
            let updatedData;
            if (type === 'billing') {
                await BillingShippingService.deleteBillingAddress(id);
                updatedData = customer.billingaddresses.filter(address => address.id !== id);
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    billingaddresses: updatedData
                }));
                setTab('billing', updatedData, false, true)
                toast.success("Address deleted successfully!");
            } else if (type === 'shipping') {
                await BillingShippingService.deleteShippingAddress(id);
                updatedData = customer.shippingaddresses.filter(address => address.id !== id);
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    shippingaddresses: updatedData
                })
                );
                setTab('shipping', updatedData, false, true)
                toast.success("Address deleted successfully!");
            } else if (type === 'contact') {
                await EmployeeService.delete(id);
                updatedData = customer.employees.filter(employee => employee.id !== id);
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    employees: updatedData
                })
                );
                setTab('contact', updatedData, false, true)
                toast.success("Contact deleted successfully!");
            } else {
                console.log("Some error");
                toast.error("Some error!");
            }
        } catch (err) {
            console.log("Error in deleting", err);
            toast.error(`Failed to deleting: ${err.message}`);
        }
    };

    const onBillingSubmit = async (data) => {
        try {
            if (tabState.billing.editData.id) {
                const updateBillingAddress = await BillingShippingService.updateBillingAddress({ data });
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    billingaddresses: prevCustomer.billingaddresses.map(address => address.id === data.id ? data : address)
                })
                );
                toast.success(updateBillingAddress.data.message);
            } else {
                const createBillingAddress = await BillingShippingService.createBillingAddress({ data });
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
            if (tabState.billing.editData.id) {
                const updateShippingAddress = await BillingShippingService.updateShippingAddress({ data });
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    billingaddresses: prevCustomer.billingaddresses.map(address => address.id === data.id ? data : address)
                })
                );
                toast.success(updateShippingAddress.data.message);
            } else {
                const createShippingAddress = await BillingShippingService.createShippingAddress({ data });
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
            if (tabState.contact.editData.id) {
                console.log("update")
                const updateContact = await EmployeeService.update(tabState.contact.editData.id, { data });
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    employees: prevCustomer.employees.map(employee => employee.id === data.id ? updateContact.data.data : employee)
                })
                );
                toast.success(updateContact.data.message);
                toggleView('contact', 'card');

            } else {
                console.log("create")
                const createContact = await EmployeeService.create({ data });
                console.log("createContact", createContact)
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    employees: [...prevCustomer.employees, createContact.data.data]
                })
                );
                toast.success(createContact.data.message);
                toggleView('contact', 'card');

            }
        } catch (error) {
            if (error.errors) {
                error.errors.forEach((fieldError) => {
                    console.log(fieldError.message.isNotEmpty)
                    setError(fieldError.field, {
                        type: 'manual',
                        message: fieldError.message.isNotEmpty
                    })
                });
            } else {
                console.log("Error in contact data", error);
                const message = error.response?.data?.data?.message || 'Error saving contact!';
                toast.error(message);
            }
        }
    };

    const onTicketSubmit = async (data) => {
        try {
            const response = await TicketService.create({ data });
            setCustomer(prevCustomer => ({
                ...prevCustomer,
                tickets: [...prevCustomer.tickets, response.data.data]
            })
            );
            toast.success(response.data.message);
            toggleView('ticket', 'card');
        } catch (error) {
            if (error.errors) {
                error.errors.forEach((fieldError) => {
                    console.log(fieldError.message.isNotEmpty)
                    setError(fieldError.field, {
                        type: 'manual',
                        message: fieldError.message.isNotEmpty
                    })
                });
            } else {
                console.log("Error in ticket data", error);
                const message = error.response?.data?.data?.message || 'Error saving ticket!';
                toast.error(message);
            }
        }
    }
    const onProductSubmit = async (data) => {
        // try {
        //     const response = await ProductService.create({ data });
        //     setCustomer(prevCustomer => ({
        //         ...prevCustomer,
        //         products: [...prevCustomer.products, response.data.data]
        //     })
        //     );
        //     toast.success(response.data.message);
        //     toggleView('product', 'card');
        // } catch (error) {
        //     if (error.errors) {
        //         error.errors.forEach((fieldError) => {
        //             console.log(fieldError.message.isNotEmpty)
        //             setError(fieldError.field, {
        //                 type: 'manual',
        //                 message: fieldError.message.isNotEmpty
        //             })
        //         });
        //     } else {
        //         console.log("Error in product data", error);
        //         const message = error.response?.data?.data?.message || 'Error saving product!';
        //         toast.error(message);
        //     }
        // }
    }

    const renderCustomer = (customer) => {
        return <div>
            <div className="row">
                <div className="col-12 col-md-12 col-lg-8 mb-4">
                    <div className="card p-4">
                        <p className='d-flex justify-content-between'><strong>Company Name:</strong> {customer.company}</p>
                        <p className='d-flex justify-content-between'><strong>GST Number:</strong> {customer.gst_no}</p>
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
                    <RecentActivity type={'customers'}/>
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
                                    className={`nav-link text-center ${activeTab === 'product' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('product')}
                                >
                                    Product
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
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link text-center ${activeTab === 'subscription' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('subscription')}
                                >
                                    Premium Support
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link text-center ${activeTab === 'planTicket' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('planTicket')}
                                >
                                    Ticket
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
    const renderSubscription = (tab, subscriptions, onSubmit) => {
        const tabCurrentState = tabState[tab];
        return tabCurrentState.isListVisible && customer[`subscriptions`]?.length ? (
            <Subscription
                company={customer.company}
                customerId={customer.id}
                subscriptions={subscriptions}
                type={tab}
                planId={planId}
                toggleView={toggleView}
                onDelete={onDelete}
                setCustomer={setCustomer}
                setPlanId={setPlanId}
            />
        ) : (
            tabCurrentState.isFormVisible && (
                <Subscription
                    company={customer.company}
                    customerId={customer.id}
                    editData={tabCurrentState.editData}
                    onSubmit={onSubmit}
                    planId={planId}
                    toggleView={toggleView}
                    tab={tab}
                    setCustomer={setCustomer}
                    setPlanId={setPlanId}
                />
            )
        )
    }
    const renderPlanTicket = (tab, planTickets, onSubmit) => {
        const tabCurrentState = tabState[tab];
        return tabCurrentState.isListVisible && customer[`planTickets`]?.length ? (
            <ListTicket
                company={customer.company}
                planId={planId}
                customerId={customer.id}
                tickets={planTickets}
                type={tab}
                toggleView={toggleView}
                onDelete={onDelete}
                setCustomer={setCustomer}
            />
        ) : (
            tabCurrentState.isFormVisible && (
                <ListTicket
                    company={customer.company}
                    customerId={customer.id}
                    planId={planId}
                    editData={tabCurrentState.editData}
                    onSubmit={onSubmit}
                    toggleView={toggleView}
                    tab={tab}
                    setCustomer={setCustomer}
                />
            )
        )
    }
    const renderListProduct = (tab, products, onSubmit) => {
        const tabCurrentState = tabState[tab];
        return tabCurrentState.isListVisible && customer[`products`]?.length ? (
            <ListProduct
                company={customer.company}
                planId={planId}
                customerId={customer.id}
                products={products}
                type={tab}
                toggleView={toggleView}
                onDelete={onDelete}
            />
        ) : (
            tabCurrentState.isFormVisible && (
                <ListProduct
                    company={customer.company}
                    customerId={customer.id}
                    planId={planId}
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
                <h1>User is {user?.id}</h1>
                {/* <div className="container-fluid"> */}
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
                                        {activeTab === 'subscription' && (renderSubscription('subscription', customer.subscriptions))}
                                        {activeTab === 'planTicket' && (renderPlanTicket('planTicket', customer.planTickets, onTicketSubmit))}
                                        {activeTab === 'product' && (renderListProduct('product', customer.products, onProductSubmit))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                {/* </div> */}
            </div>
        </>
    );
}

export default ViewCustomer;
