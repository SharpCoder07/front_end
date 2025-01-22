import React, { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import SupportService from '../../../services/SupportService'
import { Link } from 'react-router-dom'
import { priorityClasses, statusClasses } from '../../../utils/StatusPriorityUtils'
import { BsBookmarksFill } from "react-icons/bs";

const ListProductTicket = ({ customerId }) => {
    const [productTickets, setProductTickets] = useState([]);

    const fetchProductTickets = useCallback(async () => {
        try {
            const response = await SupportService.getByCustomer(customerId);
            if (response.status === 200) {
                setProductTickets(response?.data?.data);
            }
        } catch (error) {
            toast.error(error?.message || 'An error occurred.');
        }
    }, [customerId]);

    useEffect(() => {
        if (customerId) {
            fetchProductTickets()
        }
    }, [fetchProductTickets, customerId])

    const handleColumnChange = (record, type) => {
        // setTicketId(record.id);
        // setColumnType(type);
        // setShowEditTicketModal(true);
        // reset({ [type]: record[type] });
    };
    const handleAssign = (id) => {
        console.log('handleAssign', id)
    }
    return (
        <table className="table table-sm table-hover table-nowrap card-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Ticket No</th>
                    <th>Product Name</th>
                    <th>Title</th>
                    <th>Assign To</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {productTickets.length > 0 ? (
                    productTickets.map((row, index) => (
                        <tr key={row.id}>
                            <td>{ index+1 }</td>
                            <td>
                                <Link to={`/tickets/${row.id}/basic`}>
                                    {row.ticket_no}
                                </Link>
                            </td>
                            <td>{row.product?.name}</td>
                            <td>{row.title}</td>
                            <td>{row.assignedTo?.name || 'Unassigned'}</td>
                            <td>
                                <span
                                    className={`editable-field badge ${priorityClasses[row.priority]}`}
                                    onClick={() => handleColumnChange(row, 'priority')}
                                >
                                    {row.priority?.charAt(0).toUpperCase() + row.priority.slice(1)}
                                </span>
                            </td>
                            <td>
                                <span
                                    className={`editable-field badge ${statusClasses[row.status]}`}
                                    onClick={() => handleColumnChange(row, 'status')}
                                >
                                    {row.status?.charAt(0).toUpperCase() + row.status.slice(1)}
                                </span>
                            </td>
                            <td>
                                <Link to="#" onClick={() => handleAssign(row.id)}><BsBookmarksFill title='Assign' /></Link>
                            </td>
                        </tr>
                    ))
                ): (
                    <tr>
                        <td colSpan="8" className='text-center'>No Records Available</td>
                    </tr>
                )}
            </tbody>
        </table>
    )
}

export default ListProductTicket