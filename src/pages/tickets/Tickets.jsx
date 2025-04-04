import React, { useState, useMemo } from 'react'
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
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

const Tickets = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [itemsPerPage, setItemsPerPage] = useState('20');
    const [currentPage, setCurrentPage] = useState(1);
    const { formState: { errors }, control, handleSubmit, reset } = useForm();
    const [activeTab, setActiveTab] = useState('support');
    const [showStatusPriorityModal, setShowStatusPriorityModal] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [usersList, setUsersList] = useState([]);
    const [ticketId, setTicketId] = useState(null);
    const [columnType, setColumnType] = useState(null);
    const [type, setType] = useState(null);
    const [rows, setRows] = useState([]);
    const [filters, setFilters] = useState({
        ticket_no: '',
        plan_name: '',
        product_name: '',
        customer_name: '',
        title: '',
        assignedTo: '',
        status: '',
        priority: '',
    });
    const [appliedFilters, setAppliedFilters] = useState(filters);


    const handleClose = () => {
        setShowStatusPriorityModal(false);
        setShowAssignModal(false);
    };
    const handleAssign = async (id, type) => {
        setTicketId(id);
        setType(type);
        try {
            const response = await UsersService.getAll();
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
            toast.error(error?.message || "An error occurred");
        }
    };

    const onAssignSubmit = async (data) => {
        try {
            const assignedTo = data.assignee[0]?.value;
            data.assigned_to = assignedTo;
            delete data?.assignee;

            const service = type === 'support' ? ProductTicketService : SubscriptionTicketService;
            const response = await service.assign(ticketId, { data });
            if (response.status === 200) {
                const responseData = response?.data?.data;
                setRows(prevRows => prevRows.map(row => row.id === ticketId ? { ...row, assigned_to: responseData.assigned_to, assignedTo: { name: responseData.assignedTo?.name } } : row));
                toast.success(response?.data?.message);
                handleClose();
                reset();
            }

        } catch (error) {
            console.log('error', error);
            toast.error(error?.message || "An error occurred");
        }
    };
    const handleStatusPriority = (id, type) => {
        setTicketId(id);
        setColumnType(type);
        setShowStatusPriorityModal(true);
    }
    const onStatusPrioritySubmit = async (data) => {
        try {
            const service = type === 'support' ? ProductTicketService : SubscriptionTicketService;
            const response = await service.changeStatusOrPriority(ticketId, { data }, columnType);
            if (response.status === 200) {
                toast.success(response.data.message);
                setRows(prevRows => prevRows.map(row => row.id === ticketId ? { ...row, [columnType]: data[columnType] } : row));
                handleClose();
                reset();
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };
    const handleColumnChange = (record, type, tab) => {
        setTicketId(record);
        setColumnType(type);
        setType(tab);
        setShowStatusPriorityModal(true);
        reset({ [type]: record[type] });
    };

    const filteredRows = useMemo(() => {
        return rows.filter(row => {
            const matchesSearch = searchTerm === '' ||
                row?.ticket_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.product?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (row?.customer?.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    row?.subscription?.customer?.company?.toLowerCase().includes(searchTerm.toLowerCase())) ||
                row?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.assignedTo?.name?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
                row?.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.priority?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.subscription?.plan?.name.toLowerCase().includes(searchTerm.toLowerCase());


            const matchesTicket = !appliedFilters?.ticket_no || row?.ticket_no?.toLowerCase().includes(appliedFilters?.ticket_no?.toLowerCase());
            const matchesProduct = !appliedFilters?.product_name || row?.product?.name?.toLowerCase().includes(appliedFilters?.product_name?.toLowerCase());
            const matchesCustomer = !appliedFilters?.customer_name ||
                (row?.customer?.company?.toLowerCase().includes(appliedFilters?.customer_name?.toLowerCase()) || row?.subscription?.customer?.company?.toLowerCase().includes(appliedFilters?.customer_name?.toLowerCase()));
            const matchesTitle = !appliedFilters?.title || row?.title?.toLowerCase().includes(appliedFilters?.title?.toLowerCase());
            const matchesAssignedTo = !appliedFilters.assignedTo || row?.assignedTo?.name?.toLowerCase().includes(appliedFilters?.assignedTo?.toLowerCase());
            const matchesStatus = !appliedFilters?.status || row?.status?.toLowerCase().includes(appliedFilters?.status?.toLowerCase());
            const matchesPriority = !appliedFilters?.priority || row?.priority?.toLowerCase().includes(appliedFilters?.priority?.toLowerCase());
            const matchesPlanName = !appliedFilters?.plan_name || row?.subscription?.plan?.name?.toLowerCase().includes(appliedFilters?.plan_name?.toLowerCase());

            return matchesSearch && matchesTicket && matchesProduct && matchesCustomer && matchesTitle && matchesAssignedTo && matchesStatus && matchesPriority && matchesPlanName;
        });
    }, [searchTerm, appliedFilters, rows]);

    const paginatedRows = useMemo(() => {
        const startIndex = (currentPage - 1) * parseInt(itemsPerPage, 10);
        const endIndex = startIndex + parseInt(itemsPerPage, 10);
        return filteredRows.slice(startIndex, endIndex);
    }, [filteredRows, currentPage, itemsPerPage]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(e.target.value);
        setCurrentPage(1);
    };

    const handleFilterSubmit = (newFilters) => {
        setFilters(newFilters);
        setAppliedFilters(newFilters);
    };

    const totalPages = Math.ceil(filteredRows.length / parseInt(itemsPerPage, 10));

    // Define filter fields for the Filters component
    const filterFields = [
        { name: 'ticket_no', placeholder: 'Enter Ticket No' },
        { name: 'plan_name', placeholder: 'Enter Plan Name' },
        { name: 'product_name', placeholder: 'Enter Product Name' },
        { name: 'customer_name', placeholder: 'Enter Customer Name' },
        { name: 'title', placeholder: 'Enter Title' },
        { name: 'assignedTo', placeholder: 'Enter Assigned To' },
        { name: 'status', placeholder: 'Enter Status' },
        { name: 'priority', placeholder: 'Enter Priority' },
    ];

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Tickets' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Tickets" />
                        </div>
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
                                                {/* Use the Filters component here */}
                                                <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} />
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
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="table-responsive">
                                        {activeTab === 'support' &&
                                            <ListSupportTicket
                                                rows={paginatedRows}
                                                setRows={setRows}
                                                statusClasses={statusClasses}
                                                priorityClasses={priorityClasses}
                                                handleAssign={handleAssign}
                                                handleColumnChange={handleColumnChange}
                                                handleStatusPriority={handleStatusPriority}
                                            />
                                        }
                                        {activeTab === 'subscription' &&
                                            <ListSubscriptionPlanTicket
                                                statusClasses={statusClasses}
                                                priorityClasses={priorityClasses}
                                                handleAssign={handleAssign}
                                                handleColumnChange={handleColumnChange}
                                                handleStatusPriority={handleStatusPriority}
                                                rows={paginatedRows}
                                                setRows={setRows}
                                            />}

                                    </div>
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
                    AssigneeList={usersList}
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
                />
            )}

            {/* Pagination Component */}
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
            />
        </>
    )
}

export default Tickets
