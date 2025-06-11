import { Link } from 'react-router-dom';
import { DateFormat } from '../../../../utils/DateFormat';
import { TbTrash } from 'react-icons/tb';
import { BsPencil } from "react-icons/bs";
import { statusClasses, priorityClasses } from '../../../../utils/OptionUtils';


const ListAnonymousTicket = ({ tickets, superAdmin, offset, setShowPriorityStatusModal, setColumnType, handleColumnChange, handleAssign }) => {
  const columnChange = (row, type) => {
    setColumnType(type);
    setShowPriorityStatusModal(true);
    handleColumnChange(row, type);
  };
  const handleDeleteClick = (row) => {
    console.log(row);
  }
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
            <th scope="col">Created On</th>
            <th scope="col">Closed On</th>
            <th scope="col">Status</th>
            <th scope="col">Priority</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {tickets.length > 0 ? (
            tickets.map((row, index) => (
              <tr key={row.id}>
                <th scope="row">{offset + index + 1}</th>
                <td><Link to={`/tickets/${row.id}/anonymous`}>{row.ticket_no || 'N/A'}</Link></td>
                <td> {row?.product?.name || 'N/A'} </td>
                <td>{row.customer?.company || 'N/A'}</td>
                <td>{row.title || 'No Title'}</td>
                <td>{row.assignedTo?.name || 'Unassigned'}</td>
                <td>{DateFormat(row.createdAt || '')}</td>
                <td className='text-center'>{row.status === 'closed' ? DateFormat(row.updatedAt || '') : '--'}</td>
                <td>
                  <span
                    className={`editable-field badge ${statusClasses[row.status] || ''}`}
                    onClick={() => columnChange(row, 'status')}
                  >
                    {row.status?.charAt(0).toUpperCase() + row.status.slice(1) || 'N/A'}
                  </span>
                </td>
                <td>
                  <span
                    className={`editable-field badge ${priorityClasses[row.priority] || ''}`}
                    onClick={() => columnChange(row, 'priority')}
                  >
                    {row.priority?.charAt(0).toUpperCase() + row.priority.slice(1) || 'N/A'}
                  </span>
                </td>
                <td>
                  <Link to="#" onClick={() => handleAssign(row.id)}>
                    <BsPencil title="Assign" />
                  </Link>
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
    </>
  )
}

export default ListAnonymousTicket