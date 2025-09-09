import { useState, useEffect } from 'react';
import AppHeader from '../../components/AppHeader';
import CustomersService from "../../services/CustomersService";
import BillingShippingService from "../../services/BillingShippingService";
import { useParams, NavLink } from 'react-router-dom';
import { toast } from 'react-toastify';
import AddressFormComponent from './components/address/AddressFormComponent';
import AddressCardComponent from './components/address/AddressCardComponent';
import EmployeeForm from './components/employee/EmployeeForm';
import EmployeeList from './components/employee/EmployeeList';
import EmployeeService from '../../services/EmployeeService';
import Subscription from './components/premium-support/Subscription';
import SubscriptionTicketService from '../../services/SubscriptionTicketService';
import RecentActivity from '../../components/RecentActivity';
import ListOrder from './components/order/ListOrder';
import CustomerViewCard from './CustomerViewCard';
import PageHeader from '../../components/PageHeader';
import LogsTable from '../../components/LogsTable'
import CallLog from '../../modals/CallLog';
import { useForm } from 'react-hook-form';
import CallLogService from '../../services/CallLogService';
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import Ticket from './components/tickets/Ticket';
import { useNavigate, useLocation } from "react-router-dom";
import Visit from './components/visit/Visit';
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import { customerStatusOptions } from '../../utils/OptionUtils';
import CustomerLeads from './components/leads/CustomerLeads';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { FaRegEdit } from "react-icons/fa";
import { FiUser, FiActivity } from "react-icons/fi";
import { BsBox } from "react-icons/bs";
import { IoLocationOutline, IoEyeOutline, IoCallOutline } from "react-icons/io5";
import { MdOutlineLocalShipping, MdOutlineLeaderboard } from "react-icons/md";
import { LuUsers, LuTicket } from "react-icons/lu";
import { AiOutlineCustomerService } from "react-icons/ai";
import { IoMdArrowBack } from "react-icons/io";
import { GoOrganization } from "react-icons/go";
import { RxDotFilled } from "react-icons/rx";
import { CiGlobe } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";

