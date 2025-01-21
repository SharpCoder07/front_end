import React, { useEffect, useState } from 'react';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import PageHeader from '../../components/PageHeader';
import { useParams } from 'react-router-dom';
import TicketService from '../../services/TicketService';
import SupportService from '../../services/SupportService';
import RecentActivity from '../../components/RecentActivity';
import ReplyService from '../../services/ReplyService';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';
import { statusClasses, priorityClasses, priorityOptions, statusOptions } from '../../utils/StatusPriorityUtils';
import Assign from '../../modals/Assign';
import EditTicketModal from '../customers/components/modals/EditTicketModal';
import UsersService from '../../services/UsersService';


const ViewTicket = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const { id, service } = useParams();
    const [ticket, setTicket] = useState([]);
    const type = service === 'basic' ? 'product_tickets' : 'plan_tickets';
    const [comments, setComments] = useState([]);
    const { user } = useAuth();
    const [showStatusPriorityModal, setShowStatusPriorityModal] = useState(false);
    const [ticketId, setTicketId] = useState(null);
    const [columnType, setColumnType] = useState(null);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const statusPriorityForm = useForm();
    const assignForm = useForm();
    const [usersList, setUsersList] = useState([]);

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const selectedService = service === 'basic' ? SupportService : TicketService;
                const response = await selectedService.get(id);

                if (response.status === 200) {
                    setTicket(response?.data?.data);
                } else {
                    console.error('Unexpected response:', response);
                }
            } catch (error) {
                console.error('Error fetching ticket:', error.message);
            }
        };

        if (id && service) {
            fetchTicket();
        }
    }, [id, service]);

    useEffect(() => {
        const getByTicketId = async () => {
            try {
                const response = await ReplyService.getByTicketId(id, 'product');
                if (response.status === 200) {
                    setComments(response?.data?.data);
                } else {
                    console.error('Unexpected response:', response);
                }
            } catch (error) {
                console.error('Error fetching replies:', error.message);
            }
        };

        if (id) {
            getByTicketId();
        }
    }, [id]);

    const onSubmit = async (data) => {
        try {
            data.ticket_id = id;
            data.ticket_type = 'product';
            data.replier_type = user?.guard || 'user';
            data.replier_id = user.id;
            const response = await ReplyService.create({ data });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                setComments([...comments, response?.data?.data]);
                reset();
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };
    const handleColumnChange = (record, type) => {
        setTicketId(record.id);
        setColumnType(type);
        setShowStatusPriorityModal(true);
        reset({ [type]: record[type] });
    };

    const handleAssign = async (id) => {
        setTicketId(id);
        try {
            const response = await UsersService.getAll();
            if (response.status === 200) {
                const data = response?.data?.data || [];
                const formattedUsers = data.map(user => ({
                    value: user.id,
                    label: user.name,
                }));
                setUsersList(formattedUsers);
                setShowAssignModal(true);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };

    const onStatusPrioritySubmit = async (data) => {
        try {
            const selectedService = service === 'basic' ? SupportService : TicketService;
            const response = await selectedService.changeStatusOrPriority(ticketId, { data }, columnType);
            if (response.status === 200) {
                toast.success(response.data.message);
                setTicket((prevTicket) => ({
                    ...prevTicket,
                    [columnType]: data[columnType],
                }));
                setShowStatusPriorityModal(false);
                reset();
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
            const selectedService = service === 'basic' ? SupportService : TicketService;
            const response = await selectedService.assign(ticketId, { data });
            if (response.status === 200) {
                const resData = response?.data?.data;
                toast.success(response?.data?.message);
                setTicket((prevTicket) => ({
                    ...prevTicket,
                    assigned_to: resData.assigned_to,
                    assignedTo: { name: resData.assignedTo?.name },
                }))
                setShowAssignModal(false);
                reset();
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };

    const handleClose = () => {
        setShowStatusPriorityModal(false);
        setShowAssignModal(false);
    };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title="Tickets" />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="View Ticket"
                                button_label1="Back"
                                link_to1="/tickets"
                                button_disabled=""
                                className="btn btn-primary"
                            />
                        </div>
                        <div className="tab-content">
                            <div
                                className="tab-pane fade show active"
                                id="contactsListPane"
                                role="tabpanel"
                                aria-labelledby="contactsListTab"
                            >
                                <div className="card">
                                    <div className="card-header">
                                        <div className="row align-items-center">
                                            <div className="col d-flex justify-content-between align-items-center">
                                                <h3>{ticket.title} - ({ticket.ticket_no})</h3>
                                                <div className="d-flex">
                                                    <div className="me-4">
                                                        <strong>Status:</strong>
                                                        <span
                                                            className={`editable-field badge ${statusClasses[ticket.status] || ''}`}
                                                            onClick={() => handleColumnChange(ticket, 'status')}
                                                        >
                                                            {ticket.status?.toUpperCase() || 'N/A'}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <strong>Priority:</strong>
                                                        <span
                                                            className={`editable-field badge ${priorityClasses[ticket.priority] || ''}`}
                                                            onClick={() => handleColumnChange(ticket, 'priority')}
                                                        >
                                                            {ticket.priority?.toUpperCase() || 'N/A'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-12 col-md-12 col-lg-8 mb-4">
                                                <div className="card p-4">
                                                    <div className="row">
                                                        <div className="col-6">
                                                            <div className="form-group d-flex justify-content-between mb-3">
                                                                <label className="form-label">Product Name:</label>
                                                                <span>{ticket.product?.name || 'N/A'}</span>
                                                            </div>
                                                            <div className="form-group d-flex justify-content-between mb-3" >
                                                                <label className="form-label">Assigned To:</label>
                                                                <span className='text-capitalize badge bg-info editable-field' onClick={() => handleAssign(ticket.id)}>{ticket.assignedTo?.name || 'Assign Now'}</span>
                                                            </div>
                                                            <div className="form-group d-flex justify-content-between mb-3">
                                                                <label className="form-label">Description:</label>
                                                                <span>{ticket.description}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="card mt-4">
                                                    {/* <div className="card-header">
                                                            <h5>Reply</h5>
                                                        </div> */}
                                                    <div className="card-body">
                                                        <div className="mt-4">
                                                            {comments?.length > 0 ? (
                                                                comments.map((comment, index) => (
                                                                    <div key={index} className="comment mb-3">
                                                                        <div className="d-flex justify-content">
                                                                            <span className="fw-bold me-2">{comment.replier?.name}:</span>
                                                                            <span className="me-2 small">{comment.reply}</span>
                                                                            <small className="text-muted">{new Date(comment.createdAt).toLocaleString()}</small>
                                                                        </div>
                                                                    </div>
                                                                ))
                                                            ) : (
                                                                <p>No replies yet.</p>
                                                            )}
                                                        </div>
                                                        <div className="form-group position-relative">
                                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                                <textarea
                                                                    {...register('reply', { required: true, maxLength: 255 })}
                                                                    className="form-control"
                                                                    name='reply'
                                                                    data-autosize
                                                                    rows="1"
                                                                    placeholder="Add a reply"
                                                                    style={{ paddingRight: '60px', paddingBottom: '30px' }}
                                                                ></textarea>
                                                                {errors.reply && (
                                                                    <small className="text-danger">Reply is required</small>
                                                                )}

                                                                {/* Icons Positioned Inside the Textarea */}
                                                                <div className="position-absolute d-flex justify-content-end" style={{ bottom: '10px', right: '10px' }}>
                                                                    {/* Paperclip Icon */}
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-light btn-sm me-2"
                                                                        title="Attach File"
                                                                        onClick={() => console.log('File button clicked')}
                                                                    >
                                                                        <i className="fe fe-paperclip"></i>
                                                                    </button>

                                                                    {/* Reply Button */}
                                                                    <button type="submit" className="btn btn-primary btn-sm" title="Submit Reply">
                                                                        Reply
                                                                    </button>
                                                                </div>
                                                            </form>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-12 col-lg-4 mb-4">
                                                <RecentActivity type={type} />
                                            </div>
                                        </div>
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
                    handleSubmit={assignForm.handleSubmit}
                    onSubmit={onAssignSubmit}
                    AssigneeList={usersList}
                    control={assignForm.control}
                    errors={assignForm.formState.errors}
                />
            )}

            {showStatusPriorityModal && (
                <EditTicketModal
                    show={showStatusPriorityModal}
                    handleSubmit={statusPriorityForm.handleSubmit}
                    handleClose={handleClose}
                    onSubmit={onStatusPrioritySubmit}
                    id={ticketId}
                    control={statusPriorityForm.control}
                    errors={statusPriorityForm.formState.errors}
                    options={columnType === 'priority' ? priorityOptions : statusOptions}
                    type={columnType}
                />
            )}
        </>
    );
}

export default ViewTicket;
