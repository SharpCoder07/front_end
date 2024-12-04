import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import TasksService from '../../services/TasksService';
import { FaRegEdit } from "react-icons/fa";
import { useForm } from 'react-hook-form';
import UsersService from '../../services/UsersService';
import { toast, ToastContainer } from 'react-toastify';
import AssignTaskModal from './Modals/AssignModal';
import ChangeStatusModal from './Modals/ChangeStatus'
function ViewTask() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { formState: { errors }, control, handleSubmit } = useForm();
  const { control: statusControl, handleSubmit: handleStatusSubmit } = useForm();

  const [AssigneeList, setAssigneeList] = useState([]);
  const status = [
    { value: 'not_started', label: 'Not Started' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'on_hold', label: 'On Hold' },
    { value: 'awaiting_feedback', label: 'Awaiting Feedback' },
    { value: 'testing', label: 'Testing' },
  ];

  // Modal state management
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);

  const handleCloseAssignModal = () => setShowAssignModal(false);
  const handleShowAssignModal = () => setShowAssignModal(true);

  const handleCloseStatusModal = () => setShowStatusModal(false);
  const handleShowStatusModal = () => setShowStatusModal(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await TasksService.getTask(id);
        if (response.status) {
          setTask(response.data.data);
        } else {
          setError(response.data.message);
        }
      } catch (error) {
        setError('Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    const fetchAssignees = async () => {
      try {
        const response = await UsersService.getAll();
        const assignees = response.data.data;

        const formattedAssigneeList = assignees.map((assignee) => ({
          value: assignee.id,
          label: assignee.name,
        }));

        setAssigneeList(formattedAssigneeList);
      } catch (err) {
        toast.error('Failed to load assignees');
      }
    };

    fetchTask();
    fetchAssignees();
  }, [id]);

  const onSubmit = async (data) => {
    const assigneeIds = data.assignee.map((assignee) => assignee.value);
    const requestBody = {
      data: {
        assignee: assigneeIds
      }
    };
    
    try {
      const response = await TasksService.taskAssignToUser(id, requestBody);
      
      if (response.status === 200) {
        // Assuming the response contains updated task data, including assignees
        setTask(prevTask => ({
          ...prevTask,
          users: response.data.data.users // Update the task's 'users' with the new assignees
        }));
        
        toast.success('Task assigned to user successfully');
        handleCloseAssignModal();  // Close the modal on success
      } else {
        toast.error('Failed to assign task');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    }
  };
  

  const onSubmitStatus = async (data) => {
    try {
      const requestBody = {
        data: {
          status: data.status ? data.status.value : null // Only send the value, not the whole object
        }
      };

      const response = await TasksService.changeTaskStatus(id, requestBody);

      if (response.status === 200) {
        // Update the task with the new status
        setTask(prevTask => ({ ...prevTask, status: data.status.value }));
        toast.success('Task status updated successfully');
        handleCloseStatusModal();  // Close the modal on success
      } else {
        toast.error('Failed to update task status');
      }
    } catch (error) {
      toast.error('An error occurred while updating the task status');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row">
            <PageHeader
              title="Task"
              button_label="Change Task Status"
              button_label2="Assign"
              buttonAttributes={{ onClick: handleShowStatusModal }}
              buttonAttributes2={{ onClick: handleShowAssignModal }}
              className="btn btn-primary me-1"
              className2="btn btn-info me-1"
            />
            <div className="container card p-5">
              <div>
                <NavLink className="float-end pb-4" to={`/tasks/${id}/edit`}>
                  <FaRegEdit size={20} />
                </NavLink>
              </div>
              <div className="row">
                                <div className="col-12 col-md-12 col-lg-8 mb-4">
                                    <div className="card p-4">
                                        <form>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Subject:</label>
                                                        <label>{task.subject}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Start Date:</label>
                                                        <label>{task.start_date}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Due Date:</label>
                                                        <label>{task.due_date}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Priority:</label>
                                                        <label>{task.priority}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Tags:</label>
                                                        <label>
                                                            {task.tags ? Array.isArray(JSON.parse(task.tags)) ? JSON.parse(task.tags).join(", ") : "Invalid tags format" : "No tags available"}
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Description:</label>
                                                        <label>{task.description}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Type:</label>
                                                        <label>{task.type}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Attachment:</label>
                                                        <label>{task.attachment}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Assignees:</label>
                                                        <label>{task.users && task.users.length > 0 ? task.users.map(user => user.name).join(", ") : "No assignees"}</label>
                                                    </div>
                                                </div>

                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Task Status:</label>
                                                        <label>{task.status}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>

                                <div className="col-12 col-md-12 col-lg-4 mb-4">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="card-header-title">Recent Activity</h4>
                                            <a className="small" href="#!">View all</a>
                                        </div>
                                        <div className="card-body">
                                            <div className="list-group list-group-flush list-group-activity my-n3">
                                                <div className="list-group-item">
                                                    <div className="row">
                                                        <div className="col-auto">
                                                            <div className="avatar avatar-sm">
                                                                <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                    <i className="fe fe-mail"></i>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col ms-n2">
                                                            <h5 className="mb-1">Launchday 1.4.0 update email sent</h5>
                                                            <p className="small text-gray-700 mb-0">Sent to all 1,851 subscribers over a 24-hour period</p>
                                                            <small className="text-body-secondary">2m ago</small>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
            </div>
          </div>
        </div>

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

        {/* Change Status Modal */}
        <ChangeStatusModal 
          show={showStatusModal} 
          handleClose={handleCloseStatusModal} 
          handleSubmit={handleStatusSubmit} 
          control={statusControl} 
          status={status} 
          onSubmit={onSubmitStatus}
          errors={errors}
        />

        <ToastContainer />
      </div>
    </>
  );
}

export default ViewTask;