const ViewCustomer = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('Customer');
    const [customer, setCustomer] = useState({ billingaddresses: [], shippingaddresses: [], employees: [], subscriptions: [], subscriptionTickets: [], products: [] });
    const [loading, setLoading] = useState(true);
    const [tabState, setTabState] = useState({
        billing: { isListVisible: true, isFormVisible: false, editData: {} },
        shipping: { isListVisible: true, isFormVisible: false, editData: {} },
        contact: { isListVisible: true, isFormVisible: false, editData: {} },
        subscription: { isListVisible: true, isFormVisible: false, editDazta: {} },
        subscriptionTicket: { isListVisible: true, isFormVisible: false, editDazta: {} },
        order: { isListVisible: true, isFormVisible: false, editDazta: {} },
        visit: { isListVisible: true, isFormVisible: false, editDazta: {} },
    });
    const [planId, setPlanId] = useState(null);
    const [subscriptionId, setSubscriptionId] = useState(null);
    const [user, setUser] = useState({});
    const [superAdmin, setSuperAdmin] = useState(false);
    const { showFullSidebar } = useSidebar();
    const handleUserData = (user) => {
        setUser(user);
        setSuperAdmin(user?.is_super_admin || false);
    }
    const [selectedStatus, setSelectedStatus] = useState('');
    const [showCallLogModal, setShowCallLogModal] = useState(false);
    const handleCloseCallLogModal = () => setShowCallLogModal(false);
    const handleShowCallLogModal = () => { setShowCallLogModal(true); }
    const today = new Date().toISOString().split('T')[0];
    const [allCallLogs, setAllCallLogs] = useState([]);
    const type = "customer";
    const navigate = useNavigate();
    const location = useLocation();

    const handleBack = () => {
        const filters = location.state?.filters || {};
        const page = location.state?.page || 1;
        const search = location.state?.search || '';
        const from = location.state?.from || '/customer'; // default if no state
        navigate(from, {
            state: {
                filters,
                page,
                search,
            },
        });
    };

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
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    const handleShowRecentActivity = () => {
        setShowRecentActivity(true);
        setActiveTab('Recent Activity');
    };
    const handleClosRecentActivity = () => {
        setShowRecentActivity(false);
        setActiveTab('Customer');
    };

    useEffect(() => {
        const fetchCustomer = async () => {
            try {
                setLoading(true);
                const response = await CustomersService.get(id);
                if (response.status === 200) {
                    const customerData = response.data.data;
                    setCustomer(customerData);
                    setTab('billing', customerData.billingaddresses, false, true)
                    setTab('shipping', customerData.shippingaddresses, false, true)
                    setTab('contact', customerData.employees, false, true)
                    setTab('subscription', customerData?.subscriptions, true, false)
                    setTab('subscriptionTicket', customerData.subscriptions.flatMap(sub => sub.subscriptionTickets), true, false)
                    setTab('order', customerData?.products, false, true)
                    setSubscriptionId(customerData?.subscriptions[0]?.id);
                    setPlanId(customerData?.subscriptions[0]?.plan?.id);
                } else {
                    toast.error(response?.data?.message);
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error while fetching customer data');
                console.error('Error fetching customer data', error);
            } finally {
                setLoading(false);
            }
        };

        const fetchCallLogs = async () => {
            try {
                const response = await CallLogService.getLogByType(type, id);
                if (response.status === 200 && response.data.success) {
                    setAllCallLogs(response.data.data || []);
                } else {
                    toast.error(response?.data?.message || "An error occurred while fetching call logs");
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error fetching call logs data');
                console.error('Error fetching call logs data', error);
            }
        };

        if (id) {
            fetchCustomer();
            fetchCallLogs();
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
                toast.success(updatedData?.data?.message || "Address deleted successfully!");
                setTab('billing', updatedData, false, true)
            } else if (type === 'shipping') {
                await BillingShippingService.deleteShippingAddress(id);
                updatedData = customer.shippingaddresses.filter(address => address.id !== id);
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    shippingaddresses: updatedData
                })
                );
                toast.success(updatedData?.data?.message || "Address deleted successfully!");
                setTab('shipping', updatedData, false, true)
            } else if (type === 'contact') {
                await EmployeeService.delete(id);
                updatedData = customer.employees.filter(employee => employee.id !== id);
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    employees: updatedData
                })
                );
                toast.success(updatedData?.data?.message || "Contact deleted successfully!");
                setTab('contact', updatedData, false, true)
            } else {
                toast.error(updatedData?.data?.message || "An error occurred deleting data");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while deleting data');
            console.error('Error in deleting data', error);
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
                toggleView('billing', 'card');
                toast.success(updateBillingAddress.data.message || "Billing address updated successfully");
            } else {
                const createBillingAddress = await BillingShippingService.createBillingAddress({ data });
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    billingaddresses: [...prevCustomer.billingaddresses, createBillingAddress.data.data]
                })
                );
                toggleView('billing', 'card');
                toast.success(createBillingAddress.data.message || "Billing address created successfully");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error saving billing address!');
            console.error('Error saving billing address!', error);
            toggleView('billing', 'card');
        }
    };

    const onShippingSubmit = async (data) => {
        try {
            if (tabState.shipping.editData.id) {
                const updateShippingAddress = await BillingShippingService.updateShippingAddress({ data });
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    shippingaddresses: prevCustomer.shippingaddresses.map(address => address.id === data.id ? data : address)
                })
                );
                toggleView('shipping', 'card');
                toast.success(updateShippingAddress.data.message || "Shipping address updated successfully");
            } else {
                const createShippingAddress = await BillingShippingService.createShippingAddress({ data });
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    shippingaddresses: [...prevCustomer.shippingaddresses, createShippingAddress.data.data]
                })
                );
                toggleView('shipping', 'card');
                toast.success(createShippingAddress.data.message || "Shipping address created successfully");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error saving shipping address!');
            console.error('Error saving shipping address!', error);
            toggleView('shipping', 'card');
        }
    };

    const onContactSubmit = async (data) => {
        try {
            if (tabState.contact.editData.id) {
                const updateContact = await EmployeeService.update(tabState.contact.editData.id, { data });
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    employees: prevCustomer.employees.map(employee => employee.id === data.id ? updateContact.data.data : employee)
                })
                );
                toast.success(updateContact.data.message || "Contact updated successfully");
                toggleView('contact', 'card');
            } else {
                const createContact = await EmployeeService.create({ data });
                console.log("createContact", createContact)
                setCustomer(prevCustomer => ({
                    ...prevCustomer,
                    employees: [...prevCustomer.employees, createContact.data.data]
                })
                );
                toast.success(createContact.data.message || "Contact created successfully");
                toggleView('contact', 'card');
            }
        } catch (error) {
            handleApiError(error);
            console.error('Error in creating contact:', error);
        }
    };

    const onTicketSubmit = async (data) => {
        try {
            const response = await SubscriptionTicketService.create({ data });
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
                    toast.error(fieldError.field, {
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

    const onCallLogSubmit = async (data) => {

        try {
            const requestBody = {
                data: {
                    type: type || 'customer',
                    type_id: parseInt(id) || 0,
                    status: data.status || null,
                    feedback_type: data.feedback_type || null,
                    response: data.response || null,
                    remarks: data.remarks || null,
                    rescheduled_at: data.rescheduled_at || null,
                }
            };

            const response = await CallLogService.createLog(requestBody);

            if (response.status === 201) {
                setAllCallLogs(prevLogs => [...prevLogs, response.data.data]);
                handleCloseCallLogModal();
                toast.success(response?.data?.message || 'Call log saved successfully!');
            } else {
                toast.error(response?.data?.message || 'Failed to save call log');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'An error occured while saving the call log data');
            console.error('Error occured saving call log data', error);
        }
    };

    const contactFields = [
        { label: 'Phone', key: 'phone', mask: maskPhone },
        { label: 'Official Email', key: 'official_email', mask: maskEmail },
        { label: 'Website', key: 'website' },
        { label: 'Address', key: 'address' },
        { label: 'City', key: 'city' },
        { label: 'State', key: 'state' },
        { label: 'Zipcode', key: 'zipcode' },
        { label: 'Country', key: 'country' },
        { label: 'Anniversary', key: 'anniversary' },
    ];

    const companyFields = [
        { label: 'Company Name', key: 'company' },
        { label: 'Company Type', key: 'company_type' },
        { label: 'GST Number', key: 'gst_no' },
        { label: 'CIN Number', key: 'cin_number' },
        { label: 'Industry Type', key: 'industry_type' },
        { label: 'Specify Other', key: 'specify_other' },
        { label: 'Currency', key: 'currency' },
        { label: 'Customer Category', key: 'customCategory', render: (customCategory) => customCategory?.name || 'N/A' },
        { label: 'Employee Count', key: 'employee_count' },
        {
            label: 'Status',
            key: 'status',
            render: (status) => {
                const statusOption = customerStatusOptions.find(option => option.value === status);
                const badgeClass = statusOption ? statusOption.badgeClass : 'badge bg-secondary';
                const statusText = statusOption ? statusOption.label : 'Unknown';

                return <span className={`badge ${badgeClass}`}>{statusText}</span>;
            }
        },
        {
            label: 'Tags', key: 'entityTags',
            render: (entityTags) => {
                const tagNames = entityTags
                    ?.map((item) => item.tags?.name)
                    .filter(Boolean);

                return tagNames && tagNames.length > 0
                    ? tagNames.join(', ')
                    : 'N/A';  // Placeholder when no tags
            }
        }
    ]

    const renderCustomer = (customer) => {
        return <div className='mt-3'>
            <CustomerViewCard data={customer}
                companyFields={companyFields}
                contactFields={contactFields}
            />
        </div>
    }
    const renderContentHeader = (activeTab) => {
        return <>
            <div className="header-body bg-white mt-5 ps-4">
                <div className="row align-items-end">
                    <div className="col-auto">
                        <ul className="nav nav-tabs header-tabs">
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'Customer' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('Customer')}
                                >
                                    <FiUser size={18} /><span>Customer</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'order' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('order')}
                                >
                                    <BsBox size={18} /><span>Order</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'billing' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('billing')}
                                >
                                    <IoLocationOutline size={18} /><span>Billing Address</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'shipping' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('shipping')}
                                >
                                    <MdOutlineLocalShipping size={18} /><span>Shipping Address</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'contact' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('contact')}
                                >
                                    <LuUsers size={18} /><span>Contacts</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'subscription' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('subscription')}
                                >
                                    <AiOutlineCustomerService size={18} /><span>Premium Support</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'subscriptionTicket' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('subscriptionTicket')}
                                >
                                    <LuTicket size={18} /><span>Ticket</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'visit' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('visit')}
                                >
                                    <IoEyeOutline size={18} /><span>Visit</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    type='button'
                                    className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 ${activeTab === 'leads' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('leads')}
                                >
                                    <MdOutlineLeaderboard size={18} /><span>Leads</span>
                                </button>
                            </li>
                            <li className="nav-item">
                                {activeTab === 'Customer' && (
                                    <NavLink
                                        className="nav-link d-flex align-items-center justify-content-end gap-2 py-2 ps-4"
                                        to={`/customer/${id}/edit`}
                                    >
                                        <FaRegEdit size={18} />
                                    </NavLink>
                                )}
                            </li>

                        </ul>
                    </div>
                </div>
            </div>
        </>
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
    const renderSubscription = (tab, subscriptions) => {
        const tabCurrentState = tabState[tab];
        if (tabCurrentState?.isListVisible && customer?.subscriptions) {
            return (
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
            );
        }
        return null;
    };

    const renderSubscriptionTicket = (tab, subscriptionTickets) => {
        const tabCurrentState = tabState[tab];
        if (tabCurrentState.isListVisible && customer?.subscriptions) {
            return (
                <Ticket
                    company={customer.company}
                    planId={planId}
                    customerId={customer.id}
                    tickets={subscriptionTickets}
                    subscriptionId={subscriptionId}
                    superAdmin={superAdmin}
                    customerProducts={customer?.products}
                    subscriptions={customer?.subscriptions}
                />
            );
        }
        return null;
    };

    const renderListOrder = (tab, products, onSubmit) => {
        const tabCurrentState = tabState[tab];
        return tabCurrentState.isListVisible && customer[`products`]?.length ? (
            <ListOrder
                company={customer.company}
                customerId={customer.id}
                planId={planId}
                products={products}
                type={tab}
                toggleView={toggleView}
                onDelete={onDelete}
                setCustomer={setCustomer}
            />
        ) : (
            tabCurrentState.isFormVisible && (
                <ListOrder
                    company={customer.company}
                    customerId={customer.id}
                    planId={planId}
                    products={products}
                    editData={tabCurrentState.editData}
                    onSubmit={onSubmit}
                    toggleView={toggleView}
                    tab={tab}
                    setCustomer={setCustomer}
                />
            )
        )
    }
    const renderVisit = (tab, visits) => {
        const tabCurrentState = tabState[tab];
        if (tabCurrentState.isListVisible && customer?.fieldVisits) {
            return (
                <Visit
                    company={customer.company}
                    customerId={customer.id}
                    visits={visits}
                    type={tab}
                    superAdmin={superAdmin}
                />
            );
        }
        return null;
    };

    const renderLeads = (tab, leads) => {
        return (
            <CustomerLeads
                company={customer.company}
                customerId={customer.id}
                type={tab}
                superAdmin={superAdmin}
            />
        );
    };

    const handleCallLog = (e) => {
        const value = e.target.value;
        setSelectedStatus(value);
    };

    const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10 col-xl-12">
                        <div className="custom-body-color">
                            <PageHeader
                                title={
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-flex align-items-center ms-3">
                                            <GoOrganization size={50} className="text-primary custom-gradient p-3 rounded" />
                                        </div>
                                        <div>
                                            <h2 className="ms-3 mb-2">{customer.company}</h2>

                                            <div className="ms-3 d-flex align-items-center">
                                                {/* Status Badge */}
                                                <div
                                                    className={`fs-5 border pe-3 rounded-5 d-flex align-items-center
                                                    ${customer.status === "active" ? "border-success text-success custom-bg-active" : ""}
                                                    ${customer.status === "inactive" ? "border-danger text-danger custom-bg-inactive" : ""}
                                                    ${customer.status === "blacklisted" ? "border-dark text-dark custom-bg-blacklisted" : ""}
                                                  `}
                                                >
                                                    <RxDotFilled
                                                        size={20}
                                                        className={
                                                            customer.status === "active"
                                                                ? "text-success"
                                                                : customer.status === "inactive"
                                                                    ? "text-danger"
                                                                    : customer.status === "blacklisted"
                                                                        ? "text-dark"
                                                                        : ""
                                                        }
                                                    />
                                                    {customer?.status?.charAt(0).toUpperCase() + customer?.status?.slice(1)}
                                                </div>

                                                {/* Employee Count */}
                                                <p className="ms-3 mb-0 text-secondary fs-5 fw-light d-flex align-items-center">
                                                    <RxDotFilled className="me-1 mb-1" />
                                                    {customer.employee_count} employees
                                                </p>

                                                {/* Social Icons */}
                                                {customer.website && (
                                                    <a
                                                        href={customer.website}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-secondary ms-3"
                                                        aria-label="Visit company website"
                                                        title="Company Website"
                                                    >
                                                        <CiGlobe />
                                                    </a>
                                                )}

                                                {customer.linkedin_url && (
                                                    <a
                                                        href={customer.linkedin_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-secondary ms-2"
                                                        aria-label="Visit company LinkedIn profile"
                                                        title="LinkedIn Profile"
                                                    >
                                                        <CiLinkedin />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                }
                                user={user}
                                module="customer"
                                buttons={[
                                    {
                                        label: (
                                            <span className="d-flex align-items-center gap-2">
                                                <IoCallOutline size={15} />
                                                Log a Call
                                            </span>
                                        ),
                                        className: "btn btn-sm btn-primary me-2",
                                        attributes: { onClick: handleShowCallLogModal }
                                    },
                                    hasAccess && {
                                        label: (
                                            <span className="d-flex align-items-center gap-2">
                                                <FiActivity size={15} />
                                                Recent Activity
                                            </span>
                                        ),
                                        className: "btn btn-sm ms-2 bg-recent-activity border border-dark me-2",
                                        attributes: { onClick: handleShowRecentActivity }
                                    },
                                    {
                                        label: (
                                            <span className="d-flex align-items-center gap-2">
                                                <IoMdArrowBack size={15} />
                                                Back
                                            </span>
                                        ),
                                        className: "btn btn-sm ms-2 bg-recent-activity border border-dark me-2",
                                        attributes: { onClick: handleBack }
                                        // to: "/customers" // if you want it as a link instead of onClick
                                    }
                                ].filter(Boolean)} // removes false if hasAccess = false
                            />

                            <div className=" row" style={{ marginTop: "-33px" }}>
                                {renderContentHeader(activeTab)}
                                <div className="tab-content">
                                    {activeTab === 'Customer' && (renderCustomer(customer))}
                                    {activeTab === 'billing' && renderAddress('billing', customer.billingaddresses, onBillingSubmit)}
                                    {activeTab === 'shipping' && renderAddress('shipping', customer.shippingaddresses, onShippingSubmit)}
                                    {activeTab === 'contact' && (renderContact('contact', customer.employees, onContactSubmit))}
                                    {activeTab === 'subscription' && (renderSubscription('subscription', customer.subscriptions))}
                                    {activeTab === 'subscriptionTicket' && (renderSubscriptionTicket('subscriptionTicket', customer.subscriptions?.flatMap(sub => sub.subscriptionTickets), onTicketSubmit))}
                                    {activeTab === 'order' && (renderListOrder('order', customer.products))}
                                    {activeTab === 'visit' && (renderVisit('visit', customer?.fieldVisits))}
                                    {activeTab === 'leads' && (renderLeads('leads', []))}
                                    {activeTab === 'Recent Activity' && (
                                        <RecentActivity
                                            type={'customer'}
                                            show={showRecentActivity}
                                            onHide={handleClosRecentActivity}
                                        />
                                    )}
                                </div>
                            </div>

                            {activeTab === 'Customer' &&
                                <LogsTable allCallLogs={allCallLogs}
                                    dynamicClassName={"mx-4"} />
                            }
                        </div>
                    </div>
                </div>
            </div>
            {showCallLogModal &&
                <CallLog
                    show={showCallLogModal}
                    handleClose={handleCloseCallLogModal}
                    handleSubmit={handleSubmit}
                    onSubmit={onCallLogSubmit}
                    register={register}
                    errors={errors}
                    selectedStatus={selectedStatus}
                    handleCallLog={handleCallLog}
                    reset={reset}
                    today={today}
                />
            }
        </>
    );
}

export default ViewCustomer;
