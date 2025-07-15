import { useState } from 'react'
import { FiCalendar, FiEdit, FiMapPin, FiMessageSquare, FiPlus, FiTool, FiCodepen } from 'react-icons/fi';
import { DateTimeFormat } from '../../utils/DateFormat';
import { FaCheck, FaTimes, FaClock, FaPlus } from 'react-icons/fa';
import { FaListCheck } from "react-icons/fa6";
import { MdInfo } from "react-icons/md";

const TechVisitCard = ({ ticket, handleTechVisitModal, hoveredVisitIndex, setHoveredVisitIndex, handleApproval, handleAddExpenseModal }) => {
    const [expandedRemarkIds, setExpandedRemarkIds] = useState([]);
    const toggleRemark = (id) => {
        setExpandedRemarkIds((prev) =>
            prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
        );
    };

    return (
        <div className="card border-0 shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center p-3">
                <h3 className="mb-0 fs-5 d-flex align-items-center">
                    <FiTool className="me-2" />
                    Technician Visits ({ticket.techVisits?.length || 0})
                </h3>
                {ticket.techVisits?.length > 0 && (
                    <button
                        className="btn btn-sm btn-outline-primary d-flex align-items-center"
                        onClick={() => handleTechVisitModal()}
                    >
                        <FiPlus className="me-1" size={14} />
                        Add New
                    </button>
                )}
            </div>

            <div className="card-body p-0">
                {/* Default/Recent Visit */}
                <div className="p-3 border-bottom bg-light">
                    {ticket.techVisits?.length > 0 ? (
                        <div className="card shadow-sm p-3 mb-0">
                            <div className="d-flex align-items-start">
                                <div className="flex-grow-1">
                                    {/* Top row with date and action buttons */}
                                    <div className="d-flex justify-content-between align-items-center mb-1">
                                        <div className="d-flex align-items-center">
                                            <span className="fw-semibold">
                                                {DateTimeFormat(ticket.techVisits[0].visited_at)}
                                            </span>
                                            <span className="badge bg-primary bg-opacity-10 text-primary ms-2 fs-xxsmall">
                                                <FiCalendar className="me-1" size={12} />
                                                {ticket.techVisits[0].type || 'Visit'}
                                            </span>
                                        </div>

                                        {/* Edit button positioned here */}
                                        <FiEdit className="me-1 text-primary" style={{ cursor: 'pointer' }} onClick={() => handleTechVisitModal(ticket.techVisits[0].id)} />
                                    </div>

                                    <div className="small text-muted">
                                        <div className="d-flex align-items-center mb-1">
                                            <FiMapPin size={14} className="me-2" />
                                            {ticket.techVisits[0].destination || 'No destination specified'}
                                        </div>
                                        <div className="d-flex align-items-center mb-1">
                                            {ticket.techVisits[0].is_approved === null ? (
                                                <span className="badge bg-warning text-dark d-flex align-items-center gap-2">
                                                    <FaClock className="me-1" /> Pending Approval
                                                    <FaCheck
                                                        className="text-success cursor-pointer"
                                                        title="Approve"
                                                        onClick={() => handleApproval(ticket.techVisits[0].id, true)}
                                                    />
                                                    <FaTimes
                                                        className="text-danger cursor-pointer"
                                                        title="Reject"
                                                        onClick={() => handleApproval(ticket.techVisits[0].id, false)}
                                                    />
                                                </span>
                                            ) : ticket.techVisits[0].is_approved === false ? (
                                                <span className="badge bg-danger">
                                                    <FaTimes className="me-1" /> Rejected
                                                </span>
                                            ) : (
                                                <div className='d-flex flex-column'>
                                                    <div>
                                                        <FiCodepen size={14} className="me-2" />
                                                        <span className="badge bg-success">
                                                            <FaCheck className="me-1" /> Approved
                                                        </span>
                                                    </div>

                                                    <div>                                              <FaListCheck size={14} className="me-2" />
                                                        <span
                                                            className="badge bg-primary"
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                handleAddExpenseModal();
                                                            }}
                                                        >
                                                            <FaPlus className="me-1" /> Add Expense
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {ticket.techVisits[0].remark && (
                                            <div className="d-flex align-items-start">
                                                <FiMessageSquare size={14} className="me-2 mt-1" />
                                                <span>{ticket.techVisits[0].remark}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-muted small">No visits scheduled yet</div>
                    )}
                </div>

                {/* Scrollable Previous Visits */}
                {ticket.techVisits?.length > 1 && (
                    <div style={{ maxHeight: '300px', overflowY: 'auto' }} className="p-3 bg-white">
                        <div className="mb-2 fw-semibold small text-muted">Visits</div>
                        {ticket.techVisits.slice(1).map((visit, index) => (
                            <div
                                key={`${visit.id}-${index}`}
                                className={`card shadow-sm mb-3 p-3 visit-hover ${hoveredVisitIndex === index ? 'border-primary' : ''}`}
                                onMouseEnter={() => setHoveredVisitIndex(index)}
                                onMouseLeave={() => setHoveredVisitIndex(null)}
                            >
                                <div className="d-flex justify-content-between align-items-start">
                                    <div>
                                        <div className="fw-semibold mb-1">
                                            {DateTimeFormat(visit.visited_at)}
                                        </div>
                                        <div className="small text-muted">
                                            <div className="d-flex align-items-center mb-1">
                                                <FiMapPin size={14} className="me-2" />
                                                {visit.destination || 'N/A'}
                                            </div>
                                            <div className="d-flex align-items-center mb-1">
                                                {visit.is_approved === null ? (
                                                    <span className="badge bg-warning text-dark d-flex align-items-center gap-2">
                                                        <FaClock className="me-1" /> Pending Approval
                                                        <FaCheck
                                                            className="text-success cursor-pointer"
                                                            title="Approve"
                                                            onClick={() => handleApproval(visit.id, true)}
                                                        />
                                                        <FaTimes
                                                            className="text-danger cursor-pointer"
                                                            title="Reject"
                                                            onClick={() => handleApproval(visit.id, false)}
                                                        />
                                                    </span>
                                                ) : visit.is_approved === false ? (
                                                    <span className="badge bg-danger">
                                                        <FaTimes className="me-1" /> Rejected
                                                    </span>
                                                ) : (
                                                    <div className='d-flex flex-column'>
                                                        <div>
                                                            <FiCodepen size={14} className="me-2" />
                                                            <span className="badge bg-success">
                                                                <FaCheck className="me-1" /> Approved
                                                            </span>
                                                        </div>

                                                        <div>                                              <FaListCheck size={14} className="me-2" />
                                                            <span
                                                                className="badge bg-primary"
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    handleAddExpenseModal();
                                                                }}
                                                            >
                                                                <FaPlus className="me-1" /> Add Expense
                                                            </span>                                         

                                                        </div>
                                                    </div>

                                                )}
                                            </div>
                                            {visit.remark && (
                                                <div className="d-flex align-items-start">
                                                    <FiMessageSquare size={14} className="me-2 mt-1" />
                                                    <div>
                                                        <p className="mb-1" style={{ whiteSpace: 'pre-wrap' }}>
                                                            {expandedRemarkIds.includes(visit.id)
                                                                ? visit.remark
                                                                : `${visit.remark.slice(0, 20)}${visit.remark.length > 20 ? '...' : ''}`}
                                                        </p>
                                                        {visit.remark.length > 20 && (
                                                            <button
                                                                type="button"
                                                                className="btn btn-link p-0 small"
                                                                onClick={() => toggleRemark(visit.id)}
                                                            >
                                                                {expandedRemarkIds.includes(visit.id) ? 'See Less' : 'See More'}
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                        </div>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <FiEdit className="me-1 cursor-pointer text-primary" style={{ cursor: 'pointer' }} onClick={() => handleTechVisitModal(visit.id)} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!ticket.techVisits?.length && (
                    <div className="p-3 text-center">
                        <button
                            className="btn btn-primary"
                            onClick={() => handleTechVisitModal()}
                        >
                            <FiPlus className="me-1" />
                            Schedule Technician Visit
                        </button>
                    </div>
                )}
            </div>
        </div>

    )
}

export default TechVisitCard