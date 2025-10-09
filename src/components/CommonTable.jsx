import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaEye } from 'react-icons/fa';
import { BsPencil } from 'react-icons/bs';
import { MdLockReset } from "react-icons/md";
import { DateFormat, DateTimeFormat } from '../utils/DateFormat';
import MaskedField from './MaskedField';
import { maskEmail, maskPhone } from '../utils/MaskUtils';
import { TbTrash } from "react-icons/tb";
import { useLocation } from 'react-router-dom';
import { priorityOptions } from '../utils/OptionUtils';
import { LiaSortAmountUpAltSolid, LiaSortAmountDownSolid } from 'react-icons/lia';
import { BiSort } from 'react-icons/bi';

const CommonTable = ({ loading,
  rows,
  columns,
  onSelectAllChange,
  selectedRows,
  onCheckboxChange,
  handleShowAssignModal,
  handleShowFvAssignModal,
  handleEditClick,
  basePath,
  showLimitedOptions,
  showCheckboxes = true,
  showActions = true,
  handleView = () => { },
  handleFieldView = () => { },
  handleShowStatusModal,
  handleShowPriorityModal,
  offset = 0,
  handleShowResetPasswordModal,
  handleDelete,
  superAdmin = false,
  appliedFilters,
  currentPage,
  searchTerm,
  handleShowCoworkerModal = () => { },
  statusOptions,
  sortConfig = {},
  onSortChange
}) => {
  const location = useLocation();
  const [unmaskedField, setUnmaskedField] = useState({ rowId: null, field: null });
  const [sort, setSort] = useState({ field: '', direction: '' });


  const handleSort = (column) => {
    if (!column.sortable) return;

    const isAsc = sort.field === column.sortBy && sort.direction === 'asc';
    const newDirection = isAsc ? 'desc' : 'asc';

    const newSort = {
      field: column.sortBy || column.accessor,
      direction: newDirection
    };

    setSort(newSort);
    onSortChange?.({
      sortBy: newSort.field,
      sortOrder: newSort.direction
    });
  };
  const toggleMask = (rowId, field) => {
    setUnmaskedField((prev) =>
      prev.rowId === rowId && prev.field === field ? { rowId: null, field: null } : { rowId, field }
    );
  };
  const renderTags = (tags) => {
    try {
      const parsedTags = JSON.parse(tags);
      return Array.isArray(parsedTags) ? parsedTags.join(', ') : tags;
    } catch {
      return tags;
    }
  };

  const renderStatus = (row) => {
    // Find the status option based on the row's status value
    const statusOption = statusOptions?.find(option => option.value === row.status);
    // Set default values if no matching status is found
    const statusClass = statusOption ? statusOption.badgeClass : 'badge bg-secondary';
    const statusText = statusOption ? statusOption.label : 'Unknown';
    return statusClass === 'bg-transparent' ? (
      <span>{statusText}</span>
    ) : (
      <span
        className={statusClass}
        onClick={(e) => {
          e.preventDefault();
          handleShowStatusModal?.(row.id);
        }}
      >
        {statusText}
      </span>
    );
  };

  const renderPriority = (row) => {
    // Find the status option based on the row's status value
    const priorityOption = priorityOptions.find(option => option.value === row.priority);
    // Set default values if no matching status is found
    const priorityClass = priorityOption ? priorityOption.badgeClass : 'badge bg-secondary';
    const priorityText = priorityOption ? priorityOption.label : 'Unknown';
    return priorityClass === 'bg-transparent' ? (
      <span>{priorityText}</span>
    ) : (
      <span
        className={priorityClass}
        onClick={(e) => {
          e.preventDefault();
          handleShowPriorityModal?.(row.id);
        }}
      >
        {priorityText}
      </span>
    );
  };

  const renderAssign = (row) => {
    const assignedUser = row.assignedTo?.name || 'Unassigned';
    return (
      <span
        className={`badge ${row.assignedTo ? 'bg-success' : 'bg-danger'}`}
        onClick={(e) => {
          e.preventDefault();
          handleShowAssignModal?.([row.id]);
        }}
      >
        {assignedUser}
      </span>
    );
  };
  const renderCoworker = (row) => {
    const coworker = row.coworker?.name || 'Unassigned';
    return (
      <span
        className={`badge ${row.coworker ? 'bg-success' : 'bg-danger'}`}
        onClick={(e) => {
          e.preventDefault();
          handleShowCoworkerModal?.(row?.id);
        }}
      >
        {coworker}
      </span>
    );
  };
  const renderFvAssign = (row) => {
    const fvAssignedUser = row.fvAssignedTo?.name || 'Unassigned';
    return (
      <span
        className={`badge ${row.fvAssignedTo ? 'bg-success' : 'bg-danger'}`}
        onClick={(e) => {
          e.preventDefault();
          handleShowFvAssignModal?.([row.id]);
        }}
      >
        {fvAssignedUser}
      </span>
    );
  };
  // Handles nested accessors like 'user.name'
  const getCellValue = (row, accessor) => {
    const value = accessor.split('.').reduce((obj, key) => obj?.[key], row);
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (value === null || value === undefined) return 'N/A';
    return value;
  };

  const renderCallLogs = (callLogs) => {
    const latestCallLog = callLogs?.[0];
    const rescheduledAt = latestCallLog?.rescheduled_at;
    if (!rescheduledAt) return <span>--</span>;

    return (
      <span className="badge bg-danger">
        {DateTimeFormat(rescheduledAt)}
      </span>
    );
  }

  const getCustomerName = (column, row) => {
    if (column === 'customer') {
      return row?.customer?.company || 'N/A';
    }
    if (column === 'company') {
      return typeof row?.company === 'string'
        ? row.company
        : row?.company?.name || 'N/A';
    }
    if (column === 'company.name') {
      return row?.company?.name || 'N/A';
    }
    return 'N/A';
  };

  return (
    <div className="table-responsive">
      {loading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <table className="table table-hover table-sm table-nowrap card-table">
          <thead>
            <tr>
              {showCheckboxes && (
                <th scope="col">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={
                        Array.isArray(selectedRows) &&
                        selectedRows.length === rows.length &&
                        rows.length > 0
                      }
                      onChange={onSelectAllChange}
                      disabled={rows.length === 0}
                    />
                  </div>
                </th>
              )}
              {showActions && <th scope="col" />}
              {columns
                .filter((col) => {
                  if (col.accessor === 'action') {
                    return col.buttons?.includes('delete') && superAdmin;
                  }
                  return col.accessor !== '' && col.visible !== false; // Keep other columns as before
                })
                .map((column) => (
                  <th
                    key={column.accessor}
                    scope="col"
                    className={`sticky-top ${column.freeze ? 'sticky-left' : ''} ${column.sortable ? 'sortable' : ''}`}
                    onClick={() => column.sortable && handleSort(column)}
                  >
                    <div className="d-flex align-items-center">
                      {column.Header}
                      {column.sortable && (
                        <span className="ms-1" role="button">
                          {sortConfig.sortBy === (column.sortBy || column.accessor) ? (
                            sortConfig.sortOrder === 'asc' ? (
                              <LiaSortAmountUpAltSolid />
                            ) : (
                              <LiaSortAmountDownSolid />
                            )
                          ) : (
                            <BiSort />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
            </tr>
          </thead>
          <tbody className="list fs-base">
            {!Array.isArray(rows) || rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (showCheckboxes ? 1 : 0) + (showActions ? 1 : 0)} className="text-center py-4">
                    No records found
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                  <tr key={row.id}>
                    {showCheckboxes && (
                      <td>
                        <div className="form-check">
                          <input
                            className="form-check-input list-checkbox"
                            id={`listCheckbox${row.id}`}
                            type="checkbox"
                            checked={selectedRows?.includes(row.id)}
                            onChange={() => onCheckboxChange(row.id)}
                          />
                        </div>
                      </td>
                    )}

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
                                <NavLink to={`/${basePath}/${row.id}`} className="dropdown-item">
                                  View
                                </NavLink>
                                <NavLink
                                  to="#"
                                  className="dropdown-item"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleShowAssignModal?.([row.id]);
                                  }}
                                >
                                  Assign
                                </NavLink>
                                <NavLink to={`/field-visits/create?source=${basePath}&id=${row.id}`} className="dropdown-item">
                                  Add Field Visit
                                </NavLink>
                              </>
                            )}
                            <NavLink
                              to={basePath === 'role' ? '#' : `/${basePath}/${row.id}/edit/`}
                              className="dropdown-item"
                              onClick={(e) => {
                                if (basePath === 'role') {
                                  e.preventDefault();
                                  handleEditClick?.(row);
                                }
                              }}
                            >
                              Edit
                            </NavLink>
                          </div>
                        </div>
                      </td>
                    )}

                    {columns
                      .filter((col) => col.accessor !== '' && col.visible !== false)
                      .map((column) => (
                        <td key={column.accessor} className={column.freeze ? 'sticky-left' : ''}>
                          {(() => {
                            switch (column.accessor) {
                              case 'data':
                                return (
                                  <NavLink
                                    to="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleView(row.id);
                                    }}
                                  >
                                    <FaEye />
                                  </NavLink>
                                );
                              case 'action':
                                return (
                                  <div style={{ display: 'flex', gap: '10px' }}>
                                    {column.buttons?.includes('view') && (
                                      <NavLink to="#" onClick={(e) => { e.preventDefault(); handleView(row); }}>
                                        <FaEye />
                                      </NavLink>
                                    )}
                                    {column.buttons?.includes('edit') && (
                                      <NavLink to="#" onClick={(e) => { e.preventDefault(); handleEditClick(row); }}>
                                        <BsPencil />
                                      </NavLink>
                                    )}

                                    {superAdmin && column.buttons?.includes('delete') && (
                                      column.buttons?.includes('delete') && (
                                        <NavLink to="#" className="text-danger" onClick={(e) => { e.preventDefault(); handleDelete(row); }}>
                                          <TbTrash />
                                        </NavLink>
                                      )
                                    )}

                                  </div>
                                );
                              case 'action1':
                                return (
                                  <NavLink
                                    to="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleEditClick?.(row);
                                    }}
                                  >
                                    <BsPencil />
                                  </NavLink>
                                );
                              case 'change_password':
                                return (
                                  <NavLink
                                    to="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleShowResetPasswordModal?.(row.id);
                                    }}
                                  >
                                    <MdLockReset style={{ marginLeft: '45px' }} size={25} />
                                  </NavLink>
                                ); case 'id':
                                return <span>{offset + index + 1}</span>;
                              case 'start_date':
                              case 'due_date':
                              case 'expiry_date':
                                return <span>{DateFormat(row[column.accessor]) || 'N/A'}</span>;
                              case 'createdAt':
                                return <span>{DateTimeFormat(row[column.accessor]) || 'N/A'}</span>;
                              case 'name': {
                                const redirectPath = column.redirect === 'toEdit'
                                  ? `/${basePath}/${row.id}/edit`
                                  : `/${basePath}/${row.id}`;
                                return (
                                  <NavLink to={redirectPath}>
                                    {row[column.accessor] ?? 'N/A'}
                                  </NavLink>
                                );
                              }
                              case 'role_name':
                                return <span>{row.name ?? 'N/A'}</span>;
                              case 'parent':
                                return <span>{row?.parent?.name ?? 'N/A'}</span>;
                              case 'company':
                              case 'company.name':
                              case 'customer': {
                                const customerName = getCustomerName(column.accessor, row);
                                return (
                                  <NavLink to={`/${basePath}/${row.id}`}
                                    state={{
                                      filters: appliedFilters,
                                      page: currentPage,
                                      search: searchTerm,
                                      from: location.pathname
                                    }}
                                  >
                                    <span>{customerName}</span>
                                  </NavLink>
                                )
                              }
                              case 'subject':
                                return !showLimitedOptions ? (
                                  <NavLink to={`/${basePath}/${row.id}`}
                                    state={{
                                      filters: appliedFilters,
                                      page: currentPage,
                                      search: searchTerm,
                                      from: location.pathname
                                    }}
                                  >
                                    {row[column.accessor] ?? 'N/A'}
                                  </NavLink>
                                ) : (
                                  <span>{row[column.accessor] ?? 'N/A'}</span>
                                );
                              case 'createdBy':
                                return <span>{row.createdBy?.name ?? 'N/A'}</span>;
                              case 'assignedTo':
                                return renderAssign(row);
                              case 'coworker':
                                return renderCoworker(row);
                              case 'assignedBy':
                                return <span>{row.assignedBy?.name ?? 'N/A'}</span>;
                              case 'fvAssignedTo':
                                return renderFvAssign(row);
                              case 'fvAssignedBy':
                                return <span>{row.fvAssignedBy?.name ?? 'N/A'}</span>;
                              case 'callLogs':
                                return renderCallLogs(row.callLogs);
                              case 'assignees':
                                return (
                                  <span>
                                    {Array.isArray(row.users) && row.users.length > 0
                                      ? row.users.map((user) => user.name).join(', ')

                                      : 'N/A'}
                                  </span>
                                );
                              case 'user.name':
                                return (<span>{row.user?.name ?? 'N/A'}</span>);
                              case 'tags':
                                return <span>{renderTags(row[column.accessor])}</span>;
                              case 'status':
                                return renderStatus(row);
                              case 'priority':
                                return renderPriority(row);
                              case 'department.name':
                                return <span>{row.department?.name ?? 'N/A'}</span>;
                              case 'category.name':
                                return <span>{row.category?.name ?? 'N/A'}</span>;
                              case 'products':
                                return <span>
                                  <NavLink className="badge bg-success" to="#" onClick={(e) => { e.preventDefault(); handleFieldView(row.products); }}>
                                    view
                                  </NavLink>
                                </span>;
                              case 'activity':
                                return <span>{row.action ?? 'N/A'}</span>;
                              case 'in_stock':
                                return <span>{row.in_stock ? 'Available' : 'Out of Stock'}</span>;
                              case 'email':
                              case 'contact_person_email':
                              case 'official_email': {
                                const accessor = column.accessor;
                                const value = row[accessor] || row.official_email || row.email || 'N/A';
                                const isUnmasked =
                                  unmaskedField.rowId === row.id && unmaskedField.field === accessor;

                                return (
                                  <MaskedField
                                    value={value}
                                    isUnmasked={isUnmasked}
                                    maskFn={maskEmail}
                                    onToggle={() => toggleMask(row.id, accessor)}
                                  />
                                );
                              }
                              case 'mobile_no':
                              case 'contact_person_number':
                              case 'phone': {
                                const accessor = column.accessor;
                                const value = row[accessor] || 'N/A';
                                const isUnmasked =
                                  unmaskedField.rowId === row.id && unmaskedField.field === accessor;

                                return (
                                  <MaskedField
                                    value={value}
                                    isUnmasked={isUnmasked}
                                    maskFn={maskPhone}
                                    onToggle={() => toggleMask(row.id, accessor)}
                                  />
                                );
                              }
                              case 'is_verified':
                                return <span>{row.is_verified ? 'Yes' : 'No'}</span>;
                              default:
                                return column.Cell
                                  ? column.Cell(row)
                                  : getCellValue(row, column.accessor);
                            }
                          })()}
                        </td>
                      ))}
                  </tr>
                ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CommonTable;
