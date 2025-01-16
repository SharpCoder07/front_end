import React, { useState } from 'react'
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
import TicketService from '../../services/TicketService';
import SupportService from '../../services/SupportService';

const Tickets = () => {
    const { formState: { errors }, control, handleSubmit, reset } = useForm();
    const [activeTab, setActiveTab] = useState('support');
    const [showStatusPriorityModal, setShowStatusPriorityModal] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [usersList, setUsersList] = useState([]);
    const [ticketId, setTicketId] = useState(null);
    const [columnType, setColumnType] = useState(null);
    const [type, setType] = useState(null);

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
    };

    const priorityOptions = [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' },
    ];
    const statusOptions = [
        { value: 'open', label: 'Open' },
        { value: 'closed', label: 'Closed' },
        { value: 'disputed', label: 'Disputed' },
        { value: 'reopened', label: 'Reopened' },
    ];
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
                    label: user.name,
                }));
                console.log(formattedUsers)
                setUsersList(formattedUsers);
                setShowAssignModal(true);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };

    const onAssignSubmit = async(data) => {
        try {
            const assignedTo = data.assignee[0]?.value;
            data.assigned_to = assignedTo;
            delete data?.assignee;
            if (type === 'support') {
                const response = await SupportService.assign(ticketId, { data });
                if (response.status === 200) {
                    toast.success(response?.data?.message);
                    setShowAssignModal(false);
                    reset();
                }
            }
            if (type === 'subscription') {
                const response = await TicketService.assign(ticketId, { data });
                if (response.status === 200) {
                    toast.success(response?.data?.message);
                    setShowAssignModal(false);
                    reset();
                }
            }
            console.log('onAssignSubmit', data);
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    };
    const handleStatusPriority = (id, type) => {
        setTicketId(id);
        setColumnType(type);
        setShowStatusPriorityModal(true);
    }
    const onStatusPrioritySubmit = (data) => {
        console.log('onStatusPrioritySubmit', data);
    };
    const handleColumnChange = (record, type) => {
        setTicketId(record.id);
        setColumnType(type);
        setShowStatusPriorityModal(true);
        reset({ [type]: record[type] });
    };
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Tickets' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Tickets" button_label="Add New" link_to="create" className="btn btn-primary" />
                        </div>
                        <div className="tab-content">
                            <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                <div className="card">
                                    <div className="card-header">
                                        <div className="row align-items-center">
                                            <div className="col">
                                                <ul className="nav nav-tabs nav-tabs-sm">
                                                    <li className="nav-item">
                                                        <button
                                                            className={`nav-link ${activeTab === 'support' ? 'active' : ''}`}
                                                            onClick={() => setActiveTab('support')}
                                                        >
                                                            Support Tickets
                                                        </button>
                                                    </li>
                                                    <li className="nav-item">
                                                        <button
                                                            className={`nav-link ${activeTab === 'subscription' ? 'active' : ''}`}
                                                            onClick={() => setActiveTab('subscription')}
                                                        >
                                                            Subscription Tickets
                                                        </button>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="col-auto">
                                                <div className="dropdown">
                                                    <button
                                                        className="btn btn-sm btn-white"
                                                        type="button"
                                                        data-bs-toggle="dropdown"
                                                        data-bs-auto-close="outside"
                                                        aria-haspopup="true"
                                                        aria-expanded="false"
                                                    >
                                                        <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                                                    </button>
                                                    <ul className="dropdown-menu">
                                                        <li>
                                                            <a className="dropdown-item" href="/page1">Option 1</a>
                                                        </li>
                                                        <li>
                                                            <a className="dropdown-item" href="/page2">Option 2</a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="table-responsive">
                                        {activeTab === 'support' &&
                                            <ListSupportTicket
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
        </>
    )
}

export default Tickets
