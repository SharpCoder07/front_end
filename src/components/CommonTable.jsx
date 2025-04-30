import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaEye } from "react-icons/fa";
import { BsPencil } from "react-icons/bs";
import { DateFormat } from '../utils/DateFormat';

const CommonTable = ({
    loading,
    rows,
    columns,
    handleShowAssignModal,
    handleEditClick,
    basePath,
    showLimitedOptions,
    showCheckboxes = true,
    showActions = true,
    handleShowViewModal,
    handleShowStatusModal,
    offset,
    getStatusBadgeClass = () => 'bg-transparent' }) => {

    const renderTags = (tags) => {
        try {
            const parsedTags = JSON.parse(tags);
            if (Array.isArray(parsedTags)) {
                return parsedTags.join(', ');
            }
        } catch (error) {
            return tags;
        }
        return tags;
    };

    function formatStatus(statusName) {
        return statusName
            .split('_')
            .map(word =>
                word.charAt(0).toUpperCase() + word.slice(1)
            )
            .join(' ');
    }

    const renderStatus = (row) => {
        const statusClass = getStatusBadgeClass(row.status);

        if (statusClass === 'bg-transparent') {
            return <span>{formatStatus(row.status)}</span>;
        }

        return (
            <span
                className={statusClass}
                to="#"
                onClick={(e) => {
                    e.preventDefault();
                    if (typeof handleShowStatusModal === 'function' && statusClass !== 'bg-transparent') {
                        handleShowStatusModal(row.id);
                    }
                }}
            >
                {formatStatus(row.status)}
            </span>
        );
    };

    const renderAssign = (row) => {
        const assignedUser = row.assignedTo ? row.assignedTo.name : 'Unassigned';

        return (
            <span
                className={`badge ${row.assignedTo ? 'bg-success' : 'bg-danger'}`}
                onClick={(e) => {
                    e.preventDefault();
                    if (handleShowAssignModal) {
                        handleShowAssignModal(row.id);
                    }
                }}
            >
                {assignedUser}
            </span>
        );
    };

    return (
        <div className="table-responsive">
            {loading ? (
                <div className="text-center">Loading...</div>
            ) : (
                <table className="table table-hover table-sm table-nowrap card-table">
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th key={column.accessor} scope="col">{column.Header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="list fs-base">
                        {Array.isArray(rows) && rows.map((row, index) => (
                            <tr key={row.id}>
                                {showActions && (
                                    <td className="text-end">
                                        <div className="dropdown profiling-dropdown">
                                            <NavLink
                                                className="dropdown-ellipses dropdown-toggle"
                                                to="#"
                                                role="button"
                                                data-bs-toggle="dropdown"
                                                aria-haspopup="true"
                                                aria-expanded="false"
                                            >
                                                <i className="fe fe-more-vertical" />
                                            </NavLink>
                                            <div className="dropdown-menu dropdown-menu-end custom-dropdown">
                                                {!showLimitedOptions && (
                                                    <>
                                                        <NavLink to={`/${basePath}/${row.id}`} className="dropdown-item">View</NavLink>
                                                        <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                                            e.preventDefault();
                                                            if (handleShowAssignModal) {
                                                                handleShowAssignModal(row.id);
                                                            }
                                                        }}>Assign</NavLink>
                                                    </>
                                                )}
                                                {basePath === 'role' ? (
                                                    <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                                        e.preventDefault();
                                                        handleEditClick(row);
                                                    }}>
                                                        Edit
                                                    </NavLink>
                                                ) : (
                                                    <NavLink to={`/${basePath}/${row.id}/edit/`} className="dropdown-item">
                                                        Edit
                                                    </NavLink>
                                                )}

                                            </div>
                                        </div>
                                    </td>
                                )}
                                {(showCheckboxes && showActions ? columns.slice(1) : columns).map((column) => (
                                    <td key={column.accessor}>
                                        {column.accessor === 'data' ? (
                                            <NavLink to="#" onClick={(e) => {
                                                e.preventDefault();
                                                handleShowViewModal(row.id);
                                            }}><FaEye /></NavLink>
                                        ) : column.accessor === 'action' ? (
                                            <NavLink to="#" onClick={(e) => {
                                                e.preventDefault();
                                                handleEditClick(row);
                                            }}><FaEye /></NavLink>

                                        ) : column.accessor === 'action1' ? (
                                            <>
                                                <NavLink to="#" onClick={(e) => {
                                                    e.preventDefault();
                                                    handleEditClick(row);
                                                }}><BsPencil /></NavLink>
                                            </>
                                        ) : column.accessor === 'id' ? (

                                            <span>
                                                {offset + index + 1 ?? 'Not found'}
                                            </span>

                                        ) : column.accessor === 'start_date' || column.accessor === 'due_date' ? (
                                            <span>
                                                {DateFormat(column.accessor === 'start_date' ? row.start_date : row.due_date) || 'Not found'}
                                            </span>

                                        ) : column.accessor === 'name' ? (

                                            <NavLink to={`/${basePath}/${row.id}/edit`}>
                                                {row[column.accessor] ?? 'Not found'}
                                            </NavLink>

                                        ) : column.accessor === 'role_name' ? (
                                            <span>{row.name ?? 'Name not found'}</span>

                                        ) : (column.accessor === 'company' || column.accessor === 'company.name') ? (
                                            <NavLink to={`/${basePath}/${row.id}`}>
                                                <span>{row.company?.name || row.company || 'Not found'}</span>
                                            </NavLink>
                                        ) : column.accessor === 'subject' ? (
                                            !showLimitedOptions ? (
                                                <NavLink to={`/${basePath}/${row.id}`}>
                                                    {row[column.accessor] ?? 'Not found'}
                                                </NavLink>
                                            ) : (
                                                <span>{row[column.accessor] ?? 'Not found'}</span>
                                            )
                                        ) : column.accessor === 'createdBy' ? (
                                            <span>{row.createdBy?.name ?? 'No Created By'}</span>
                                        ) : column.accessor === 'assignedTo' ? (
                                            renderAssign(row)
                                        ) : column.accessor === 'assignedBy' ? (
                                            <span>{row.assignedBy?.name ?? 'No Assigned By'}</span>
                                        ) : column.accessor === 'assignees' ? (
                                            <span>
                                                {Array.isArray(row.users) && row.users.length > 0
                                                    ? row.users.map(user => user.name).join(", ")
                                                    : "No assignees"
                                                }
                                            </span>
                                        ) : column.accessor === 'user.name' ? (
                                            <span>
                                                {row.user && row.user.name
                                                    ? row.user.name
                                                    : "No user"
                                                }
                                            </span>
                                        ) : column.accessor === 'tags' ? (
                                            <span>
                                                {renderTags(row[column.accessor])}
                                            </span>
                                        ) : column.accessor === 'status' ? (
                                            renderStatus(row)

                                        ) : column.accessor === 'department.name' ? (
                                            <span>
                                                {row.department && row.department.name
                                                    ? row.department.name
                                                    : "No user"
                                                }
                                            </span>
                                        ) : column.accessor === 'category.name' ? (
                                            <span>
                                                {row.category && row.category.name
                                                    ? row.category.name
                                                    : "No Category"
                                                }
                                            </span>
                                        ) : column.accessor === 'product' ? (
                                            <span>{row.product?.name ?? 'No Product'}</span>

                                        ) : column.accessor === 'in_stock' ? (
                                            <span>{String(row.in_stock ? "Available" : "Out of Stock") ?? 'Not Available'}</span>

                                        ) : column.accessor === 'is_verified' ? (
                                            <span>{row.is_verified ? 'Yes' : 'No'}</span>
                                        ) : (
                                            column.Cell ? column.Cell(row) : row[column.accessor] ?? 'Not found'
                                        )}
                                    </td>


                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default CommonTable;
