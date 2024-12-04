import React, { useState, useEffect, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { Modal, Button } from 'react-bootstrap';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import TasksService from '../../services/TasksService'
const Tasks = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ 
    subject: '' ,
    priority: '',
    tags: '', 
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [taskCounts, setTaskCounts] = useState({
    not_started: 0,
    in_progress: 0,
    completed: 0,
    on_hold: 0,
    canceled: 0,
    awaiting_feedback: 0,
    testing: 0,
  });
  

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await TasksService.getAllTasks();
      console.log(response.data.data.task)
      if (response.status === 200 && response.data.success) {
        setRows(response.data.data.task || []);
      } else {
        console.error('Error in fetching Tasks data:', response);
      }
    } catch (error) {
      return new Error(error.message)
    } finally {
      setLoading(false);
    }
  };

  const fetchTaskCounts = async () => {
    try {
      const response = await TasksService.getTaskCount();
      if (response.status === 200 && response.data.success) {
        const counts = response.data.data.reduce((acc, { status, count }) => {
          acc[status] = count;
          return acc;
        }, {});
        setTaskCounts(counts);
      } else {
        console.error('Error fetching task counts:', response);
      }
    } catch (error) {
      console.error('Error in fetching task counts:', error);
    }
  };
  

  useEffect(() => {
    fetchData();
    fetchTaskCounts();
  }, []);

  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const term = searchTerm.toLowerCase();
      const matchesSearchTerm = row.subject.toLowerCase().includes(term) ||
                                row.priority.toLowerCase().includes(term) ||
                                row.assignees.toLowerCase().includes(term) ||
                                row.tags.toLowerCase().includes(term);
      const matchesSubject = appliedFilters.subject === '' || row.subject.toLowerCase() === appliedFilters.subject.toLowerCase();
      const matchesPriority = appliedFilters.priority === '' || row.priority.toLowerCase() === appliedFilters.priority.toLowerCase();
      const matchesTags = appliedFilters.tags === '' || row.tags.toLowerCase().includes(appliedFilters.tags.toLowerCase());
      return matchesSearchTerm && matchesSubject && matchesPriority && matchesTags;
    });
  }, [searchTerm, appliedFilters, rows]);

  const paginatedRows = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = itemsPerPage === 'All' ? filteredRows.length : startIndex + parseInt(itemsPerPage, 10);
    return filteredRows.slice(startIndex, endIndex);
  }, [filteredRows, currentPage, itemsPerPage]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prevFilters => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setAppliedFilters(filters);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleSelectAllChange = (e) => {
    const isChecked = e.target.checked;
    if (isChecked && filteredRows.length > 0) {
      setSelectedRows(filteredRows.map(row => row.id));
      setShowConfirmModal(true);
    } else {
      setSelectedRows([]);
      setShowConfirmModal(false);
    }
  };

  const handleCheckboxChange = (rowId) => {
    setSelectedRows(prevSelectedRows =>
      prevSelectedRows.includes(rowId)
        ? prevSelectedRows.filter(id => id !== rowId)
        : [...prevSelectedRows, rowId]
    );

    if (!selectedRows.includes(rowId)) {
      setShowConfirmModal(true);
    } else if (selectedRows.length === 1) {
      setShowConfirmModal(false);
    }
  };

  const handleDelete = async (ids) => {
    try {

      for (const id of ids) {
        await TasksService.deleteTask(id);
      }

      setRows(prevRows => prevRows.filter(row => !ids.includes(row.id)));

      setSelectedRows([]);
      setShowConfirmModal(false);
    } catch (error) {
      console.error('Error deleting records:', error);
    }
  };

  const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));

  return (
    <div>
      <AppSidebar />

      <div className="main-content">
        <AppHeader />

        <div className="container-fluid">
          <div className='row justify-content-center'>
            <div className="col-12">
              <PageHeader title="Task Summary" button_label="Create Task" link_to="create" className="btn btn-primary" />
              <div className="card p-4">
                <div className="row">
                  {/* Task Not Started */}
                  <div className="col-md-2 col-sm-4 col-6 mb-3">
                    <div className='border-end pe-3'>
                      <h3 className='text-muted'><span className='text-secondary'>{taskCounts.not_started}</span> Not Started</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>{taskCounts.not_started}</span></p>
                    </div>
                  </div>
                  {/* Task In Progress */}
                  <div className="col-md-2 col-sm-4 col-6 mb-3">
                    <div className='border-end pe-3'>
                      <h3 className='text-info'><span className='text-secondary'>{taskCounts.in_progress}</span> In Progress</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>{taskCounts.in_progress}</span></p>
                    </div>
                  </div>
                  {/* Task Testing */}
                  <div className="col-md-2 col-sm-4 col-6 mb-3">
                    <div className='border-end pe-3'>
                      <h3 className='text-primary'><span className='text-secondary'>{taskCounts.testing}</span> Testing</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>{taskCounts.testing}</span></p>
                    </div>
                  </div>
                  {/* Task Awaiting Feedback */}
                  <div className="col-md-3 col-sm-4 col-6 mb-3">
                    <div className='border-end pe-3'>
                      <h3 className='text-warning'><span className='text-secondary'>{taskCounts.awaiting_feedback}</span> Awaiting Feedback</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>{taskCounts.awaiting_feedback}</span></p>
                    </div>
                  </div>
                  {/* Task Complete */}
                  <div className="col-md-2 col-sm-4 col-6 mb-3">
                    <div className=''>
                      <h3 className='text-success'><span className='text-secondary'>{taskCounts.completed}</span> Completed</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>{taskCounts.completed}</span></p>
                    </div>
                  </div>
                </div>
                <hr />
              </div>
              <div className="tab-content">
                <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                  <div className="card">
                    <div className="card-header">
                      <div className="row align-items-center">
                        <div className="col">
                          <form>
                            <div className="input-group input-group-flush input-group-merge input-group-reverse">
                              <input
                                className="form-control list-search"
                                type="search"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={handleSearchChange}
                              />
                              <span className="input-group-text">
                                <i className="fe fe-search" />
                              </span>
                            </div>
                          </form>
                        </div>
                        <div className="col-auto me-n3">
                          <form>
                            <select
                              className="form-select form-select-sm form-control-flush"
                              value={itemsPerPage}
                              onChange={handleItemsPerPageChange}
                            >
                              <option value="5">5 per page</option>
                              <option value="10">10 per page</option>
                              <option value="All">All Records</option>
                            </select>
                          </form>
                        </div>
                        <div className="col-auto">
                          <div className="dropdown">
                            <button
                              className="btn btn-sm btn-white"
                              type="button"
                              data-bs-toggle="dropdown"
                              data-bs-auto-close="inside"
                              aria-haspopup="true"
                              aria-expanded="false"
                            >
                              <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                            </button>

                            <form className="dropdown-menu dropdown-menu-end dropdown-menu-card " style={{ width: '550px' }} onSubmit={handleFilterSubmit}>
                              <div className="card-header">
                                <h4 className="card-header-title">Filters</h4>
                              </div>
                              <div className="card-body">
                                <div className="list-group list-group-flush mt-n4 ">
                                  <div className="list-group-item">
                                    <div className="row">
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="subject"
                                          value={filters.subject}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Subject"
                                        />
                                      </div>

                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="priority"
                                          value={filters.priority}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Priority"
                                        />
                                      </div>
                                    </div>
                                  </div>

                                  <div className="list-group-item">
                                    <div className="row">
                                      
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="tags"
                                          value={filters.tags}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Tags"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="card-footer">
                                <button className="btn btn-sm btn-primary" type="submit">Apply</button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="table-responsive">
                      {loading ? (
                        <div>Loading...</div>
                      ) : (
                        <table className="table table-hover table-sm">
                          <thead>
                            <tr>
                              <th scope="col">
                                <div className="form-check">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={selectedRows.length === paginatedRows.length && paginatedRows.length > 0}
                                    onChange={handleSelectAllChange}
                                    disabled={rows.length === 0}
                                  />
                                </div>
                              </th>
                              <th scope="col" />
                              <th scope="col">Subject</th>
                              <th scope="col">Start Date</th>
                              <th scope="col">Due Date</th>
                              <th scope="col">Priority</th>
                              <th scope="col">Tags</th>
                              <th scope="col">Description</th>
                              <th scope="col">Attachment</th>
                              <th scope="col">Assignees</th>
                              <th scope="col">Task Status</th>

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
                                      <NavLink to="/" className="dropdown-item">Assign</NavLink>
                                      <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                        e.preventDefault();
                                        setSelectedRows([row.id]);
                                        setShowConfirmModal(true);
                                      }}>Delete
                                      </NavLink>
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
                                  <span className="tables-priority">{row.priority}</span>
                                </td>
                                <td>
                                  <span className="tables-priority">{row.tags ?
                                    Array.isArray(JSON.parse(row.tags)) ?
                                      JSON.parse(row.tags).join(", ")
                                      : "Invalid tags format"
                                    : "No tags available"}
                                  </span>
                                </td>
                                <td>
                                  <span className="tables-description">{row.description}</span>
                                </td>
                                <td>
                                  <span className="tables-description">{row.attachment}</span>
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
                      )}
                    </div>

                    {/* Delete Confirmation Modal */}
                    <Modal show={showConfirmModal} onHide={() => setShowConfirmModal(false)}>
                      <Modal.Header closeButton>
                        <Modal.Title>Confirm Deletion</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>Are you sure you want to delete the selected item?</Modal.Body>
                      <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>Cancel</Button>
                        <Button
                          variant="danger"
                          onClick={() => {
                            handleDelete(selectedRows);
                          }}
                        >
                          Delete
                        </Button>
                      </Modal.Footer>
                    </Modal>

                    <div className="card-footer">
                      {totalPages > 1 && (
                        <nav aria-label="Page navigation">
                          <ul className="pagination">
                            <li className="page-item">
                              <button
                                className="page-link"
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                              >
                                Previous
                              </button>
                            </li>
                            {[...Array(totalPages)].map((_, index) => (
                              <li
                                key={index}
                                className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                              >
                                <button
                                  className="page-link"
                                  onClick={() => handlePageChange(index + 1)}
                                >
                                  {index + 1}
                                </button>
                              </li>
                            ))}
                            <li className="page-item">
                              <button
                                className="page-link"
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                              >
                                Next
                              </button>
                            </li>
                          </ul>
                        </nav>
                      )}
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
