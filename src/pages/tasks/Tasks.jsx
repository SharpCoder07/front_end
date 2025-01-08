import React, { useState, useEffect, useMemo } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import TasksService from '../../services/TasksService';
import TaskCounts from './TaskComponents/TaskCounts';
import UsersService from '../../services/UsersService';
import { toast, ToastContainer } from 'react-toastify';
import { useForm } from 'react-hook-form';
import Assign from '../../modals/Assign';
import { NavLink } from 'react-router-dom';
import ConfirmDelete from '../../modals/ConfirmDelete';

const Tasks = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    subject: '',
    priority: '',
    tags: '',
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [AssigneeList, setAssigneeList] = useState([]);
  const { formState: { errors }, control, handleSubmit } = useForm();
  const [task, setTask] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await TasksService.getAllTasks({
        search: searchTerm,
      });
      if (response.status === 200 && response.data.success) {
        setRows(response.data.data.task || []);
      } else {
        console.error('Error in fetching Tasks data:', response);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAssignees = async () => {
    try {
      const response = await UsersService.getAll();
      const formattedAssigneeList = response.data.data.map(assignee => ({
        value: assignee.id,
        label: assignee.name,
      }));
      setAssigneeList(formattedAssigneeList);
    } catch (err) {
      console.error('Failed to load assignees');
    }
  };

  useEffect(() => {
    fetchData();
    fetchAssignees();
  }, [searchTerm]);

  const onSubmit = async (data) => {
    const assigneeIds = data.assignee.map((assignee) => assignee.value);
    const requestBody = {
      data: {
        assignee: assigneeIds,
      },
    };

    try {
      const taskId = selectedRows[0];
      const response = await TasksService.taskAssignToUser(taskId, requestBody);

      if (response.status === 200) {
        const taskResponse = await TasksService.getTask(taskId);
        if (taskResponse.status) {
          setTask(taskResponse.data.data);
          updateTaskInRows(taskResponse.data.data);
        } else {
          toast.error('Failed to update task');
        }

        toast.success('Task assigned to user successfully');
        handleCloseAssignModal();
      } else {
        toast.error('Failed to assign task');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    }
  };

  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const matchesSearch = searchTerm === '' ||
        row?.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.priority?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.tags?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.status?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSubject = !appliedFilters?.subject || row?.subject?.toLowerCase().includes(appliedFilters.subject.toLowerCase());
      const matchesPriority = !appliedFilters?.priority || row?.priority?.toLowerCase().includes(appliedFilters.priority.toLowerCase());
      const matchesTags = !appliedFilters?.tags || row?.tags?.toLowerCase().includes(appliedFilters?.tags?.toLowerCase());
      const matchesType = !appliedFilters?.type || row?.type?.toLowerCase().includes(appliedFilters?.type?.toLowerCase());
      const matchesStatus = !appliedFilters?.status || row?.status?.toLowerCase().includes(appliedFilters?.status?.toLowerCase());

      return matchesSearch && matchesSubject && matchesPriority && matchesTags && matchesType && matchesStatus;
    });
  }, [searchTerm, appliedFilters, rows]);

  const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));

  const startIndex = (currentPage - 1) * parseInt(itemsPerPage, 10);
  const endIndex = startIndex + parseInt(itemsPerPage, 10);
  const currentRows = filteredRows.slice(startIndex, endIndex);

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

  const handleShowAssignModal = (taskId) => {
    setSelectedRows([taskId]);
    setShowAssignModal(true);
  }
  const handleCloseAssignModal = () => setShowAssignModal(false);

  const updateTaskInRows = (updatedTask) => {
    setRows(prevRows =>
      prevRows.map(row => (row.id === updatedTask.id ? updatedTask : row))
    );
  };

  return (
    <div>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className='row justify-content-center'>
            <div className="col-12">
              <PageHeader title="Task Summary" button_label="Create Task" link_to="create" className="btn btn-primary" />
              <TaskCounts />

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
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="type"
                                          value={filters.type}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Type"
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
                                          name="status"
                                          value={filters.status}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Status"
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

                    {/* Table data */}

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
                                      checked={selectedRows.length === (filteredRows || []).length && (filteredRows || []).length > 0}
                                      onChange={(e) => {
                                        const isChecked = e.target.checked;
                                        if (isChecked) {
                                          setSelectedRows(filteredRows.map(row => row.id));
                                          setShowConfirmModal(true);
                                        } else {
                                          setSelectedRows([]);
                                          setShowConfirmModal(false);
                                        }
                                      }}
                                      disabled={(filteredRows || []).length === 0}
                                    />
                                  </div>
                                </th>
                                <th scope="col" />
                                <th scope="col">Subject</th>
                                <th scope="col">Start Date</th>
                                <th scope="col">Due Date</th>
                                <th scope="col">Description</th>
                                <th scope="col">Priority</th>
                                <th scope="col">Assignees</th>
                                <th scope="col">Status</th>
                                <th scope="col">Type</th>
                                <th scope="col">Tags</th>
                                <th scope="col">Attachment</th>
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
                                          handleShowAssignModal(row.id);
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
                                    <NavLink to={`/tasks/${row.id}`}><span className="tables-subject">{row?.subject || 'Subject not found'}</span></NavLink>
                                  </td>
                                  <td>
                                    <span className="tables-start_date">{row?.start_date || 'Start date not found'}</span>
                                  </td>
                                  <td>
                                    <span className="tables-due_date">{row?.due_date || 'Due date not found'}</span>
                                  </td>
                                  <td>
                                    <span className="tables-description">{row?.description || 'Description not found'}</span>
                                  </td>
                                  <td>
                                    <span className="tables-priority">{row?.priority || 'Priority not found'}</span>
                                  </td>
                                  <td>
                                    <span className="tables-description">{row.users && row.users.length > 0 ? row.users.map(user => user.name).join(", ") : "No assignees"}</span>
                                  </td>
                                  <td>
                                    <span className="tables-description">{row?.status || 'Status not found'}</span>
                                  </td>
                                  <td>
                                    <span className="tables-description">{row?.type || 'Type not found'}</span>
                                  </td>
                                  <td>
                                    <span className="tables-description">{row?.tags || 'Tags not found'}</span>
                                  </td>
                                  <td>
                                    <span className="tables-description">{row?.attachment || 'Attachment not found'}</span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <ToastContainer />

                          {showConfirmModal && (
                            <ConfirmDelete
                              show={showConfirmModal}
                              onCancel={() => setShowConfirmModal(false)}
                              onConfirm={() => handleDelete(selectedRows)}
                              id={selectedRows}
                              type="task"
                            />
                          )}

                          {/* Assign Task Modal */}
                          <Assign
                            show={showAssignModal}
                            handleClose={handleCloseAssignModal}
                            handleSubmit={handleSubmit}
                            control={control}
                            AssigneeList={AssigneeList}
                            onSubmit={onSubmit}
                            errors={errors}
                          />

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
                                    <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                                      <button className="page-link" onClick={() => setCurrentPage(index + 1)}>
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