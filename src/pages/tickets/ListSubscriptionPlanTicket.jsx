import React, { useState, useEffect } from 'react'
import TicketService from '../../services/TicketService';
import { toast, ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import { BsBookmarksFill } from 'react-icons/bs';

const ListSubscriptionPlanTicket = (props) => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchSubscriptionPlanTicketList = async () => {
        setLoading(true);
        try {
            const response = await TicketService.getAll();
            if (response.status === 200) {
                setLoading(false);
                setRows(response?.data?.data || []);
            }
        } catch (error) {
            setLoading(false);
            toast.error(error?.message || "An error occurred");
        }
    };

    useEffect(() => {
        fetchSubscriptionPlanTicketList();
    }, []);

    const handleColumnChange = () => {
        console.log('handleColumnChange');
    }

    const handleAssign = (id) => {
        props.handleAssign(id, 'subscription');
    };

    return (
        <>
            <table className="table table-sm table-nowrap">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Plan Name</th>
                        <th scope="col">Customer Name</th>
                        <th scope="col">Description</th>
                        <th scope="col">Assign To</th>
                        <th scope="col">Status</th>
                        <th scope="col">Priority</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {loading && <tr><td colSpan="7" className="text-center">Loading...</td></tr>}
                    {rows.length > 0 ? (
                        rows.map((row, index) => (
                            <tr key={index}>
                                <th scope="row">{index + 1}</th>
                                <td>{row.plan?.name}</td>
                                <td>{row.customer?.company}</td>
                                <td>{row.description}</td>
                                <td>{row.assignedTo?.name || 'Unassigned'}</td>
                                <td>
                                    <span
                                        className={`editable-field badge ${props.statusClasses[row.status]}`}
                                        onClick={() => handleColumnChange(row, 'status')}
                                    >
                                        {row.status?.charAt(0).toUpperCase() + row.status.slice(1)}
                                    </span>
                                </td>
                                <td>
                                    <span
                                        className={`editable-field badge ${props.priorityClasses[row.priority]}`}
                                        onClick={() => handleColumnChange(row, 'priority')}
                                    >
                                        {row.priority?.charAt(0).toUpperCase() + row.priority.slice(1)}
                                    </span>
                                </td>
                                <td>
                                    <Link to="#" onClick={() => handleAssign(row.id)}><BsBookmarksFill title="Assign" /></Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">No data found</td>
                        </tr>
                    )}

                </tbody>
            </table>
            <ToastContainer />
        </>
    )
}

export default ListSubscriptionPlanTicket
