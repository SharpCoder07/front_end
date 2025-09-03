import { useState, useCallback, useEffect } from 'react'
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ListSupportTicket from './ListSupportTicket';
import ListSubscriptionPlanTicket from './ListSubscriptionPlanTicket';
import Assign from '../../modals/Assign';
import { useForm } from 'react-hook-form';
import UsersService from '../../services/UsersService';
import EditTicketModal from '../customers/components/modals/EditTicketModal';
import { toast } from 'react-toastify';
import SubscriptionTicketService from '../../services/SubscriptionTicketService';
import ProductTicketService from '../../services/ProductTicketService';
import { statusClasses, priorityClasses, priorityOptions, statusOptions } from '../../utils/OptionUtils';
import Filters from '../../components/Filters';
import Pagination from '../../components/Pagination';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils'
import CreateProductTicket from '../customers/components/modals/CreateProductTicket';
import CreateSubscriptionTicketModal from '../customers/components/modals/CreateSubscriptionTicketModal';
import CustomersService from '../../services/CustomersService';
import ListAnonymousTicket from './ListAnonymousTicket';
import AnonymousTicketService from '../../services/AnonymousTicketService';
import CreateUpdateAnonymousTicket from './model/CreateUpdateAnonymousTicket';
import ConfirmModal from '../../modals/ConfirmModal';
import Kanban from '../../components/kanban';
import { PiSquaresFour } from "react-icons/pi";
import { MdFormatListBulleted, MdOutlineKeyboardDoubleArrowRight, MdClose } from "react-icons/md";
import { Link } from 'react-router-dom';
import Loader from '../../components/Loader';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';

