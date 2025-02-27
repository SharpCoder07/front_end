import React, { useState, useEffect, useCallback } from 'react';
import { toast, ToastContainer } from "react-toastify";
import ProductTicketService from '../../services/ProductTicketService';
import { Link } from 'react-router-dom';
import { BsBookmarksFill } from 'react-icons/bs';

const ListSupportTicket = ({ handleColumnChange, handleAssign, rows = [], setRows, statusClasses = {}, priorityClasses = {} }) => {
    const [loading, setLoading] = useState(false);

    const fetchSupportTicketList = useCallback(async () => {
        setLoading(true);
        try {
            const response = await ProductTicketService.getAll();
            if (response.status === 200) {
                setRows(response?.data?.data || []);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    }, [setRows]);

    useEffect(() => {
        fetchSupportTicketList();
    }, [fetchSupportTicketList]);

    const handleSupportColumnChange = useCallback((row, type) => {
        handleColumnChange(row.id, type, 'support');
    }, [handleColumnChange]);

    const handleSupportAssign = useCallback((id) => {
        handleAssign(id, 'support');
    }, [handleAssign]);

    return (
        <>
            <table className="table table-sm table-nowrap">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Ticket No</th>
                        <th scope="col">Product Name</th>
                        <th scope="col">Customer Name</th>
                        <th scope="col">Title</th>
                        <th scope="col">Assign To</th>
                        <th scope="col">Status</th>
                        <th scope="col">Priority</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {loading && (
                        <tr>
                            <td colSpan="8" className="text-center">Loading...</td>
                        </tr>
                    )}
                    {!loading && rows.length > 0 ? (
                        rows.map((row, index) => (
                            <tr key={row.id}>
                                <th scope="row">{index + 1}</th>
                                <td><Link to={`/tickets/${row.id}/basic`}>{row.ticket_no || 'N/A'}</Link></td>
                                <td>{row.product?.name || 'N/A'}</td>
                                <td>{row.customer?.company || 'N/A'}</td>
                                <td>{row.title || 'No Title'}</td>
                                <td>{row.assignedTo?.name || 'Unassigned'}</td>
                                <td>
                                    <span
                                        className={`editable-field badge ${statusClasses[row.status] || ''}`}
                                        onClick={() => handleSupportColumnChange(row, 'status')}
                                    >
                                        {row.status?.charAt(0).toUpperCase() + row.status.slice(1) || 'N/A'}
                                    </span>
                                </td>
                                <td>
                                    <span
                                        className={`editable-field badge ${priorityClasses[row.priority] || ''}`}
                                        onClick={() => handleSupportColumnChange(row, 'priority')}
                                    >
                                        {row.priority?.charAt(0).toUpperCase() + row.priority.slice(1) || 'N/A'}
                                    </span>
                                </td>
                                <td>
                                    <Link to="#" onClick={() => handleSupportAssign(row.id)}>
                                        <BsBookmarksFill title="Assign" />
                                    </Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        !loading && (
                            <tr>
                                <td colSpan="8" className="text-center">No data found</td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
            <ToastContainer />
        </>
    );
};

export default ListSupportTicket;
