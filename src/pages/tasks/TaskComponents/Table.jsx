import React, { useState, useEffect } from 'react';
import {NavLink } from 'react-router-dom';
import DeleteModal from '../TaskModals/DeleteModal';
import AssignTaskModal from '../TaskModals/AssignModal';
import UsersService from '../../../services/UsersService';
import TasksService from '../../../services/TasksService';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';

const Table = ({
  filteredRows,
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
  updateTaskInRows
}) => {
  const [task, setTask] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [AssigneeList, setAssigneeList] = useState([]);
  const { formState: { errors }, control, handleSubmit } = useForm();

  useEffect(() => {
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

    fetchAssignees();
  }, []);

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

  const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));

  const startIndex = (currentPage - 1) * parseInt(itemsPerPage, 10);
  const endIndex = startIndex + parseInt(itemsPerPage, 10);
  const currentRows = filteredRows.slice(startIndex, endIndex);

  const handleShowAssignModal = (taskId) => {
    setSelectedRows([taskId]);
    setShowAssignModal(true);}
  const handleCloseAssignModal = () => setShowAssignModal(false);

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
                <th scope="col">Task Status</th>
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
                    <NavLink to={`/tasks/${row.id}`}><span className="tables-subject">{row.subject}</span></NavLink>
                  </td>
                  <td>
                    <span className="tables-start_date">{row.start_date}</span>
                  </td>
                  <td>
                    <span className="tables-due_date">{row.due_date}</span>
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
                  <td>
                    <span className="tables-description">{row.attachment}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ToastContainer />

          {showConfirmModal && (
            <DeleteModal
              selectedRows={selectedRows}
              setShowConfirmModal={setShowConfirmModal}
              handleDelete={handleDelete}
            />
          )}

          {/* Assign Task Modal */}
          <AssignTaskModal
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
  );
};

export default Table;
