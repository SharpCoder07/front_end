import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from "react-toastify";
import { BsPencil, BsBookmarksFill } from 'react-icons/bs';
import SupportService from '../../../services/SupportService';
import { useForm } from 'react-hook-form';
import EditTicketModal from './modals/EditTicketModal';
import Assign from '../../../modals/Assign';
import UsersService from '../../../services/UsersService';

const ListSupportTicket = ({ customerId, priorityOptions, statusOptions }) => {
    const { formState: { errors }, control, handleSubmit, reset } = useForm();
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [columnType, setColumnType] = useState(null);
    const [showStatusPriorityModal, setShowStatusPriorityModal] = useState(false);
    const [ticketId, setTicketId] = useState('');
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [usersList, setUsersList] = useState([]);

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

    const handleColumnChange = (record, type) => {
        setTicketId(record.id)
        setColumnType(type);
        setShowStatusPriorityModal(true);
        reset({ [type]: record[type] });
    };

    const handleEdit = (rowId) => {
        console.log(`Edit row with ID: ${rowId}`);
        // Add logic for editing support tickets
    };

    useEffect(() => {
        const fetchSupportTickets = async () => {
            if (!customerId) {
                console.error('Customer ID is missing');
                return;
            }

            setLoading(true);
            try {
                const response = await SupportService.getByCustomer(customerId);
                if (response.status === 200) {
                    setRows(response?.data?.data || []);
                }
            } catch (error) {
                toast.error(error?.message || "An error occurred while fetching support tickets");
            } finally {
                setLoading(false);
            }
        };

        fetchSupportTickets();
    }, [customerId]);

    const handleAssign = async(id) => {
        console.log('id', id)
        setTicketId(id);
        try {
            const response = await UsersService.getAll();
            if (response.status === 200) {
                const data = response?.data?.data;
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

    }
    const handleClose = (id) => {
        setShowStatusPriorityModal(false);
        setShowAssignModal(false);

    }
    const onSubmit = async (data) => {
        try {
            const response = await SupportService.changeStatusOrPriority(ticketId, { data }, columnType);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setRows(prevRows => prevRows.map(row => row.id === ticketId ? { ...row, [columnType]: data[columnType] } : row));
                reset();
                setShowStatusPriorityModal(false);

            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    const onSubmitAssign = async (data) => {
        const assigned_to = data.assignee[0]?.value;
        data.assigned_to = assigned_to;
        delete data.assignee;
        try {
            const response = await SupportService.assign(ticketId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                const { assigned_to: assignedToId, assignedTo } = response?.data?.data;
                setRows(prevRows => prevRows.map(row => row.id === ticketId ? { ...row, assigned_to: assignedToId, assignedTo } : row));
                setShowAssignModal(false);
                reset();
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        }
    }
    return (
        <div>
            <table className="table table-sm table-hover table-nowrap card-table">
                <thead>
                    <tr>
                        <th>Sr No</th>
                        <th>Product Name</th>
                        <th>Description</th>
                        <th>Assign To</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="5" className="text-center">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="sr-only">Loading...</span>
                                </div>
                            </td>
                        </tr>
                    ) : rows.length > 0 ? (
                        rows.map((row, index) => (
                            <tr key={row.id}>
                                <td>{index + 1}</td>
                                <td>{row?.product?.name}</td>
                                <td>{row?.description}</td>
                                <td>{row?.assignedTo?.name || 'Unassigned'}</td>
                                <td>
                                    <span
                                        className={`editable-field badge ${statusClasses[row.status]}`}
                                        onClick={() => handleColumnChange(row, 'status')}
                                    >
                                        {row.status?.charAt(0).toUpperCase() + row.status.slice(1)}
                                    </span>
                                </td>
                                <td>
                                    <span
                                        className={`editable-field badge ${priorityClasses[row.priority]}`}
                                        onClick={() => handleColumnChange(row, 'priority')}
                                    >
                                        {row.priority?.charAt(0).toUpperCase() + row.priority.slice(1)}
                                    </span>
                                </td>
                                <td>
                                    <Link to="#" onClick={() => handleEdit(row.id)}><BsPencil title="Edit" /></Link>
                                    {' | '}
                                    <Link to="#" onClick={() => handleAssign(row.id)}><BsBookmarksFill title='Assign' /></Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">No support tickets available</td>
                        </tr>
                    )}
                </tbody>
            </table>
            <ToastContainer />
            {showStatusPriorityModal && (
                <EditTicketModal
                    show={showStatusPriorityModal}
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

            {showAssignModal && (
                <Assign
                    show={showAssignModal}
                    handleClose={handleClose}
                    onSubmit={onSubmitAssign}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    AssigneeList={usersList}
                />
            )}
        </div>
    );
};

export default ListSupportTicket;
