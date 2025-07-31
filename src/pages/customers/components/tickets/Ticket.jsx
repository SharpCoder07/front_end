import React, { useEffect, useState, useCallback } from 'react'
import ListAnonymousTicket from './ListAnonymousTicket';
import ListSubscriptionTicket from './ListSubscriptionTicket';
import ListProductTicket from './ListProductTicket';
import ProductTicketService from '../../../../services/ProductTicketService';
import SubscriptionTicketService from '../../../../services/SubscriptionTicketService';
import AnonymousTicketService from '../../../../services/AnonymousTicketService';
import { PageLimit } from '../../../../utils/ConstantUtils';
import UseDebounce from '../../../../hooks/UseDebounce';
import { DebounceDelay } from '../../../../utils/ConstantUtils'
import Pagination from '../../../../components/Pagination';
import Filters from '../../../../components/Filters';
import ConfirmModal from '../../../../modals/ConfirmModal';
import { ToastContainer, toast } from 'react-toastify';
import EditTicketModal from '../modals/EditTicketModal';
import { useForm } from 'react-hook-form';
import { priorityOptions, statusOptions } from '../../../../utils/OptionUtils';
import Assign from '../../../../modals/Assign';
import EditSubscriptionTicketDetailsModal from '../modals/EditSubscriptionTicketDetailsModal';
import PlanService from '../../../../services/PlanService';
import { fetchFormattedUsers } from '../../../../utils/api/UserApiUtils';
import CreateProductTicket from '../modals/CreateProductTicket';
import { fetchCustomerProductList } from '../../../../utils/api/CustomerProductApiUtils';
import CreateSubscriptionTicketModal from '../modals/CreateSubscriptionTicketModal';
import CreateUpdateAnonymousTicket from '../../../tickets/model/CreateUpdateAnonymousTicket';
import Loader from '../../../../components/Loader';
import { fetchCustomerLatestPlan } from '../../../../utils/api/CustomerPlanApiUtils';
import { useTicketValidation } from '../../../../hooks/useTicketValidation';


