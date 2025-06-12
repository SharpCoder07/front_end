import React from 'react'
import { Link } from 'react-router-dom'
import { statusClasses, priorityClasses } from '../../../../utils/OptionUtils';
import { BsPencil  } from "react-icons/bs";
import { TbTrash, TbUserFilled } from "react-icons/tb";



const ListSubscriptionTicket2 = ({ tickets, handleColumnChange, setColumnType, setShowPriorityStatusModal, handleAssign, handleDeleteClick, handleEditClick, superAdmin }) => {
    const columnChange = (row, type) => {
        setColumnType(type);
        setShowPriorityStatusModal(true);
        handleColumnChange(row, type);
    }

    return (
        <>
            <table className="table table-sm table-hover table-nowrap card-table">
                <thead>
                    <tr>
                        <th scope='row'>#</th>
                        <th>Ticket No</th>
                        <th>Plan Name</th>
                        <th>Title</th>
                        <th>Checklist</th>
                        <th>Customer Name</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Assign To</th>
                        <th>Assign By</th>
                        <th>Created By</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {tickets?.length > 0 ? (
                        tickets?.map((row, index) => (
                            <tr key={index}>
                                <td> {index + 1} </td>
                                <td><Link to={`/tickets/${row?.id}/premium`}>{row?.ticket_no || 'N/A'}</Link></td>
                                <td>{row?.subscription?.plan?.name || 'N/A'}</td>
                                <td>{row?.title || 'No Title'}</td>
                                <td>{row?.checklist?.name || 'N/A'}</td>
                                <td>{row?.subscription?.customer?.company || 'N/A'}</td>
                                <td>
                                    <span
                                        className={`editable-field badge ${priorityClasses[row?.priority]}`}
                                        onClick={() => columnChange(row, 'priority')}
                                    >
                                        {row?.priority?.charAt(0).toUpperCase() + row?.priority.slice(1) || 'N/A'}
                                    </span>
                                </td>
                                <td>
                                    <span
                                        className={`editable-field badge ${statusClasses[row?.status]}`}
                                        onClick={() => columnChange(row, 'status')}
                                    >
                                        {row?.status?.charAt(0).toUpperCase() + row?.status.slice(1) || 'N/A'}
                                    </span>
                                </td>
                                <td>{row?.assignedTo?.name || 'Unassigned'}</td>
                                <td>{row?.assignedBy?.name || '--'}</td>
                                <td>{row?.createdBy?.name || '--'}</td>
                                <td className='p-0'>
                                    <Link to="#" onClick={() => handleEditClick(row.id)} className='me-2'><BsPencil title='Edit' /></Link>
                                    <Link to="#" onClick={() => handleDeleteClick(row?.id)} className='me-2 text-danger ms-2' ><TbTrash title='Delete' /></Link>
                                    <Link to="#" onClick={() => handleAssign(row?.id)} className='me-2'><TbUserFilled  title='Assign' size={16} /></Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="9" className="text-center">No tickets available</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </>
    )
}

export default ListSubscriptionTicket2