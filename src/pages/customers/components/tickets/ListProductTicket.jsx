import { Link } from 'react-router-dom'
import { priorityClasses, statusClasses } from '../../../../utils/OptionUtils'
import { TbTrash, TbUserFilled  } from 'react-icons/tb';
// import { BsPencil } from 'react-icons/bs';


const ListProductTicket = ({ handleAssign, tickets, handleColumnChange, setColumnType, setShowPriorityStatusModal, handleDeleteClick, superAdmin, handleEditClick }) => {
    const columnChange = (record, type) => {
        setColumnType(type);
        setShowPriorityStatusModal(true);
        handleColumnChange(record, type);
    };

    return (
        <>
            <table className="table table-sm table-hover table-nowrap card-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Ticket No</th>
                        <th>Product Name</th>
                        <th>Customer Name</th>
                        <th>Title</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Assign To</th>
                        <th>Assign By</th>
                        <th>Created By</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {tickets.length > 0 ? (
                        tickets.map((row, index) => (
                            <tr key={`productticket-${row.id}`} data-ticket-id={row.id}>
                                <td>{index + 1}</td>
                                <td>
                                    <Link to={`/tickets/${row?.id}/basic`}>
                                        {row?.ticket_no}
                                    </Link>
                                </td>
                                <td>{row?.customerProduct?.product?.name}</td>
                                <td>{row?.customer?.company}</td>
                                <td>{row?.title}</td>
                                <td>
                                    <span
                                        className={`editable-field badge ${priorityClasses[row?.priority]}`}
                                        onClick={() => columnChange(row, 'priority')}
                                    >
                                        {row?.priority?.charAt(0).toUpperCase() + row?.priority.slice(1)}
                                    </span>
                                </td>
                                <td>
                                    <span
                                        className={`editable-field badge ${statusClasses[row?.status]}`}
                                        onClick={() => columnChange(row, 'status')}
                                    >
                                        {row?.status?.charAt(0).toUpperCase() + row?.status.slice(1)}
                                    </span>
                                </td>
                                <td>{row?.assignedTo?.name || 'Unassigned'}</td>
                                <td>{row?.assignedBy?.name || 'N/A'}</td>
                                <td>{row?.createdBy?.name || 'N/A'}</td>
                                <td>
                                    {/* <Link to="#" onClick={() => handleEditClick(row.id)} className='me-2'><BsPencil title='Edit' /></Link> */}
                                    {superAdmin &&
                                        <Link to="#" onClick={() => handleDeleteClick(row?.id)} className='me-2 text-danger ms-2'><TbTrash title='Delete' /></Link>
                                    }
                                    <Link to="#" onClick={() => handleAssign(row?.id)} className='me-2 ms-2'><TbUserFilled  title='Assign' size={16} /></Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="8" className='text-center'>No Tickets Available</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </>
    )
}

export default ListProductTicket