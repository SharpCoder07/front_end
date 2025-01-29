import React, { useState, useEffect, useCallback } from 'react';
import SubscriptionTicketService from '../../services/SubscriptionTicketService';
import { toast, ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import { BsBookmarksFill } from 'react-icons/bs';

const ListSubscriptionPlanTicket = ({
    handleColumnChange,
    handleAssign,
    rows = [],
    setRows,
    statusClasses = {},
    priorityClasses = {}
}) => {
    const [loading, setLoading] = useState(false);

    const fetchSubscriptionPlanTicketList = useCallback(async () => {
        setLoading(true);
        try {
            const response = await SubscriptionTicketService.getAll();
            if (response.status === 200) {
                setRows(response?.data?.data || []);
            } else {
                toast.error("Failed to fetch subscription plan tickets");
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred while fetching tickets");
        } finally {
            setLoading(false);
        }
    }, [setRows]);

    useEffect(() => {
        fetchSubscriptionPlanTicketList();
    }, [fetchSubscriptionPlanTicketList]);

    const handleSubscriptionColumnChange = useCallback((row, type) => {
        handleColumnChange(row.id, type, 'subscription');
    }, [handleColumnChange]);

    const handleSubscriptionAssign = useCallback((id) => {
        handleAssign(id, 'subscription');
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
