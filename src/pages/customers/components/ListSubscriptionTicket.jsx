import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { BsFillTrashFill, BsPencil, BsBookmarksFill } from "react-icons/bs";
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from "react-toastify";

import SubscriptionTicketService from '../../../services/SubscriptionTicketService';
import PlanService from '../../../services/PlanService';
import UsersService from '../../../services/UsersService';
import SupportService from '../../../services/SupportService';

import EditTicketModal from './modals/EditTicketModal';
import ConfirmModal from '../../../modals/ConfirmModal';
import CreatePlanTicketModal from './modals/CreatePlanTicketModal';
import EditTicketDetailsModal from './modals/EditTicketDetailsModal';
import Assign from '../../../modals/Assign';
import { statusClasses, priorityClasses, priorityOptions, statusOptions } from '../../../utils/StatusPriorityUtils';
import ListProductTicket from './ListProductTicket';
import ProductService from '../../../services/ProductService';
import CreateProductTicket from './modals/CreateProductTicket';

export const ListSubscriptionTicket = ({ tickets: initialTickets, customerId, company, toggleView, planId, setCustomer, subscriptionId }) => {
    const { formState: { errors }, control, handleSubmit, reset, register } = useForm();
    const [showEditTicketModal, setShowEditTicketModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showCreateTicketModal, setShowCreateTicketModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [ticketId, setTicketId] = useState(null);
    const [columnType, setColumnType] = useState(null);
    const [tickets, setTickets] = useState(initialTickets || []);
    const [plan, setPlan] = useState(null);
    const [usersList, setUsersList] = useState([]);
    const [activeTab, setActiveTab] = useState('premium')
    const [showCreateProductTicket, setShowCreateProductTicket] = useState(false);
    const [productOptions, setProductOptions] = useState([]);

    const fetchCustomerPlans = useCallback(async () => {
        try {
            const response = await PlanService.subscriptionPlan(planId);
            if (response.status === 200) {
                setPlan(response?.data?.data);
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }, [planId]);

    useEffect(() => {
        fetchCustomerPlans();
    }, [fetchCustomerPlans]);

    const handleEdit = async (id) => {
        setTicketId(id);
        try {
            const response = await SubscriptionTicketService.get(id);
            if (response.status === 200) {
                reset(response?.data?.data);
                setShowEditModal(true);
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };

    const handleDelete = (id) => {
        setTicketId(id);
        setShowConfirmModal(true);
    };

    const deleteTicket = async () => {
        if (!ticketId) return;
        try {
            const response = await SubscriptionTicketService.delete(ticketId);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setTickets(tickets.filter(ticket => ticket.id !== ticketId));
                setShowConfirmModal(false);
                toggleView('ticket', 'card');
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };

    const handleColumnChange = (record, type) => {
        setTicketId(record.id);
        setColumnType(type);
        setShowEditTicketModal(true);
        reset({ [type]: record[type] });
    };

    const handleClose = () => {
        setShowEditTicketModal(false);
        setShowConfirmModal(false);
        setShowCreateTicketModal(false);
        setShowEditModal(false);
        setShowAssignModal(false);
        setShowCreateProductTicket(false);
        toggleView('ticket', 'card');
        reset();
    };

    const handleCreate = async () => {
        try {
            if (activeTab === 'premium') {
                setShowCreateTicketModal(true);

                return;
            }
            if (activeTab === 'basic') {
                const response = await ProductService.list();
                if (response.status === 200) {
                    setProductOptions(response?.data?.data);
                    setShowCreateProductTicket(true);
                    return;

                } else {
                    toast.error(response?.data?.message);
                }
                return;
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };

    const onSubmit = async (data) => {
        try {
            const service = activeTab === 'basic' ? SupportService : SubscriptionTicketService
            const response = await service.changeStatusOrPriority(ticketId, { data }, columnType);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setTickets(tickets.map(ticket => ticket.id === ticketId ? { ...ticket, [columnType]: data[columnType] } : ticket));
                setShowEditTicketModal(false);
                toggleView('ticket', 'card');
                reset();
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };

    const onTicketSubmit = async (data) => {
        data.subscription_id = activeTab === 'premium' ? subscriptionId : null;
        if (activeTab === 'basic') {
            data.customer_id = customerId
        }

        try {
            const service = activeTab === 'basic' ? SupportService : SubscriptionTicketService;
            const response = await service.create({ data });

            if (response.status === 201) {
                toast.success(response?.data?.message);

                setTickets(prevTickets => [...prevTickets, response?.data?.data]);

                if (activeTab === 'premium') {
                    setCustomer(prevCustomer => ({
                        ...prevCustomer,
                        subscriptions: prevCustomer.subscriptions?.map(sub => {
                            if (sub.id === subscriptionId) {
                                return {
                                    ...sub,
                                    subscriptionTickets: [
                                        ...sub.subscriptionTickets,
                                        response?.data?.data
                                    ]
                                };
                            }
                            return sub;
                        })
                    }));
                }

                handleClose();
                toggleView('ticket', 'card');
                reset();
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };


    const handleUpdate = async (data) => {
        data.customer_id = customerId;
        data.plan_id = planId;
        try {
            const response = await SubscriptionTicketService.update(ticketId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setTickets(tickets.map(ticket => ticket.id === ticketId ? { ...ticket, ...data } : ticket));
                setShowEditModal(false);
                toggleView('ticket', 'card');
                reset();
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await UsersService.getAll();
            if (response.status === 200) {
                const data = response?.data?.data;
                const formattedUsers = data.map(user => ({
                    value: user.id,
                    label: user.name,
                }));
                setUsersList(formattedUsers);
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAssign = (id) => {
        setTicketId(id);
        setShowAssignModal(true);
    }
    const onSubmitAssign = async (data) => {
        const assigned_to = data.assignee[0]?.value;
        data.assigned_to = assigned_to;
        delete data.assignee;
        const id = data?.ticket_id || ticketId;
        try {
            const service = activeTab === 'basic' ? SupportService : SubscriptionTicketService;
            const response = await service.assign(id, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                const { assigned_to: assignedToId, assignedTo } = response?.data?.data;
                setTickets(prevTickets =>
                    prevTickets.map(ticket =>
                        ticket.id === id
                            ? { ...ticket, assigned_to: assignedToId, assignedTo }
                            : ticket
                    )
                );
                toggleView('ticket', 'card');
                setShowAssignModal(false);
                reset();
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            console.error('error', error);
            toast.error(error?.message || "An error occurred");
        }
    };

    useEffect(() => {
        setShowCreateProductTicket(false);
        setShowCreateTicketModal(false);
    }, [activeTab]);

    return (
        <>
            <div className="container-fluid">
                <div className="card row">
                    <div className="card-header">
                        <div className="card-title">
                            <div className="row align-items-end">
                                <div className="col">
                                    <h2 className="header-title">{company}</h2>
                                </div>
                                <div className="col-auto">
                                    {activeTab === "premium" ? (
                                        planId ? (
                                            tickets?.length < plan?.map(plan => plan.no_of_tickets) ? (
                                                <button className="btn btn-primary btn-sm" onClick={handleCreate}>
                                                    Create Ticket
                                                </button>
                                            ) : (
                                                <button className="text-white btn btn-warning btn-sm">
                                                    You have reached the ticket limit for your plan. Please upgrade your plan.
                                                </button>
                                            )
                                        ) : (
                                            <button className="text-white btn btn-danger btn-sm">
                                                Please purchase a subscription to create tickets.
                                            </button>
                                        )
                                    ) : (
                                        <button className="btn btn-primary btn-sm" onClick={handleCreate}>
                                            Create Ticket
                                        </button>
                                    )}

                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card-body">
                        <ul className='nav nav-tabs nav-tabs-sm nav-justified'>
                            <li className="nav-item">
                                <button className={`nav-link ${activeTab === 'basic' ? 'active text-primary' : ''}`}
                                    style={{ padding: '0.3rem 0.6rem' }}
                                    onClick={() => setActiveTab('basic')}
                                >Basic Support</button>
                            </li>
                            <li className="nav-item">
                                <button className={`nav-link ${activeTab === 'premium' ? 'active text-primary' : ''}`}
                                    style={{ padding: '0.3rem 0.6rem' }}
                                    onClick={() => setActiveTab('premium')}
                                >Premium Support</button>
                            </li>
                        </ul>
                        <div className="list-group list-group-flush list-group-activity my-n3">
                            <div className="list-group-item">
                                <div className="row">
                                    <div className="table-responsive">
                                        {activeTab === 'premium' ? (
                                            <table className="table table-sm table-hover table-nowrap card-table">
                                                <thead>
                                                    <tr>
                                                        <th scope='row'>#</th>
                                                        <th>Ticket No</th>
                                                        <th>Plan Name</th>
                                                        <th>Title</th>
                                                        <th>Checklist</th>
                                                        <th>Assign To</th>
                                                        <th>Priority</th>
                                                        <th>Status</th>
                                                        <th>Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {tickets.length > 0 ? (
                                                        tickets.map((row, index) => (
                                                            <tr key={row?.id}>
                                                                <td> {index + 1} </td>
                                                                <td><Link to={`/tickets/${row?.id}/premium`}>{row?.ticket_no || 'N/A'}</Link></td>
                                                                <td>{row?.subscription?.plan?.name || 'No Plan Name'}</td>
                                                                <td>{row?.title || 'No Title'}</td>
                                                                <td>{row?.checkList?.name || 'N/A'}</td>
                                                                <td>{row?.assignedTo?.name || 'Unassigned'}</td>
                                                                <td>
                                                                    <span
                                                                        className={`editable-field badge ${priorityClasses[row?.priority]}`}
                                                                        onClick={() => handleColumnChange(row, 'priority')}
                                                                    >
                                                                        {row?.priority?.charAt(0).toUpperCase() + row?.priority.slice(1) || 'N/A'}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    <span
                                                                        className={`editable-field badge ${statusClasses[row?.status]}`}
                                                                        onClick={() => handleColumnChange(row, 'status')}
                                                                    >
                                                                        {row?.status?.charAt(0).toUpperCase() + row?.status.slice(1) || 'N/A'}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    <Link to="#" onClick={() => handleEdit(row?.id)}><BsPencil title='Edit' /></Link> |
                                                                    <Link to="#" onClick={() => handleDelete(row?.id)}><BsFillTrashFill title='Delete' /></Link> |
                                                                    <Link to="#" onClick={() => handleAssign(row?.id)}><BsBookmarksFill title='Assign' /></Link>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="9" className="text-center">No tickets available</td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        ) : (
                                            <ListProductTicket
                                                customerId={customerId}
                                                handleSubmit={handleSubmit}
                                                control={control}
                                                errors={errors}
                                                onSubmitAssign={onSubmitAssign}
                                                onSubmit={onSubmit}
                                                usersList={usersList}
                                                tickets={tickets}
                                                reset={reset}
                                                handleColumnChange={handleColumnChange}
                                                handleClose={handleClose}
                                                showEditModal={showEditModal}
                                                setShowEditTicketModal={setShowEditTicketModal}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />

            {/* Modals */}
            {showEditTicketModal && (
                <EditTicketModal
                    show={showEditTicketModal}
                    handleSubmit={handleSubmit}
                    handleClose={handleClose}
                    onSubmit={onSubmit}
                    id={ticketId}
                    control={control}
                    errors={errors}
                    options={columnType === 'priority' ? priorityOptions : statusOptions}
                    type={columnType}
                />
            )}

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

            {showCreateTicketModal && (
                <CreatePlanTicketModal
                    show={showCreateTicketModal}
                    handleClose={handleClose}
                    onTicketSubmit={onTicketSubmit}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    planData={plan}
                />
            )}

            {showEditModal && (
                <EditTicketDetailsModal
                    show={showEditModal}
                    handleClose={handleClose}
                    handleUpdate={handleUpdate}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    planData={plan}
                    usersList={usersList}
                />
            )}

            {showAssignModal && (
                <Assign
                    show={showAssignModal}
                    handleClose={handleClose}
                    onSubmit={onSubmitAssign}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    planData={plan}
                    AssigneeList={usersList}
                />
            )}
            {showCreateProductTicket && (
                <CreateProductTicket
                    show={showCreateProductTicket}
                    customerId={customerId}
                    priorityOptions={priorityOptions}
                    statusOptions={statusOptions}
                    handleClose={handleClose}
                    handleSubmit={handleSubmit}
                    register={register}
                    control={control}
                    onProductTicketSubmit={onTicketSubmit}
                    // onTicketSubmit={onTicketSubmit}
                    productOptions={productOptions}
                    setShowCreateTicketModal={setShowCreateTicketModal}
                />
            )}
        </>
    );
};