const Ticket = ({ customerId, company, planId, superAdmin, customerProducts, subscriptions }) => {
    const { register, handleSubmit, control, reset, formState: { errors }, setValue } = useForm();
    const { control: statusControl, handleSubmit: handleStatusSubmit } = useForm();
    const { control: priorityControl, handleSubmit: handlePrioritySubmit } = useForm();
    const [activeTab, setActiveTab] = useState('support');
    const [tickets, setTickets] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const pageLimit = PageLimit;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
    const [appliedFilters, setAppliedFilters] = useState({});
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showPriorityStatusModal, setShowPriorityStatusModal] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [columnType, setColumnType] = useState(null);
    const [ticketId, setTicketId] = useState(null);
    const [usersList, setUsersList] = useState([]);
    const [showEditSubscriptionTicketModal, setShowEditSubscriptionTicketModal] = useState(false);
    const [showCreateProductTicketModal, setShowCreateProductTicketModal] = useState(false);
    const [showCreateSubscriptionTicketModal, setShowCreateSubscriptionTicketModal] = useState(false);
    const [showAnonymousTicketModal, setShowAnonymousTicketModal] = useState(false);
    const [plan, setPlan] = useState(null);
    const [ticket, setTicket] = useState({});
    const [productOptions, setProductOptions] = useState([]);
    const [loading, setLoading] = useState(false);
    const { blocked, reason } = useTicketValidation({ activeTab, customerProducts, subscriptions });

    const getTicketService = (tab) => {
        switch (tab) {
            case 'support':
                return ProductTicketService;
            case 'subscription':
                return SubscriptionTicketService;
            default:
                return AnonymousTicketService;
        }
    };

    const handleAddMore = async () => {
        if (activeTab === 'support') {
            const customerProducts = await fetchCustomerProductList(customerId);
            if (customerProducts.length > 0) {
                setProductOptions(customerProducts);
            }
            setShowCreateProductTicketModal(true);
        } else if (activeTab === 'subscription') {
            const customerPlans = await fetchCustomerLatestPlan(customerId);
            if (customerPlans) {
                setPlan(customerPlans);
            }
            setShowCreateSubscriptionTicketModal(true);
        } else if (activeTab === 'anonymous') {
            setShowAnonymousTicketModal(true);
        }
    }
    const commonFilterFields = [
        { name: 'ticket_no', placeholder: 'Ticket No', Dropdown: "yes" },
        { name: 'title', placeholder: 'Title', Dropdown: "yes" },
        { name: 'status', placeholder: 'Status', Dropdown: "yes" },
        { name: 'priority', placeholder: 'Priority', Dropdown: "yes" },
        { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
        { name: 'assigned_to', placeholder: 'Assigned To', Dropdown: "yes" },
        { name: 'assigned_by', placeholder: 'Assigned By', Dropdown: "yes" },
        { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
        { name: 'end_date', placeholder: 'End Date', DateDropdown: "yes" },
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

    const fetchTickets = useCallback(async () => {
        try {
            const service = getTicketService(activeTab);
            const response = await service.getByCustomerId({
                id: customerId,
                page: currentPage,
                limit: itemsPerPage,
                search: debouncedSearchTerm,
                offset: offset,
                filters: appliedFilters,
            });
            if (response.status === 200) {
                setTickets(response?.data?.data?.tickets);
                setTotalPages(response?.data?.data?.totalPages);
                setCurrentPage(response?.data?.data?.currentPage);
            }
        } catch (error) {
            console.error('Error fetching tickets', error);
        }
    }, [customerId, currentPage, itemsPerPage, debouncedSearchTerm, offset, appliedFilters, activeTab]);

    useEffect(() => {
        fetchTickets();
    }, [fetchTickets]);

    const handleFilterSubmit = (newFilters) => {
        setAppliedFilters(newFilters);
    }
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setCurrentPage(1);
    }

    const handleItemsPerPageChange = (event) => {
        setCurrentPage(1);
        setPageLimit(event.target.value);
    }

    const handleClose = () => {
        setShowConfirmModal(false);
        setShowPriorityStatusModal(false);
        setShowAssignModal(false);
        setShowEditSubscriptionTicketModal(false);
        setShowCreateSubscriptionTicketModal(false);
        setShowCreateProductTicketModal(false);
        setShowAnonymousTicketModal(false);
    }
    const handleDeleteClick = async (id) => {
        setTicketId(id);
        setShowConfirmModal(true);
    }

    const handleEditClick = async (id) => {
        setTicketId(id);
        try {
            const service = getTicketService(activeTab);
            const response = await service.get(id);
            if (response.status === 200) {
                setTicket(response?.data?.data);
                if (activeTab === 'subscription') {
                    fetchCustomerPlans();
                    const users = await fetchFormattedUsers();
                    setUsersList(users);
                    setShowEditSubscriptionTicketModal(true);
                } else if (activeTab === 'support') {
                    // setShowEditSupportTicketModal(true);
                }

            }
        } catch (error) {
            console.error('Error editing support ticket', error);

        }

    }
    const deleteTicket = async (id) => {
        setLoading(true);
        try {
            const service = getTicketService(activeTab);
            const response = await service.delete(id);
            if (response.status === 200) {
                setLoading(false);
                toast.success(response?.data?.message);
                setTickets(prevRows => prevRows.filter(row => row.id !== id));
                setShowConfirmModal(false);
            } else {
                toast.error(response?.data?.message || "Error while deleting customer support ticket.");
            }
        } catch (error) {
            setLoading(false);
            toast.error(error?.response?.data?.message || error?.message || 'Error deleting support ticket');
            console.error('Error deleting support ticket', error);
        }
    }

    const onPriorityStatusSubmit = async (data) => {
        try {
            const service = getTicketService(activeTab);
            const response = await service.changeStatusOrPriority(ticketId, { data }, columnType);
            if (response.status === 200) {
                toast.success(response.data.message);
                //    if (activeTab === 'support') {
                setTickets(prevRows => prevRows.map(row => row.id === ticketId ? { ...row, [columnType]: data[columnType] } : row));
                //    }
                handleClose();
                reset();
            }
        } catch (error) {
            console.error('Error occured saving priority or status', error);
        }
    }

    const handleAssignSubmit = async (data) => {
        try {
            const assigned_to = data?.assignee.value;
            const service = getTicketService(activeTab);
            const response = await service.assign(ticketId, { data: { assigned_to } });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setShowAssignModal(false);
                fetchTickets();
            }
        } catch (error) {
            console.error('Error occured assigning user to ticket', error);
        }
    }

    const onTicketSubmit = async (data) => {
        try {
            const service = getTicketService(activeTab);
            data.customer_id = customerId
            if (plan?.subscription_id) {
                data.subscription_id = plan.subscription_id
            }
            const response = await service.create({ data });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                handleClose();
                reset();
                if (activeTab === 'support') {
                    setTickets(prevRows => [...prevRows, response?.data?.data]);
                }
                if (activeTab === 'subscription') {
                    setTickets(prevRows => [...prevRows, response?.data?.data]);
                }
                if (activeTab === 'anonymous') {
                    setTickets(prevRows => [...prevRows, response?.data?.data]);
                }
            }
        } catch (error) {
            console.error('Error creating support ticket', error);
        }
    }

    const handleColumnChange = (record, type) => {
        setTicketId(record.id);
        setColumnType(type);
        setShowPriorityStatusModal(true);
        reset({ [type]: record[type] });
    }

    const handleAssign = async (id) => {
        try {
            const users = await fetchFormattedUsers();
            setUsersList(users);
            if (users.length > 0) {
                setShowAssignModal(true);
                setTicketId(id);
            }
        } catch (error) {
            console.error('Error fetching users', error);
        }
    }

    const onSubscriptionTicketUpdate = async (data) => {
        try {
            const response = await SubscriptionTicketService.update(ticketId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setShowEditSubscriptionTicketModal(false);
                fetchTickets();
            }
        } catch (error) {
            console.error('Error updating subscription ticket', error);
        }
    }

    const fetchCustomerPlans = useCallback(async () => {
        try {
            console.log('planId', planId);
            if (!planId || typeof planId === 'undefined') return;
            const response = await PlanService.get(planId);
            if (response.status === 200) {
                setPlan(response?.data?.data);
            } else {
                toast.error(response?.data?.message || "Error occured fetching customer plans.");
            }
            return true;
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'An error occurred while fetching customer plans');
            console.error('Error fetching customer plans', error);
        }
    }, [planId]);

    return (
        <>
            <div className="tab-content">
                <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                    <div className="card">
                        <div className="card-header">
                            <div className="row align-items-center">
                                <div className="col">
                                    <form>
                                        <div className="input-group input-group-flush input-group-merge input-group-reverse">
                                            <input
                                                className="form-control list-search"
                                                type="search"
                                                placeholder="Search"
                                                value={searchTerm}
                                                onChange={handleSearchChange}
                                            />
                                            <span className="input-group-text">
                                                <i className="fe fe-search" />
                                            </span>
                                        </div>
                                    </form>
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
                                        customerId={customerId}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="card-header">
                            <div className="card-title">
                                <div className="row align-items-end">
                                    <div className="col">
                                        <h2 className="header-title">
                                            {company}
                                        </h2>
                                    </div>
                                    <div className="col-auto">
                                        <button
                                        className={`btn btn-sm ${blocked ? "btn-danger" : "btn-primary"}`}
                                        onClick={handleAddMore}
                                        disabled={blocked}
                                        >
                                        {blocked ? reason : "Create"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center">
                            <div className="col">
                                <ul className="nav nav-tabs nav-tabs-sm nav-justified card-header-tabs">
                                    <li className="nav-item">
                                        <button
                                            className={`nav-link ${activeTab === 'support' ? 'active text-primary' : ''}`}
                                            onClick={() => setActiveTab('support')}
                                        >
                                            Basic Support
                                        </button>
                                    </li>
                                    <li className="nav-item">
                                        <button
                                            className={`nav-link ${activeTab === 'subscription' ? 'active text-primary' : ''}`}
                                            onClick={() => setActiveTab('subscription')}
                                        >
                                            Premium Support
                                        </button>
                                    </li>
                                    <li className="nav-item">
                                        <button
                                            className={`nav-link ${activeTab === 'anonymous' ? 'active text-primary' : ''}`}
                                            onClick={() => setActiveTab('anonymous')}
                                        >
                                            Anonymous Support
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="table-responsive">
                            {activeTab === 'support' &&
                                <ListProductTicket
                                    company={company}
                                    customerId={customerId}
                                    tickets={tickets}
                                    offset={offset}
                                    setShowPriorityStatusModal={setShowPriorityStatusModal}
                                    setShowAssignModal={setShowAssignModal}
                                    handleColumnChange={handleColumnChange}
                                    setColumnType={setColumnType}
                                    handleAssign={handleAssign}
                                    handleDeleteClick={handleDeleteClick}
                                    superAdmin={superAdmin}
                                />}
                            {activeTab === 'subscription' &&
                                <ListSubscriptionTicket
                                    company={company}
                                    planId={planId}
                                    customerId={customerId}
                                    tickets={tickets}
                                    handleDeleteClick={handleDeleteClick}
                                    offset={offset}
                                    setShowPriorityStatusModal={setShowPriorityStatusModal}
                                    setShowAssignModal={setShowAssignModal}
                                    handleColumnChange={handleColumnChange}
                                    setColumnType={setColumnType}
                                    handleAssign={handleAssign}
                                    handleEditClick={handleEditClick}
                                />}
                            {activeTab === 'anonymous' &&
                                <ListAnonymousTicket
                                    tickets={tickets}
                                    customerId={customerId}
                                    offset={offset}
                                    setShowPriorityStatusModal={setShowPriorityStatusModal}
                                    setShowAssignModal={setShowAssignModal}
                                    handleColumnChange={handleColumnChange}
                                    setColumnType={setColumnType}
                                    handleAssign={handleAssign}
                                    handleDeleteClick={handleDeleteClick}
                                    superAdmin={superAdmin}
                                />}
                        </div>
                        {loading && <Loader />}
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            setCurrentPage={setCurrentPage}
                        />
                    </div>
                </div>
            </div>
            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={handleClose}
                    onConfirm={deleteTicket}
                    id={ticketId}
                    heading="Delete Ticket"
                    content="Are you sure you want to delete this ticket?"
                />
            )}

            {showPriorityStatusModal && (
                <EditTicketModal
                    show={showPriorityStatusModal}
                    handleSubmit={columnType === 'priority' ? handlePrioritySubmit : handleStatusSubmit}
                    handleClose={handleClose}
                    onSubmit={onPriorityStatusSubmit}
                    id={ticketId}
                    control={columnType === 'priority' ? priorityControl : statusControl}
                    errors={errors}
                    options={columnType === 'priority' ? priorityOptions : statusOptions}
                    type={columnType}
                    register={columnType === 'priority' ? priorityControl.register : statusControl.register}
                />
            )}

            {showAssignModal && (
                <Assign
                    show={showAssignModal}
                    handleClose={handleClose}
                    onSubmit={handleAssignSubmit}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    isMulti={false}
                    AssigneeList={usersList}
                />
            )}

            {showEditSubscriptionTicketModal && (
                <EditSubscriptionTicketDetailsModal
                    show={showEditSubscriptionTicketModal}
                    handleClose={handleClose}
                    handleUpdate={onSubscriptionTicketUpdate}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    planData={plan}
                    usersList={usersList}
                    ticket={ticket}
                    customerId={customerId}
                />
            )}

            {showCreateProductTicketModal && (
                <CreateProductTicket
                    show={showCreateProductTicketModal}
                    customerId={customerId}
                    priorityOptions={priorityOptions}
                    statusOptions={statusOptions}
                    handleClose={handleClose}
                    handleSubmit={handleSubmit}
                    register={register}
                    control={control}
                    onProductTicketSubmit={onTicketSubmit}
                    productOptions={productOptions}
                />
            )}

            {showAnonymousTicketModal && (
                <CreateUpdateAnonymousTicket
                    show={showAnonymousTicketModal}
                    handleClose={handleClose}
                    handleSubmit={handleSubmit}
                    register={register}
                    control={control}
                    setValue={setValue}
                    onAnonymousTicketSubmit={onTicketSubmit}
                />
            )}

            {showCreateSubscriptionTicketModal && (
                <CreateSubscriptionTicketModal
                    show={showCreateSubscriptionTicketModal}
                    handleClose={handleClose}
                    onTicketSubmit={onTicketSubmit}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    planData={plan}
                />
            )}
            <ToastContainer containerId={"main"} />
        </>
    )
}

export default Ticket