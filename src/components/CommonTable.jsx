import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaEye } from "react-icons/fa";
import { BsFillTrashFill, BsPencil } from "react-icons/bs";

const CommonTable = ({
    loading,
    paginatedRows,
    rows,
    columns,
    onSelectAllChange,
    selectedRows,
    onCheckboxChange,
    handleShowAssignModal,
    setSelectedRows,
    setShowConfirmModal,
    handleEditClick,
    basePath,
    showLimitedOptions,
    showCheckboxes = true,
    showActions = true,
    handleShowViewModal,
    handleShowStatusModal,
    getStatusBadgeClass = (status) => 'bg-transparent' }) => {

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


    return (
        <div className="table-responsive">
            {loading ? (
                <div className="text-center">Loading...</div>
            ) : (
                <table className="table table-hover table-sm table-nowrap card-table">
                    <thead>
                        <tr>
                            {/* {showCheckboxes && (
                                <th scope="col">
                                    <div className="form-check">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            checked={
                                                (Array.isArray(selectedRows) && selectedRows.length === (Array.isArray(paginatedRows) ? paginatedRows.length : 0)) &&
                                                (Array.isArray(paginatedRows) && paginatedRows.length > 0)
                                            }
                                            onChange={onSelectAllChange}
                                            disabled={Array.isArray(rows) && rows.length === 0}
                                        />
                                    </div>
                                </th>
                            )} */}
                            {columns.map((column) => (
                                <th key={column.accessor} scope="col">{column.Header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="list fs-base">
                        {Array.isArray(paginatedRows) && paginatedRows.map((row) => (
                            <tr key={row.id}>
                                {/* {showCheckboxes && (
                                    <td>
                                        <div className="form-check">
                                            <input
                                                className="form-check-input list-checkbox"
                                                id={`listCheckbox${row.id}`}
                                                type="checkbox"
                                                checked={Array.isArray(selectedRows) && selectedRows.includes(row.id)}
                                                onChange={() => onCheckboxChange(row.id)}
                                            />
                                        </div>
                                    </td>
                                )} */}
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
                                                <NavLink to={`/${basePath}/${row.id}/edit/`} className="dropdown-item">Edit</NavLink>
                                                {/* <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                                    e.preventDefault();
                                                    setSelectedRows([row.id]);
                                                    setShowConfirmModal(true);
                                                }}>Delete</NavLink> */}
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
                                        ) : column.accessor === 'name' ? (

                                            <NavLink to={`/${basePath}/${row.id}/edit`}>
                                                {row[column.accessor] ?? 'Not found'}
                                            </NavLink>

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
                                        ) : column.accessor === 'assignedTo.name' ? (
                                            <span>{row.assignedTo?.name ?? 'No assignees'}</span>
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
