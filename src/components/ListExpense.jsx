import PageHeader from './PageHeader';
import { DateTimeFormat } from '../utils/DateFormat';
import { FaCheck, FaTimes, FaClock, FaRegEdit } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const ListExpense = ({ expenses, handleApproval, handleEdit }) => {
    return (
        <>
            <div className="row justify-content-center">
                <PageHeader title="Expenses" />
                <div className="tab-content">
                    <div
                        className="tab-pane fade show active"
                        id="contactsListPane"
                        role="tabpanel"
                        aria-labelledby="contactsListTab"
                    >
                        <div className="card">
                            <div className="table-responsive">
                                <table className="table table-hover table-sm">
                                    <thead>
                                        <tr>
                                            <th scope="col">ID</th>
                                            <th scope="col">Amount</th>
                                            <th scope="col">Travelled By</th>
                                            <th scope="col">Image</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Created At</th>
                                            <th scope="col">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="list fs-base">
                                        {expenses && Array.isArray(expenses) && expenses.length > 0 ? (
                                            expenses.map((row, index) => (
                                                <tr key={row?.id}>
                                                    <td>{index + 1}</td>
                                                    <td>{row?.amount || 'N/A'}</td>
                                                    <td>{row?.travelled_by || 'N/A'}</td>
                                                    <td>
                                                        {row?.bill_image ? (
                                                            <a href={row?.bill_image} target="_blank" rel="noopener noreferrer">
                                                                <img
                                                                    src={row?.bill_image}
                                                                    alt="Bill"
                                                                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }}
                                                                />
                                                            </a>
                                                        ) : (
                                                            <span className="text-muted">No Image</span>
                                                        )}
                                                    </td>
                                                    <td>
                                                        {row.is_approved === null ? (
                                                            <span className="badge bg-warning text-dark d-flex align-items-center gap-2">
                                                                <FaClock className="me-1" /> Pending Approval
                                                                <FaCheck
                                                                    className="text-success cursor-pointer"
                                                                    title="Approve"
                                                                    onClick={() => handleApproval(row.id, true)}
                                                                />
                                                                <FaTimes
                                                                    className="text-danger cursor-pointer"
                                                                    title="Reject"
                                                                    onClick={() => handleApproval(row.id, false)}
                                                                />
                                                            </span>
                                                        ) : row.is_approved === false ? (
                                                            <span className="badge bg-danger">
                                                                <FaTimes className="me-1" /> Rejected
                                                            </span>
                                                        ) : (
                                                            <span className="badge bg-success">
                                                                <FaCheck className="me-1" /> Approved
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td>{DateTimeFormat(row?.createdAt) || 'N/A'}</td>
                                                    <td><NavLink to="#" className="text-primary" onClick={(e) => { e.preventDefault(); handleEdit(row); }}>
                                                        <FaRegEdit />
                                                    </NavLink></td>


                                                </tr>

                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7" className='text-center'>No expenses available</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListExpense