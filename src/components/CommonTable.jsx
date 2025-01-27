import React from 'react';
import { NavLink } from 'react-router-dom';

const CommonTable = ({ loading, paginatedRows, rows, columns, onSelectAllChange, selectedRows, onCheckboxChange, handleShowAssignModal, setSelectedRows, setShowConfirmModal, basePath, showLimitedOptions }) => {

    return (
        <div className="table-responsive">
            {loading ? (
                <div className="text-center">Loading...</div>
            ) : (
                <table className="table table-hover table-sm table-nowrap card-table">
                    <thead>
                        <tr>
                            <th scope="col">
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        checked={selectedRows.length === paginatedRows.length && paginatedRows.length > 0}
                                        onChange={onSelectAllChange}
                                        disabled={rows.length === 0}
                                    />
                                </div>
                            </th>
                            {columns.map((column) => (
                                <th key={column.accessor} scope="col">{column.Header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="list fs-base">
                        {paginatedRows.map((row) => (
                            <tr key={row.id}>
                                <td>
                                    <div className="form-check">
                                        <input
                                            className="form-check-input list-checkbox"
                                            id={`listCheckbox${row.id}`}
                                            type="checkbox"
                                            checked={selectedRows.includes(row.id)}
                                            onChange={() => onCheckboxChange(row.id)}
                                        />
                                    </div>
                                </td>
                                <td className="text-end">
                                    <div className="dropdown profiling-dropdown">
                                        <NavLink
                                            className="dropdown-ellipses dropdown-toggle"
                                            to=""
                                            role="button"
                                            data-bs-toggle="dropdown"
                                            aria-haspopup="true"
                                            aria-expanded="false"
                                        >
                                            <i className="fe fe-more-vertical" />
                                        </NavLink>
                                        <div className="dropdown-menu dropdown-menu-end">
                                            {!showLimitedOptions && (
                                                <>
                                                    <NavLink to={`/${basePath}/${row.id}`} className="dropdown-item">View</NavLink>
                                                    <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                                        e.preventDefault();
                                                        handleShowAssignModal(row.id);
                                                    }}>Assign</NavLink>
                                                </>
                                            )}
                                            <NavLink to={`/${basePath}/${row.id}/edit/`} className="dropdown-item">Edit</NavLink>
                                            <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                                e.preventDefault();
                                                setSelectedRows([row.id]);
                                                setShowConfirmModal(true);
                                            }}>Delete</NavLink>
                                        </div>
                                    </div>
                                </td>
                                {columns.slice(1).map((column) => (
                                    <td key={column.accessor}>
                                        {(column.accessor === 'name' || column.accessor === 'subject') ? (
                                            !showLimitedOptions ? ( 
                                                <NavLink to={`/${basePath}/${row.id}`}>
                                                    {row[column.accessor] || 'Not found'}
                                                </NavLink>
                                            ) : (
                                                <span>{row[column.accessor] || 'Not found'}</span> 
                                            )
                                        ) : column.accessor === 'assignedTo.name' ? (
                                            <span>{row.assignedTo?.name || 'Not found'}</span>
                                        ) : column.accessor === 'assignees' ? (
                                            <span>{row.users && row.users.length > 0 ? row.users.map(user => user.name).join(", ") : "No assignees"}</span>
                                        ) : (
                                            column.Cell ? column.Cell(row) : row[column.accessor] || 'Not found'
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