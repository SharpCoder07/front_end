import React, { useEffect, useState } from 'react'
import { ToastContainer } from 'react-toastify';
import  ProductTicketService  from '../../services/ProductTicketService';
import { Link } from 'react-router-dom';
import { BsPencil } from "react-icons/bs";
import { DateFormat } from '../../utils/DateFormat';

const ListDemoTicket = ({statusClasses, priorityClasses,  handleSupportColumnChange, handleSupportAssign}) => {
    const [rows, setRows] = useState([]);
    const fetchDeomoTicket = async () => {
        try {
            const response = await ProductTicketService.getAll({ filters: { type: 'demo' } });
            if (response.status === 200) {
                const data = response?.data?.data?.tickets;
                const demo = data.filter((item) => item.type === 'demo');
                setRows(demo);
                return response.data.data;
            }
        } catch (error) {
            console.error('Error fetching demo tickets:', error);
        }
    }
    useEffect(() => {
        fetchDeomoTicket();
    }, [])
    return (
        <>
            <table className="table table-sm table-nowrap">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Ticket No</th>
                        <th scope="col">Product Name</th>
                        <th scope="col">Quantity</th>
                        <th scope="col">Customer Name</th>
                        <th scope="col">Title</th>
                        <th scope="col">Assign To</th>
                        <th scope="col">Created On</th>
                        <th scope="col">Closed On</th>
                        <th scope="col">Status</th>
                        <th scope="col">Priority</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.length > 0 ? (
                                            rows.map((row, index) => (
                                                <tr key={row.id}>
                                                    <th scope="row">{index + 1}</th>
                                                    <td><Link to={`/tickets/${row.id}/basic`}>{row.ticket_no || 'N/A'}</Link></td>
                                                    <td> {row?.customerProduct?.product?.name || 'N/A'} </td>
                                                    <td>{row.customerProduct?.quantity || 'N/A'}</td>
                                                    <td>{row.customer?.company || 'N/A'}</td>
                                                    <td>{row.title || 'No Title'}</td>
                                                    <td>{row.assignedTo?.name || 'Unassigned'}</td>
                                                    <td>{DateFormat(row.createdAt || '')}</td>
                                                    <td className='text-center'>{row.status === 'closed' ? DateFormat(row.updatedAt || '') : '--'}</td>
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
                                                            <BsPencil title="Assign" />
                                                        </Link>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="10" className="text-center">No data found</td>
                                            </tr>
                                        )
                                        }
                </tbody>
            </table>
            <ToastContainer />
        </>
    )
}

export default ListDemoTicket