const Tickets = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const pageLimit = PageLimit;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const [appliedFilters, setAppliedFilters] = useState({});
    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
    const { formState: { errors, isSubmitting }, control, handleSubmit, reset, register, setValue, clearErrors } = useForm();
    const [activeTab, setActiveTab] = useState('support');
    const [showStatusPriorityModal, setShowStatusPriorityModal] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [usersList, setUsersList] = useState([]);
    const [ticketId, setTicketId] = useState(null);
    const [columnType, setColumnType] = useState(null);
    const [type, setType] = useState(null);
    const [rows, setRows] = useState([]);
    const [showCreateProductTicket, setShowCreateProductTicket] = useState(false);
    const [showSubscriptionTicket, setShowSubscriptionTicket] = useState(false);
    const [customerOptions, setCustomerOptions] = useState([]);
    const [customerId, setCustomerId] = useState(null);
    const [productOptions, setProductOptions] = useState([]);
    const [plan, setPlan] = useState({});
    const [subscriptionId, setSubscriptionId] = useState(null);
    const [showCreateAnonymousTicket, setShowCreateAnonymousTicket] = useState(false);
    const [user, setUser] = useState({});
    const [showConfrimModal, setShowConfirmModal] = useState(false);
    const [tickedId, setTickedId] = useState(null);
    const [superAdmin, setSuperAdmin] = useState(false);
    const [unassignCountSupport, setUnassignCountSupport] = useState(0);
    const [unassignCountSubscription, setUnassignCountSubscription] = useState(0);
    const [unassignCountAnonymous, setUnassignCountAnonymous] = useState(0);
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'kanban'
    const [kanbanData, setKanbanData] = useState({});
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const { showFullSidebar } = useSidebar();
    const statusColumn = [
        'open', 'closed', 'reopened', 'disputed', 'observation',
        'archived'
    ];

    const handleUserData = (user) => {
        setUser(user);
        setSuperAdmin(user?.is_super_admin || false);
    }
    const fetchTickets = useCallback(async () => {
        let service = null;
        if (activeTab === 'support') {
            service = ProductTicketService;
        } else if (activeTab === 'subscription') {
            service = SubscriptionTicketService;
        } else if (activeTab === 'anonymous') {
            service = AnonymousTicketService;
        }
        try {
            setLoading(true);
            let params = {
                limit: itemsPerPage,
                search: debouncedSearchTerm,
                offset: offset,
                filters: appliedFilters,
            }

            // If date range selected, merge it into filters
            if (dateRange.startDate && dateRange.endDate) {
                params.filters["filters[start_date]"] = dateRange.startDate;
                params.filters["filters[end_date]"] = dateRange.endDate;
            } else {
                delete params.filters["filters[start_date]"];
                delete params.filters["filters[end_date]"];
            }

            // For Kanban view
            if (viewMode === 'kanban') {
                params.groupBy = 'status';
            }
            const response = await service.getAll(params);
            if (response.status === 200) {
                setRows(response?.data?.data?.tickets);
                setTotalPages(response?.data?.data?.totalPages);
                setCurrentPage(response?.data?.data?.currentPage);
                if (activeTab === 'support') {
                    setUnassignCountSupport(response?.data?.data?.unAssignedCount || 0);
                } else if (activeTab === 'subscription') {
                    setUnassignCountSubscription(response?.data?.data?.unAssignedCount || 0);
                } else if (activeTab === 'anonymous') {
                    setUnassignCountAnonymous(response?.data?.data?.unAssignedCount || 0);
                }
                setKanbanData(response?.data?.data?.tickets || {});
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error in creating customer');
            console.error('Error in creating customer', error);
        }
        finally {
            setLoading(false);
        }

    }, [activeTab, itemsPerPage, debouncedSearchTerm, offset, appliedFilters, viewMode, setCurrentPage, dateRange.startDate, dateRange.endDate]);

    useEffect(() => {
        fetchTickets();
    }, [appliedFilters, fetchTickets, dateRange, setCurrentPage]);

    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
    };

    const handleStatusChange = useCallback(
        async (tickets, fromStatus, toStatus) => {
            let updateMethod;
            let updateArgs;

            switch (activeTab) {
                case 'support':
                    updateMethod = ProductTicketService.changeStatusOrPriority;
                    updateArgs = [tickets.id, { data: { status: toStatus } }, 'status'];
                    break;
                case 'subscription':
                    updateMethod = SubscriptionTicketService.changeStatusOrPriority;
                    updateArgs = [tickets.id, { data: { status: toStatus } }, 'status'];
                    break;
                case 'anonymous':
                    updateMethod = AnonymousTicketService.changeStatusOrPriority;
                    updateArgs = [tickets.id, { data: { status: toStatus } }, 'status'];
                    break;
                default:
                    toast.error('Invalid tab selected');
                    return;
            }
            try {
                setLoading(true);
                const response = await updateMethod(...updateArgs);
                if (response?.status === 200) {
                    const updatedLead = { ...tickets, status: toStatus };
                    setKanbanData(prev => {
                        const updated = { ...prev };
                        updated[fromStatus] = (updated[fromStatus] || []).filter(item => item.id !== tickets.id);
                        updated[toStatus] = [updatedLead, ...(updated[toStatus] || [])];
                        return updated;
                    });
                    toast.success(response?.data?.message || 'Ticket status updated successfully');
                } else {
                    toast.error(response?.data?.message || 'Failed to update ticket status');
                }
            } catch (error) {
                toast.error(
                    error?.response?.data?.message || error?.message || 'Error updating ticket status'
                );
                console.error('Error updating ticket status', error);
            } finally {
                setLoading(false);
            }
        },
        [activeTab]
    );


    const renderCard = (ticket) => {
        if (activeTab === 'support') {
            return (
                <div className="card-body pt-3 pb-2 px-3">
                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5">Title :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.title || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Ticket No :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.ticket_no || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Priority :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.priority || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Assigned To :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket?.assignedTo?.name || 'N/A'}</h5>
                    </div>

                    <div className="text-end py-2">
                        <Link to={`/tickets/${ticket.id}/basic`} className="btn btn-sm btn-outline-primary rounded-pill border-0 fs-6">
                            View More <MdOutlineKeyboardDoubleArrowRight />
                        </Link>
                    </div>
                </div>
            );
        } else if (activeTab === 'subscription') {
            return (
                <div className="card-body pt-3 pb-2 px-3">
                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5">Title :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.title || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Ticket No :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.ticket_no || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Priority :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.priority || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Assigned To :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket?.assignedTo?.name || 'N/A'}</h5>
                    </div>

                    <div className="text-end py-2">
                        <Link to={`/tickets/${ticket.id}/premium`} className="btn btn-sm btn-outline-primary rounded-pill border-0 fs-6">
                            View More <MdOutlineKeyboardDoubleArrowRight />
                        </Link>
                    </div>
                </div>
            );
        } else if (activeTab === 'anonymous') {
            return (
                <div className="card-body pt-3 pb-2 px-3">
                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5">Title :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.title || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Ticket No :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.ticket_no || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Priority :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket.priority || 'N/A'}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h4 className="mb-1 fs-5 ">Assigned To :</h4>
                        <h5 className="mb-1 text-secondary fw-normal">{ticket?.assignedTo?.name || 'N/A'}</h5>
                    </div>

                    <div className="text-end py-2">
                        <Link to={`/tickets/${ticket.id}/anonymous`} className="btn btn-sm btn-outline-primary rounded-pill border-0 fs-6">
                            View More <MdOutlineKeyboardDoubleArrowRight />
                        </Link>
                    </div>
                </div>
            );
        }
        return null; // Fallback if no active tab matches
    };

    const handleClose = () => {
        setShowStatusPriorityModal(false);
        setShowCreateProductTicket(false);
        setShowAssignModal(false);
        setShowSubscriptionTicket(false);
        setShowCreateAnonymousTicket(false);
        setSelectedTickets([]);
        clearErrors();
    };
    const handleAssign = async (id, type) => {
        if (id && !Array.isArray(id)) {
            setSelectedTickets([id]);
        }
        setTicketId(id);
        setType(type);
        try {
            const response = await UsersService.list();
            if (response.status === 200) {
                const data = response?.data?.data || [];
                const formattedUsers = data.map(user => ({
                    value: user.id,
                    label: user.name + '-' + user.email,
                }));
                setUsersList(formattedUsers);
                setShowAssignModal(true);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching users');
            console.error('Error fetching users', error);
        }
    };

    const onAssignSubmit = async (data) => {
        try {
            const assignedTo = data.assignee[0]?.value;
            const assignments = selectedTickets.map(ticketId => ({
                ticketId,
                assigned_to: assignedTo,
            }));

            let service = null;
            if (activeTab === 'support') {
                service = ProductTicketService;
            } else if (activeTab === 'subscription') {
                service = SubscriptionTicketService;
            } else if (activeTab === 'anonymous') {
                service = AnonymousTicketService;
            }
            let successCount = 0;
            for (const assignment of assignments) {
                const response = await service.assign(assignment.ticketId, { data: { assigned_to: assignment.assigned_to } });
                if (response.status === 200) {
                    const responseData = response?.data?.data;
                    setRows(prevRows => prevRows.map(row => row.id === assignment.ticketId ? { ...row, assigned_to: responseData.assigned_to, assignedTo: { name: responseData.assignedTo?.name } } : row));
                    successCount++;
                }
            }
            if (successCount > 0) {
                toast.success(`${successCount} ticket(s) assigned successfully.`);
            } else {
                toast.error("No tickets were assigned.");
            }
            handleClose();
            reset();
            fetchTickets();
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while assigning ticket');
            console.error('Error assigning ticket', error);
        }
    };

    const handleStatusPriority = (id, type) => {
        setTicketId(id);
        setColumnType(type);
        setShowStatusPriorityModal(true);
    }
    const onStatusPrioritySubmit = async (data) => {
        try {
            let service = null;
            if (type === 'support') {
                service = ProductTicketService;
            } else if (activeTab === 'subscription') {
                service = SubscriptionTicketService;
            } else if (activeTab === 'anonymous') {
                service = AnonymousTicketService;
            }
            const response = await service.changeStatusOrPriority(ticketId, { data }, columnType);
            if (response.status === 200) {
                toast.success(response.data.message);
                const responseData = response?.data?.data;
                setRows(prevRows => prevRows.map(row => row.id === ticketId ? { ...row, [columnType]: data[columnType], duration: responseData.duration, closedAt: responseData.closedAt } : row));
                handleClose();
                reset();
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while changing status or priority');
            console.error('Error changing status or priority', error);
        }
    };
    const handleColumnChange = (record, type, tab) => {
        setTicketId(record);
        setColumnType(type);
        setType(tab);
        setShowStatusPriorityModal(true);
        reset({ [type]: record[type] });
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleItemsPerPageChange = (e) => {
        setCurrentPage(1);
        setPageLimit(e.target.value);
    };

    const handleFilterSubmit = (newFilters) => {
        setAppliedFilters(newFilters);
    };

    const commonFilterFields = [
        { name: 'ticket_no', placeholder: 'Ticket No', Dropdown: "yes" },
        { name: 'customer_id', placeholder: 'Customer Name', Dropdown: "yes" },
        { name: 'title', placeholder: 'Title', Dropdown: "yes" },
        { name: 'status', placeholder: 'Status', Dropdown: "yes" },
        { name: 'priority', placeholder: 'Priority', Dropdown: "yes" },
        { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
        { name: 'assigned_to', placeholder: 'Assigned To', Dropdown: "yes" },
        { name: 'assigned_by', placeholder: 'Assigned By', Dropdown: "yes" },
        // { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
        // { name: 'end_date', placeholder: 'End Date', DateDropdown: "yes" },
    ];

    // Product-specific filters
    const productTicketFilterFields = [
        { name: 'customer_product_id', placeholder: 'Product Name', Dropdown: "yes" },
    ];

    // Subscription-specific filters
    const subscriptionTicketFilterFields = [
        // { name: 'new_column', placeholder: 'Column Name', Dropdown: 'yes' },
    ];

    // Anonymous-specific filters
    const anonymousTicketFilterFields = [
        { name: 'product_id', placeholder: 'Product Name', Dropdown: 'yes' },
    ];

    let filterFields = [...commonFilterFields];

    if (activeTab === 'support') {
        filterFields = [...filterFields, ...productTicketFilterFields];
    } else if (activeTab === 'subscription') {
        filterFields = [...filterFields, ...subscriptionTicketFilterFields];
    } else if (activeTab === 'anonymous') {
        filterFields = [...filterFields, ...anonymousTicketFilterFields];
    }

    const fetchCustomers = useCallback(async () => {
        try {
            const response = await CustomersService.listAll();
            if (response.status === 200) {
                const data = response?.data?.data || [];
                const formattedCustomers = data.map(customer => ({
                    value: customer.id,
                    label: customer.company,
                }));
                setCustomerOptions(formattedCustomers);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching customers');
            console.error('Error fetching customers', error);
        }
    }, []);

    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

    const handleCreateTicket = async () => {
        console.log(activeTab);
        try {
            if (activeTab === 'support') {
                setShowCreateProductTicket(true);
                return;
            }
            if (activeTab === 'subscription') {
                setShowSubscriptionTicket(true);
                if (customerId) {
                    await fetchCustomerPlans(customerId);
                }
            } if (activeTab === 'anonymous') {
                setShowCreateAnonymousTicket(true);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while creating ticket');
            console.error('Error creating ticket', error);
        }
    };
    const fetchCustomerProducts = useCallback(async (customerId) => {
        try {
            const response = await CustomersService.customerProductList(customerId);
            if (response.status === 200) {
                setProductOptions(response?.data?.data);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching customer products');
            console.error('Error fetching customer products', error);
        }
    }, []);

    const fetchCustomerPlans = useCallback(async (customerId) => {
        try {
            const response = await CustomersService.latestPlan(customerId);
            if (response.status === 200) {
                setPlan(response?.data?.data);
                setSubscriptionId(response?.data?.data?.subscription_id);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching customer plans');
            console.error('Error fetching customer plans', error);
        }
    }, []);

    useEffect(() => {
        if (customerId && (activeTab === 'support' || activeTab === 'anonymous')) {
            fetchCustomerProducts(customerId);
        }
        if (customerId && activeTab === 'subscription') {
            fetchCustomerPlans(customerId);
        }
    }, [customerId, fetchCustomerProducts, activeTab, fetchCustomerPlans]);

    const onTicketSubmit = async (data) => {
        try {
            let service = null;
            if (activeTab === 'support') {
                service = ProductTicketService;
            } else if (activeTab === 'subscription') {
                service = SubscriptionTicketService;
            } else if (activeTab === 'anonymous') {
                service = AnonymousTicketService;
            }
            if (activeTab === 'subscription') {
                delete data.customer_id;
                delete data?.status;
                data.subscription_id = subscriptionId;
            }

            const response = await service.create({ data });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                handleClose();
                reset();
                if (activeTab === 'support') {
                    setRows(prevRows => [...prevRows, response?.data?.data]);
                }
                if (activeTab === 'subscription') {
                    setRows(prevRows => [...prevRows, response?.data?.data]);
                }
                if (activeTab === 'anonymous') {
                    setRows(prevRows => [...prevRows, response?.data?.data]);
                }
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while creating ticket');
            console.error('Error creating ticket', error);
        }
    };

    const [selectedTickets, setSelectedTickets] = useState([]);

    // Add handlers to select/unselect tickets
    const onSelectTicket = (ticketId, checked) => {
        setSelectedTickets(prevSelected => {
            if (checked) {
                return [...prevSelected, ticketId];
            } else {
                return prevSelected.filter(id => id !== ticketId);
            }
        });
    };

    const onSelectAllTickets = (checked) => {
        if (checked) {
            // Select all ticket ids on current rows
            const allIds = rows.map(row => row.id);
            setSelectedTickets(allIds);
        } else {
            setSelectedTickets([]);
        }
    };

    const handleDeleteClick = async (id) => {
        setTickedId(id);
        setShowConfirmModal(true);
        console.log('handleDeleteClick', id);
    }
    const onDelete = async (id) => {
        try {
            console.log('activeTab', activeTab);
            console.log('id', id);
            if (!id) return;
            let service = null;
            if (activeTab === 'support') {
                service = ProductTicketService;
            } else if (activeTab === 'subscription') {
                service = SubscriptionTicketService;
            } else if (activeTab === 'anonymous') {
                service = AnonymousTicketService;
            }
            const response = await service.delete(id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setRows(prevRows => prevRows.filter(row => row.id !== id));
                setSelectedTickets(prevSelected => prevSelected.filter(ticketId => ticketId !== id));
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while deleting ticket');
            console.error('Error deleting ticket', error);
        }
    }

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader
                                title="Tickets"
                                user={user}
                                module="product_ticket"
                                buttons={[
                                    {
                                        label: "Create",
                                        className: "btn btn-sm btn-primary",
                                        attributes: { onClick: handleCreateTicket }
                                    }
                                ]}
                                extraButtons={
                                    Array.isArray(selectedTickets) &&
                                    selectedTickets.length >= 1 &&
                                    selectedTickets.length <= rows.length && (
                                        <button
                                            className="btn btn-sm btn-danger me-2"
                                            onClick={() => handleAssign(selectedTickets)}
                                        >
                                            Assign Selected
                                        </button>
                                    )
                                }
                                viewToggleButton={
                                    <div className="d-flex align-items-center">
                                        <button
                                            className={`btn btn-sm me-1 ${viewMode === "table" ? "btn-outline-primary active" : "btn-outline-secondary"
                                                }`}
                                            onClick={() => setViewMode("table")}
                                            title="Table View"
                                        >
                                            <MdFormatListBulleted size={20} />
                                        </button>
                                        <button
                                            className={`btn btn-sm ${viewMode === "kanban" ? "btn-outline-primary active" : "btn-outline-secondary"
                                                }`}
                                            onClick={() => setViewMode("kanban")}
                                            title="Kanban View"
                                        >
                                            <PiSquaresFour size={20} />
                                        </button>
                                    </div>
                                }
                            />

                        </div>
                        <div className="tab-content">
                            <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                <div className="card">
                                    <div className="d-md-none mb-3 d-flex">
                                        <DateRange value={dateRange} onDateChange={setDateRange} />
                                        {dateRange?.startDate && dateRange?.endDate && (
                                            <MdClose
                                                size={30}
                                                className="text-danger custom-cursor-pointer"
                                                title="Reset Date Range"
                                                onClick={handleResetDateRange}
                                            />
                                        )}
                                    </div>
                                    <div className="card-header">
                                        <div className="row align-items-center">
                                            <div className="col-12 col-md-4 d-none d-md-block">
                                                <div className="d-flex align-items-center">
                                                    <label className="me-2 mb-0 fw-bold text-secondary">Duration </label>
                                                    <DateRange value={dateRange} onDateChange={setDateRange} />
                                                    {dateRange?.startDate && dateRange?.endDate && (
                                                        <MdClose
                                                            size={30}
                                                            className="text-danger custom-cursor-pointer"
                                                            title="Reset Date Range"
                                                            onClick={handleResetDateRange}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col">
                                                <div className="input-group input-group-flush input-group-merge input-group-reverse">
                                                    <input
                                                        className="form-control list-search border border-light ps-2"
                                                        type="search"
                                                        placeholder="Start typing to search"
                                                        value={searchTerm}
                                                        onChange={handleSearchChange}
                                                    />
                                                    <span className="input-group-text bg-light">
                                                        <i className="fe fe-search ps-3" />
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="col-auto me-n3">
                                                <form>
                                                    <select
                                                        className="form-select form-select-sm form-control-flush"
                                                        value={itemsPerPage}
                                                        onChange={handleItemsPerPageChange}
                                                    >
                                                        <option value="20">20 per page</option>
                                                        <option value="40">40 per page</option>
                                                        <option value="60">60 per page</option>
                                                        <option value="100">100 per page</option>
                                                    </select>
                                                </form>
                                            </div>
                                            <div className="col-auto">
                                                <Filters
                                                    filterFields={filterFields}
                                                    onApplyFilters={handleFilterSubmit}
                                                    getFilterService={
                                                        activeTab === 'support'
                                                            ? ProductTicketService.getProductTicketFilter
                                                            : activeTab === 'subscription'
                                                                ? SubscriptionTicketService.getSubscriptionTicketFilter
                                                                : AnonymousTicketService.getAnonymousTicketFilter}
                                                    getDateFilterService={
                                                        activeTab === 'support'
                                                            ? ProductTicketService.getAll
                                                            : activeTab === 'subscription'
                                                                ? SubscriptionTicketService.getAll
                                                                : AnonymousTicketService.getAll}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-header">
                                        <div className="row align-items-center">
                                            <div className="col">
                                                <ul className="nav nav-tabs nav-tabs-sm nav-justified card-header-tabs">
                                                    <li className="nav-item">
                                                        <button
                                                            className={`nav-link ${activeTab === 'support' ? 'active text-primary' : ''}`}
                                                            onClick={() => setActiveTab('support')}
                                                        >
                                                            Basic Support
                                                            <span className="badge rounded-pill text-light bg-danger ms-2">{unassignCountSupport ? unassignCountSupport : ""}</span>
                                                        </button>
                                                    </li>
                                                    <li className="nav-item">
                                                        <button
                                                            className={`nav-link ${activeTab === 'subscription' ? 'active text-primary' : ''}`}
                                                            onClick={() => setActiveTab('subscription')}
                                                        >
                                                            Premium Support
                                                            <span className="badge rounded-pill text-light bg-danger ms-2">{unassignCountSubscription ? unassignCountSubscription : ""}</span>
                                                        </button>
                                                    </li>
                                                    <li className="nav-item">
                                                        <button
                                                            className={`nav-link ${activeTab === 'anonymous' ? 'active text-primary' : ''}`}
                                                            onClick={() => setActiveTab('anonymous')}
                                                        >
                                                            Anonymous Support
                                                            <span className="badge rounded-pill text-light bg-danger ms-2">{unassignCountAnonymous ? unassignCountAnonymous : ""}</span>
                                                        </button>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="table-responsive position-relative">
                                        {/* Overlay loader */}
                                        {loading && <Loader />}

                                        {/* Content: optionally you can short-circuit to not render children while loading */}
                                        {activeTab === 'support' && (
                                            viewMode === 'table' ? (
                                                <ListSupportTicket
                                                    rows={rows}
                                                    setRows={setRows}
                                                    statusClasses={statusClasses}
                                                    priorityClasses={priorityClasses}
                                                    handleAssign={handleAssign}
                                                    handleColumnChange={handleColumnChange}
                                                    handleStatusPriority={handleStatusPriority}
                                                    selectedTickets={selectedTickets}
                                                    onSelectTicket={onSelectTicket}
                                                    onSelectAll={onSelectAllTickets}
                                                    offset={offset}
                                                    superAdmin={superAdmin}
                                                    handleDeleteClick={handleDeleteClick}
                                                    isSubmitting={isSubmitting}
                                                    disabled={loading} // if the child supports disabling
                                                />
                                            ) : (
                                                <Kanban
                                                    columnsOrder={statusColumn}
                                                    groupedItems={kanbanData}
                                                    loading={loading}
                                                    onStatusChange={handleStatusChange}
                                                    renderCard={renderCard}
                                                />
                                            )
                                        )}

                                        {activeTab === 'subscription' && (
                                            viewMode === 'table' ? (
                                                <ListSubscriptionPlanTicket
                                                    statusClasses={statusClasses}
                                                    priorityClasses={priorityClasses}
                                                    handleAssign={handleAssign}
                                                    handleColumnChange={handleColumnChange}
                                                    handleStatusPriority={handleStatusPriority}
                                                    rows={rows}
                                                    setRows={setRows}
                                                    selectedTickets={selectedTickets}
                                                    onSelectTicket={onSelectTicket}
                                                    onSelectAll={onSelectAllTickets}
                                                    offset={offset}
                                                    superAdmin={superAdmin}
                                                    handleDeleteClick={handleDeleteClick}
                                                    disabled={loading}
                                                />
                                            ) : (
                                                <Kanban
                                                    columnsOrder={statusColumn}
                                                    groupedItems={kanbanData}
                                                    loading={loading}
                                                    onStatusChange={handleStatusChange}
                                                    renderCard={renderCard}
                                                />
                                            )
                                        )}

                                        {activeTab === 'anonymous' && (
                                            viewMode === 'table' ? (
                                                <ListAnonymousTicket
                                                    statusClasses={statusClasses}
                                                    priorityClasses={priorityClasses}
                                                    handleAssign={handleAssign}
                                                    handleColumnChange={handleColumnChange}
                                                    handleStatusPriority={handleStatusPriority}
                                                    rows={rows}
                                                    setRows={setRows}
                                                    selectedTickets={selectedTickets}
                                                    onSelectTicket={onSelectTicket}
                                                    onSelectAll={onSelectAllTickets}
                                                    offset={offset}
                                                    superAdmin={superAdmin}
                                                    handleDeleteClick={handleDeleteClick}
                                                    disabled={loading}
                                                />
                                            ) : (
                                                <Kanban
                                                    columnsOrder={statusColumn}
                                                    groupedItems={kanbanData}
                                                    loading={loading}
                                                    onStatusChange={handleStatusChange}
                                                    renderCard={renderCard}
                                                />
                                            )
                                        )}
                                    </div>


                                    {viewMode === 'table' && (
                                        <Pagination
                                            currentPage={currentPage}
                                            totalPages={totalPages}
                                            setCurrentPage={setCurrentPage}
                                        />
                                    )}

                                    {showConfrimModal && (
                                        <ConfirmModal
                                            show={showConfrimModal}
                                            onCancel={() => setShowConfirmModal(false)}
                                            onConfirm={() => {
                                                onDelete(tickedId);
                                                setShowConfirmModal(false);
                                            }}
                                            heading="Delete Ticket"
                                            content="Are you sure you want to delete this ticket?"
                                            type="ticket"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {showAssignModal && (
                <Assign
                    show={showAssignModal}
                    handleClose={handleClose}
                    onSubmit={onAssignSubmit}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    assigneeList={usersList}
                />
            )}
            {showStatusPriorityModal && (
                <EditTicketModal
                    show={showStatusPriorityModal}
                    handleSubmit={handleSubmit}
                    handleClose={handleClose}
                    onSubmit={onStatusPrioritySubmit}
                    id={ticketId}
                    control={control}
                    errors={errors}
                    options={columnType === 'priority' ? priorityOptions : statusOptions}
                    type={columnType}
                    register={register}
                />
            )}
            {showCreateProductTicket && (
                <CreateProductTicket
                    show={showCreateProductTicket}
                    customerId={customerId}
                    setCustomerId={setCustomerId}
                    priorityOptions={priorityOptions}
                    statusOptions={statusOptions}
                    handleClose={handleClose}
                    handleSubmit={handleSubmit}
                    register={register}
                    control={control}
                    errors={errors}
                    customerOptions={customerOptions}
                    onProductTicketSubmit={onTicketSubmit}
                    productOptions={productOptions}
                    isSubmitting={isSubmitting}
                />
            )}
            {showSubscriptionTicket && (
                <CreateSubscriptionTicketModal
                    show={showSubscriptionTicket}
                    handleClose={handleClose}
                    onTicketSubmit={onTicketSubmit}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    setCustomerId={setCustomerId}
                    customerOptions={customerOptions}
                    planData={plan}
                    isSubmitting={isSubmitting}
                />
            )}
            {showCreateAnonymousTicket && (
                <CreateUpdateAnonymousTicket
                    show={showCreateAnonymousTicket}
                    handleClose={handleClose}
                    onAnonymousTicketSubmit={onTicketSubmit}
                    handleSubmit={handleSubmit}
                    setCustomerId={setCustomerId}
                    customerOptions={customerOptions}
                    productOptions={productOptions}
                    customerId={customerId}
                    register={register}
                    control={control}
                    errors={errors}
                    setValue={setValue}
                    isSubmitting={isSubmitting}
                />
            )}
        </>
    )
}

export default Tickets
