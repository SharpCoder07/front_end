import { useCallback } from 'react'
import { ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import { DateTimeFormat } from '../../utils/DateFormat';
import { TbTrash } from 'react-icons/tb';
import { renderAssign } from '../../utils/OptionUtils'

const ListAnonymousTicket = ({ statusClasses = {}, priorityClasses = {}, handleColumnChange, handleAssign, rows = [], selectedTickets, onSelectTicket, onSelectAll, offset, handleDeleteClick, superAdmin }) => {
    const handleAnonymousColumnChange = useCallback((row, type) => {
        handleColumnChange(row.id, type, 'demo');
    }, [handleColumnChange]);

    const handleAnonymousAssign = useCallback((id) => {
        if (!id) return;
        handleAssign(id, 'demo');
    }, [handleAssign]);

    const allSelected = rows.length > 0 && rows.every(row => selectedTickets.includes(row.id));

    return (
        <>
            <table className="table table-sm table-nowrap">
                <thead>
                    <tr>
                        <th style={{ width: '1%' }}>
                            <input
                                type="checkbox"
                                className="form-check-input"
                                checked={allSelected}
                                onChange={e => onSelectAll(e.target.checked)}
                                aria-label="Select all"
                            />
                        </th>
                        <th scope="col">#</th>
                        <th scope="col">Ticket No</th>
                        <th scope="col">Product Name</th>
                        <th scope="col">Customer Name</th>
                        <th scope="col">Title</th>
                        <th scope="col">Assign To</th>
                        <th scope="col">Created On</th>
                        <th scope="col" className='text-center'>Ticket Duration</th>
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
                                <td>
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={selectedTickets.includes(row.id)}
                                        onChange={e => onSelectTicket(row.id, e.target.checked)}
                                        aria-label={`Select ticket ${row.ticket_no}`}
                                    />
                                </td>
                                <th scope="row">{offset + index + 1}</th>
                                <td><Link to={`/tickets/${row.id}/anonymous`}>{row.ticket_no || 'N/A'}</Link></td>
                                <td> {row?.product?.name || 'N/A'} </td>
                                <td>{row.customer?.company || 'N/A'}</td>
                                <td>{row.title || 'No Title'}</td>
                                <td>{renderAssign(row, handleAnonymousAssign)}</td>
                                <td>{DateTimeFormat(row.createdAt || '')}</td>
                                <td className='text-center'>
                                    {row.duration !== undefined && row.duration !== null
                                        ? `${row.duration} Day${row.duration === 1 ? '' : 's'}`
                                        : '--'}
                                </td>
                                <td className='text-center'>{ DateTimeFormat(row.closedAt || '')}</td>
                                <td>
                                    <span
                                        className={`editable-field badge ${statusClasses[row.status] || ''}`}
                                        onClick={() => handleAnonymousColumnChange(row, 'status')}
                                    >
                                        {row.status?.charAt(0).toUpperCase() + row.status.slice(1) || 'N/A'}
                                    </span>
                                </td>
                                <td>
                                    <span
                                        className={`editable-field badge ${priorityClasses[row.priority] || ''}`}
                                        onClick={() => handleAnonymousColumnChange(row, 'priority')}
                                    >
                                        {row.priority?.charAt(0).toUpperCase() + row.priority.slice(1) || 'N/A'}
                                    </span>
                                </td>
                                <td>
                                    {superAdmin && (
                                        <Link to="#" className='ms-2 text-danger' onClick={() => handleDeleteClick(row.id)}>
                                            <TbTrash title="Delete" />
                                        </Link>
                                    )}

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
    );
};

export default ListAnonymousTicket