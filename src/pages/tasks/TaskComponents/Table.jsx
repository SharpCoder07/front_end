import React from 'react';
import { NavLink } from 'react-router-dom';
import DeleteModal from '../TaskModals/DeleteModal';

const Table = ({
  paginatedRows,
  loading,
  selectedRows,
  setSelectedRows,
  showConfirmModal,
  setShowConfirmModal,
  handleCheckboxChange,
  handleDelete,
  currentPage,
  setCurrentPage,
  itemsPerPage,
}) => {
  const totalPages = Math.ceil(paginatedRows.length / (itemsPerPage === 'All' ? paginatedRows.length : parseInt(itemsPerPage, 10)));

  const startIndex = (currentPage - 1) * parseInt(itemsPerPage, 10);
  const endIndex = startIndex + parseInt(itemsPerPage, 10);
  const currentRows = paginatedRows.slice(startIndex, endIndex);

  return (
    <div className="table-responsive">
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <table className="table table-hover table-sm">
            <thead>
              <tr>
                <th scope="col">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={selectedRows.length === (paginatedRows || []).length && (paginatedRows || []).length > 0}
                      onChange={(e) => {
                        const isChecked = e.target.checked;
                        if (isChecked) {
                          setSelectedRows(paginatedRows.map(row => row.id));
                          setShowConfirmModal(true);
                        } else {
                          setSelectedRows([]);
                          setShowConfirmModal(false);
                        }
                      }}
                      disabled={(paginatedRows || []).length === 0}
                    />
                  </div>
                </th>
                <th scope="col" />
                <th scope="col">Subject</th>
                <th scope="col">Start Date</th>
                <th scope="col">Due Date</th>
                <th scope="col">Attachment</th>
                <th scope="col">Description</th>
                <th scope="col">Priority</th>
                <th scope="col">Assignees</th>
                <th scope="col">Task Status</th>
              </tr>
            </thead>
            <tbody className="list fs-base">
              {currentRows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div className="form-check">
                      <input
                        className="form-check-input list-checkbox"
                        id={`listCheckbox${row.id}`}
                        type="checkbox"
                        checked={selectedRows.includes(row.id)}
                        onChange={() => handleCheckboxChange(row.id)}
                      />
                    </div>
                  </td>
                  <td className="text-end">
                    <div className="dropdown task-dropdown">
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
                        <NavLink to={`/tasks/${row.id}`} className="dropdown-item">View</NavLink>
                        <NavLink to={`/tasks/${row.id}/edit/`} className="dropdown-item">Edit</NavLink>
                        <NavLink to="#" className="dropdown-item" onClick={(e) => {
                          e.preventDefault();
                        }}>Assign</NavLink>
                        <NavLink to="#" className="dropdown-item" onClick={(e) => {
                          e.preventDefault();
                          setSelectedRows([row.id]);
                          setShowConfirmModal(true);
                        }}>Delete</NavLink>
                      </div>
                    </div>
                  </td>
                  <td>
                    <NavLink to={`/tasks/${row.id}`}><span className="tables-subject">{row.subject}</span></NavLink>
                  </td>
                  <td>
                    <span className="tables-start_date">{row.start_date}</span>
                  </td>
                  <td>
                    <span className="tables-due_date">{row.due_date}</span>
                  </td>
                  <td>
                    <span className="tables-description">{row.attachment}</span>
                  </td>
                  <td>
                    <span className="tables-description">{row.description}</span>
                  </td>
                  <td>
                    <span className="tables-priority">{row.priority}</span>
                  </td>
                  <td>
                    <span className="tables-description">{row.users && row.users.length > 0 ? row.users.map(user => user.name).join(", ") : "No assignees"}</span>
                  </td>
                  <td>
                    <span className="tables-description">{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {showConfirmModal && (
            <DeleteModal
              selectedRows={selectedRows}
              setShowConfirmModal={setShowConfirmModal}
              handleDelete={handleDelete}
            />
          )}
          {totalPages > 1 && (
            <div className="card-footer">
              <nav aria-label="Page navigation">
                <ul className="pagination">
                  <li className="page-item">
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </button>
                  </li>
                  {[...Array(totalPages)].map((_, index) => (
                    <li key={index}
                      className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                    >
                      <button className="page-link"
                        onClick={() => setCurrentPage(index + 1)}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}
                  <li className="page-item">
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Table;
