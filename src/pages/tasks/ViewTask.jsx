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
import Assign from '../../modals/Assign';
import ChangeStatusModal from '../../modals/ChangeStatus';
import ChangePriorityModal from './TaskModals/ChangePriority';
import {Button } from 'react-bootstrap';
function ViewTask() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { formState: { errors }, control, handleSubmit } = useForm();
  const { control: statusControl, handleSubmit: handleStatusSubmit } = useForm();
  const { control: priorityControl, handleSubmit: handlePrioritySubmit } = useForm();
  const [AssigneeList, setAssigneeList] = useState([]);
  
  const status = [
    { value: 'not_started', label: 'Not Started' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'on_hold', label: 'On Hold' },
    { value: 'awaiting_feedback', label: 'Awaiting Feedback' },
    { value: 'testing', label: 'Testing' },
  ];

  const priority = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
  ];

  // Modal state management
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showPriorityModal, setShowPriorityModal] = useState(false);

  const handleCloseAssignModal = () => setShowAssignModal(false);
  const handleShowAssignModal = () => setShowAssignModal(true);

  const handleCloseStatusModal = () => setShowStatusModal(false);
  const handleShowStatusModal = () => setShowStatusModal(true);

  const handleClosePriorityModal = () => setShowPriorityModal(false);
  const handleShowPriorityModal = () => setShowPriorityModal(true);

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
        const taskResponse = await TasksService.getTask(id);
        if (taskResponse.status) {
          setTask(taskResponse.data.data);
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



  const onSubmitStatus = async (data) => {
    try {
      const requestBody = {
        data: {
          status: data.status ? data.status.value : null
        }
      };

      const response = await TasksService.changeTaskStatus(id, requestBody);

      if (response.status === 200) {
        setTask(prevTask => ({ ...prevTask, status: data.status.value }));
        toast.success('Task status updated successfully');
        handleCloseStatusModal();
      } else {
        toast.error('Failed to update task status');
      }
    } catch (error) {
      toast.error('An error occurred while updating the task status');
    }
  };

  const onSubmitPriority = async (data) => {
    try {
      const requestBody = {
        data: {
          priority: data.priority ? data.priority.value : null
        }
      };

      const response = await TasksService.changeTaskPriority(id, requestBody);

      if (response.status === 200) {
        setTask(prevTask => ({ ...prevTask, priority: data.priority.value }));
        toast.success('Task priority updated successfully');
        handleClosePriorityModal();
      } else {
        toast.error('Failed to update task priority');
      }
    } catch (error) {
      toast.error('An error occurred while updating the task priority');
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
              button_label2="Assign"
              buttonAttributes2={{ onClick: handleShowAssignModal }}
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
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between">
                            <label className="form-label custom-font-color">Subject:</label>
                            <label>{task?.subject || 'Subject not found'}</label>
                          </div> 
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between">
                            <label className="form-label custom-font-color">Start Date:</label>
                            <label>{task?.start_date || 'Start date not found'}</label>
                          </div>
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between">
                            <label className="form-label custom-font-color">Due Date:</label>
                            <label>{task?.due_date || 'Due date not found'}</label>
                          </div>
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between">
                            <label className="form-label custom-font-color">Tags:</label>
                            <label>
                              {task.tags ? Array.isArray(JSON.parse(task.tags)) ? JSON.parse(task.tags).join(", ") : "Invalid tags format" : "No tags available"}
                            </label>
                          </div>
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between">
                            <label className="form-label custom-font-color">Description:</label>
                            <label>{task?.description || 'Description not found'}</label>
                          </div>
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between">
                            <label className="form-label custom-font-color">Type:</label>
                            <label>{task?.type || 'Type not found'}</label>
                          </div>
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between align-items-center">
                            <label className="form-label custom-font-color">Priority:</label>
                            <div>
                            <label>{task?.priority || 'Priority not found'}</label>
                            <span><Button size="sm" className="btnC align-baseline">
                                  <FaRegEdit size={15} onClick={handleShowPriorityModal} /></Button>
                            </span>
                            </div>
                          </div>
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between align-items-center">
                            <label className="form-label custom-font-color">Status:</label>
                            <div>
                            <label>{task?.status || 'Status not found'}</label>
                            <span><Button size="sm" className="btnC align-baseline">
                                  <FaRegEdit size={15} onClick={handleShowStatusModal} /></Button>
                            </span>
                            </div>
                          </div>
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between align-items-center">
                            <label className="form-label custom-font-color">Assignees:</label>
                            <label className="form-label fw-normal">
                              {task.users && task.users.length > 0
                                ? task.users.map(user => user.name).join(", ")
                                : "No assignees"}
                            </label>
                          </div>
                        </div>
                        <div className="col-12 col-md-6">
                          <div className="form-group d-flex justify-content-between">
                            <label className="form-label custom-font-color">Attachment:</label>
                            <label>{task?.attachment || 'Attachment not found'}</label>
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
        <Assign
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

         {/* Change Status Modal */}
         <ChangePriorityModal
          show={showPriorityModal}
          handleClose={handleClosePriorityModal}
          handleSubmit={handlePrioritySubmit}
          control={priorityControl}
          priority={priority}
          onSubmit={onSubmitPriority}
          errors={errors}
        />

        <ToastContainer />
      </div>
    </>
  );
}

export default ViewTask;
