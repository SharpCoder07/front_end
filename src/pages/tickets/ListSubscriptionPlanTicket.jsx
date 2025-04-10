import React, { useState, useCallback } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import { BsBookmarksFill } from 'react-icons/bs';

const ListSubscriptionPlanTicket = ({ handleColumnChange, handleAssign, rows = [], statusClasses = {}, priorityClasses = {}
}) => {
    const [loading, setLoading] = useState(false);

    const handleSubscriptionColumnChange = useCallback((row, type) => {
        setLoading(true);
        handleColumnChange(row.id, type, 'subscription');
        setLoading(false);
        toast.success('Column changed successfully!');
    }, [handleColumnChange]);

    const handleSubscriptionAssign = useCallback((id) => {
        setLoading(true);
        handleAssign(id, 'subscription');
        setLoading(false);
        toast.success('Assigned successfully!');
    }, [handleAssign]);

    const renderRow = (row, index) => (
        <tr key={row.id || index}>
            <th scope="row">{index + 1}</th>
            <td><Link to={`/tickets/${row.id}/premium`}>{row.ticket_no || 'N/A'}</Link></td>
            <td>{row?.subscription?.plan?.name || 'N/A'}</td>
            <td>{row?.subscription?.customer?.company || 'N/A'}</td>
            <td>{row.title || 'No Title'}</td>
            <td>{row.assignedTo?.name || 'Unassigned'}</td>
            <td>
                <span
                    className={`editable-field badge ${statusClasses[row.status] || ''}`}
                    onClick={() => handleSubscriptionColumnChange(row, 'status')}
                >
                    {row.status ? row.status.charAt(0).toUpperCase() + row.status.slice(1) : 'N/A'}
                </span>
            </td>
            <td>
                <span
                    className={`editable-field badge ${priorityClasses[row.priority] || ''}`}
                    onClick={() => handleSubscriptionColumnChange(row, 'priority')}
                >
                    {row.priority ? row.priority.charAt(0).toUpperCase() + row.priority.slice(1) : 'N/A'}
                </span>
            </td>
            <td>
                <Link to="#" onClick={() => handleSubscriptionAssign(row.id)}>
                    <BsBookmarksFill title="Assign" />
                </Link>
            </td>
        </tr>
    );

    return (
        <>
            <table className="table table-sm table-nowrap">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope='col'>Ticket No</th>
                        <th scope="col">Plan Name</th>
                        <th scope="col">Customer Name</th>
                        <th scope="col">Title</th>
                        <th scope="col">Assign To</th>
                        <th scope="col">Status</th>
                        <th scope="col">Priority</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="8" className="text-center">Loading...</td>
                        </tr>
                    ) : rows.length > 0 ? (
                        rows.map(renderRow)
                    ) : (
                        <tr>
                            <td colSpan="8" className="text-center">No data found</td>
                        </tr>
                    )}
                </tbody>
            </table>
            <ToastContainer />
        </>
    );
};

export default ListSubscriptionPlanTicket;
