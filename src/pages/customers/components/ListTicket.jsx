import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BsFillTrashFill } from "react-icons/bs";
import { FaEye } from "react-icons/fa";
import EditTicketModal from './modals/EditTicketModal';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from "react-toastify";
import TicketService from '../../../services/TicketService';
import ConfirmModal from '../../../modals/ConfirmModal';
import CreateTicketModal from './modals/CreateTicketModal';
import EditTicketDetailsModal from './modals/EditTicketDetailsModal';
import PlanService from '../../../services/PlanService';

export const ListTicket = (props) => {
    const { formState: { errors }, control, handleSubmit, reset } = useForm();
    const [showEditTicketModal, setShowEditTicketModal] = useState(false);
    const [showconfirmModal, setShowConfirmModal] = useState(false);
    const [showCreateTicketModal, setShowCreateTicketModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [ticketId, setTicketId] = useState(null);
    const [columnType, setColumnType] = useState(null);
    const [tickets, setTickets] = useState(props.tickets || []);
    const [plan, setPlan] = useState(null);
    const planId = props.subscriptions[0].plan.id;
    const statusClasses = {
        open: 'bg-danger',
        disputed: 'bg-warning',
        reopened: 'bg-primary',
        closed: 'bg-success',
    };
    const priorityClasses = {
        high: 'bg-danger',
        medium: 'bg-warning',
        low: 'bg-primary',
        urgent: 'bg-danger',
    }
    const priorityOptions = [
        { value: 'high', label: 'High' },
        { value: 'medium', label: 'Medium' },
        { value: 'low', label: 'Low' },
        { value: 'urgent', label: 'Urgent' },
    ]
    const statusOptions = [
        { value: 'open', label: 'Open' },
        { value: 'disputed', label: 'Disputed' },
        { value: 'reopened', label: 'Reopened' },
        { value: 'closed', label: 'Closed' },
    ]
    const handleEdit = async (id) => {
        try {
            setTicketId(id);
            const response = await TicketService.get(id);
            console.log(response.data.data);
            if (response.status === 200) {
                reset(response?.data?.data);
                setShowEditModal(true);
                // setTickets((prevTickets) => [...prevTickets, response.data]);
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    const handleDelete = (id) => {
        setTicketId(id);
        setShowConfirmModal(true);
    }
    const deleteTicket = async (ticketId) => {
        if (!ticketId) return;
        try {
            const response = await TicketService.delete(ticketId);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setShowConfirmModal(false);
                setTickets((prevTickets) => prevTickets.filter((ticket) => ticket.id !== ticketId));
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    const handleChangePriority = (record) => {
        setTicketId(record.id);
        setShowEditTicketModal(true);
        setColumnType('priority');
        setTimeout(() => reset({ priority: record.priority }), 0);

    }
    const handleChangeStatus = (record) => {
        setTicketId(record.id);
        setShowEditTicketModal(true);
        setColumnType('status');
        setTimeout(() => reset({ status: record.status }), 0);

    }
    const handleClose = () => {
        setShowEditTicketModal(false);
        setShowConfirmModal(false);
        setShowCreateTicketModal(false);
        setShowEditModal(false);
    }
    const handleCreate = () => {
        setShowCreateTicketModal(true);
    }
    const onSubmit = async (data) => {
        try {
            const response = await TicketService.changeStatusOrPriority(ticketId, { data }, columnType);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setShowEditTicketModal(false);

                setTickets((prevTickets) =>
                    prevTickets.map((ticket) =>
                        ticket.id === ticketId
                            ? { ...ticket, [columnType]: data[columnType] }
                            : ticket
                    )
                );
                reset();
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    const fetchCustomerPlans = async () => {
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
    }
    useEffect(() => {
        fetchCustomerPlans();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleCreateTicket = async (data) => {
        try {
            const customerId = props.customerId;
            data.customer_id = customerId;
            data.plan_id = planId;
            const response = await TicketService.create({ data });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                setShowCreateTicketModal(false);
                setTickets((prevTickets) => [...prevTickets, response?.data?.data]);
                reset();
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    const handleUpdate = async (data) => {
        const customerId = props.customerId;
        data.customer_id = customerId;
        data.plan_id = planId;
        try {
            const response = await TicketService.update(ticketId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setShowEditModal(false);
                setTickets((prevTickets) =>
                    prevTickets.map((ticket) =>
                        ticket.id === ticketId ? { ...ticket, ...data } : ticket
                    )
                );
                reset();
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }

    return (
        <>
            <div className="container-fluid">
                <div className="card row">
                    <div className="card-header">
                        <div className="card-title">
                            <div className="row align-items-end">
                                <div className="col">
                                    <h2 className="header-title">
                                        {props?.company}
                                    </h2>
                                </div>
                                <div className="col-auto">
                                    <button onClick={() => handleCreate()} className="btn btn-primary btn-sm">
                                        Create Ticket
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card-body">
                        <div className="list-group list-group-flush list-group-activity my-n3">
                            {/* Example static content */}
                            <div className="list-group-item">
                                <div className="row">
                                    <div className="table-responsive">
                                        <table className="table table-sm table-hover table-nowrap card-table">
                                            <thead>
                                                <tr>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Plan Name</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Description</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Checklist</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Priority</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Status</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Action</Link>
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="list fs-base">
                                                {tickets && tickets.length > 0 ? (
                                                    tickets.map((row) => (
                                                        <tr key={row.id}>
                                                            <td>
                                                                <Link to="#" onClick={() => handleEdit(row)}>
                                                                    <span className="tables-company text-reset">{row.plan?.name}</span>
                                                                </Link>
                                                            </td>
                                                            <td>
                                                                <span className="tables-description">{row.description}</span>
                                                            </td>
                                                            <td>
                                                                <span className="tables-checklist_name">{row.checkList?.name}</span>
                                                            </td>
                                                            <td>
                                                                <span
                                                                    className={`tables-priority editable-field badge ${priorityClasses[row?.priority] || 'bg-secondary'}`}
                                                                    onClick={() => handleChangePriority(row)}
                                                                    title='Change Priority'
                                                                >
                                                                    {row?.priority?.charAt(0).toUpperCase() + row?.priority?.slice(1)}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <span
                                                                    className={`tables-status editable-field badge ${statusClasses[row?.status] || 'bg-secondary'}`}
                                                                    onClick={() => handleChangeStatus(row)}
                                                                    title='Change Status'
                                                                >
                                                                    {row?.status?.charAt(0).toUpperCase() + row?.status?.slice(1)}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <Link to="" onClick={() => handleEdit(row.id)}>
                                                                    <FaEye />
                                                                </Link>{" "}
                                                                |{" "}
                                                                <Link to="" onClick={() => handleDelete(row.id)}>
                                                                    <BsFillTrashFill />
                                                                </Link>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="6" className="text-center">
                                                            No tickets available
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>

                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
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
                    type={columnType} />
            )
            }
            {showconfirmModal && (
                <ConfirmModal show={showconfirmModal}
                    onCancel={handleClose}
                    onConfirm={deleteTicket}
                    id={ticketId}
                    heading="Delete Ticket"
                    content="Are you sure you want to delete this ticket?"
                />
            )
            }
            {showCreateTicketModal && (
                <CreateTicketModal show={showCreateTicketModal}
                    handleClose={handleClose}
                    handleCreateTicket={handleCreateTicket}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    planData={plan}
                />
            )
            }
            {showEditModal && (
                <EditTicketDetailsModal show={showEditModal}
                    handleClose={handleClose}
                    handleUpdate={handleUpdate}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    planData={plan}
                />
            )
            }
        </>
    )
}
