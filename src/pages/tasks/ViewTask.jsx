import { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import TasksService from '../../services/TasksService';
import { useForm } from 'react-hook-form';
import UsersService from '../../services/UsersService';
import { toast } from 'react-toastify';
import Assign from '../../modals/Assign';
import ChangeStatusModal from '../../modals/ChangeStatus';
import ChangePriorityModal from './TaskModals/ChangePriority';
import RecentActivity from '../../components/RecentActivity';
import ViewCard from '../../components/viewcard/ViewCard';
import { useNavigate, useLocation } from "react-router-dom";
import { taskStatusOptions } from '../../utils/OptionUtils';
import { priorityOptions } from '../../utils/OptionUtils';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { LuUserPlus } from "react-icons/lu";
import { MdOutlineEdit } from "react-icons/md";
import { FiActivity } from "react-icons/fi";
import { FaArrowLeft } from 'react-icons/fa';

function ViewTask() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const { formState: { errors }, control, handleSubmit } = useForm();
  const { control: statusControl, handleSubmit: handleStatusSubmit } = useForm();
  const { control: priorityControl, handleSubmit: handlePrioritySubmit } = useForm();
  const [AssigneeList, setAssigneeList] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { showFullSidebar } = useSidebar();
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
  }

  const handleBack = () => {
    const filters = location.state?.filters || {};
    const page = location.state?.page || 1;
    const search = location.state?.search || '';
    const from = location.state?.from || '/tasks'; // default if no state
    navigate(from, {
      state: {
        filters,
        page,
        search,
      },
    });
    console.log("Back button clicked, navigating to:", from);
  };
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

  const taskFields = [
    { label: 'Subject', key: 'subject' },
    { label: 'Start Date', key: 'start_date' },
    { label: 'Due Date', key: 'due_date' },
    { label: 'Type', key: 'type' },
    { label: 'Tags', key: 'tags', render: renderTags },
    { label: 'Description', key: 'description' },
  ];


  const statusFields = [

    {
      label: 'Status',
      key: 'status',
      render: (status) => {
        const statusOption = taskStatusOptions.find(option => option.value === status);
        const badgeClass = statusOption ? statusOption.badgeClass : 'badge bg-secondary';
        const statusText = statusOption ? statusOption.label : 'Unknown';

        return <span className={`badge ${badgeClass}`}>{statusText}</span>;
      }
    },

    {
      label: 'Priority',
      key: 'priority',
      render: (priority) => {
        const priorityOption = priorityOptions.find(option => option.value === priority);
        const badgeClass = priorityOption ? priorityOption.badgeClass : 'badge bg-secondary';
        const priorityText = priorityOption ? priorityOption.label : 'Unknown';

        return <span className={`badge ${badgeClass}`}>{priorityText}</span>;
      }
    },

    {
      label: 'Assignees', key: 'users', render: (users) => users && users.length > 0
        ? users.map(user => user.name).join(', ')
        : 'No Assignees'
    },

  ]

  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showPriorityModal, setShowPriorityModal] = useState(false);
  const handleCloseAssignModal = () => setShowAssignModal(false);
  const handleShowAssignModal = () => setShowAssignModal(true);
  const handleCloseStatusModal = () => setShowStatusModal(false);
  const handleShowStatusModal = () => setShowStatusModal(true);
  const handleClosePriorityModal = () => setShowPriorityModal(false);
  const handleShowPriorityModal = () => setShowPriorityModal(true);
  const [showRecentActivity, setShowRecentActivity] = useState(false);
  const handleShowRecentActivity = () => setShowRecentActivity(true);
  const handleClosRecentActivity = () => setShowRecentActivity(false);
  const type = "task";

  useEffect(() => {
    const fetchTask = async () => {
      try {
        setLoading(true);
        const response = await TasksService.getTask(id);
        if (response.status) {
          setTask(response.data.data);
        } else {
          toast.error(response?.data?.message || "An error occurred fetching task");
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Error while fetching task');
        console.error('Error fetching task', error);
      } finally {
        setLoading(false);
      }
    };

    const fetchAssignees = async () => {
      try {
        const response = await UsersService.list();
        const assignees = response.data.data;

        const formattedAssigneeList = assignees.map((assignee) => ({
          value: assignee.id,
          label: assignee.name + ' - ' + assignee.email,
        }));
        setAssigneeList(formattedAssigneeList);
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Error in loading assignees');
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
          toast.error(taskResponse?.data?.message || 'Failed to update task');
        }
        toast.success(response?.data?.message || 'Task assigned to user successfully');
        handleCloseAssignModal();
      } else {
        toast.error(response?.data?.message || 'Failed to assign task');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while assigning task');
      console.error('Error assigning task', error);
    }
  };

  const onSubmitStatus = async (data) => {
    try {
      const response = await TasksService.changeTaskStatus(id, { data });
      if (response.status === 200) {
        setTask(prevTask => ({ ...prevTask, status: data.status }));
        toast.success(response?.data?.message || 'Task status updated successfully');
        handleCloseStatusModal();
      } else {
        toast.error(response?.data?.message || 'Failed to update task status');
      }
    } catch (error) {
      toast.error('An error occurred while updating the task status');
      toast.error(error?.response?.data?.message || error?.message || 'An error occurred while updating the task status');
      console.error('Error in updating the task status', error);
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
        toast.success(response?.data?.message || 'Task priority updated successfully');
        handleClosePriorityModal();
      } else {
        toast.error(response?.data?.message || 'Failed to update task priority');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'An error occurred while updating the task priority');
      console.error('Error updating the task priority', error);
    }
  };

  const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid custom-body-color">
          <div>
            <div className="d-flex align-items-center ">
              <button
                className="btn btn-sm btn-light me-2"
                onClick={handleBack}
                title="Back"
              >
                <FaArrowLeft />
              </button>
              <div className='float-end w-100'>
                <PageHeader
                  title={
                    <div className="mb-1">
                      {task?.company?.name || 'N/A'}
                    </div>
                  }
                  user={user}
                  module="tasks"
                  buttons={[
                    {
                      label: (
                        <span className="d-flex align-items-center gap-2">
                          <LuUserPlus size={15} />
                          Assign
                        </span>
                      ),
                      className: "btn btn-sm border border-dark",
                      attributes: { onClick: handleShowAssignModal }
                    },
                    hasAccess ? {
                      label: (
                        <span className="d-flex align-items-center gap-2">
                          <FiActivity size={15} />
                          Recent Activity
                        </span>
                      ),
                      className: hasAccess ? "btn btn-sm border border-dark ms-2" : null,
                      attributes: { onClick: handleShowRecentActivity }
                    } : null,

                    {
                      label: (
                        <span className="d-flex align-items-center gap-2">
                          <MdOutlineEdit size={15} />
                          Edit
                        </span>
                      ),
                      className: "btn btn-sm border border-dark ms-2",
                      to: `/tasks/${id}/edit`
                    },

                  ].filter(Boolean)}

                />
              </div>
            </div>

            <ViewCard data={task}
              handleShowStatusModal={handleShowStatusModal}
              handleShowPriorityModal={handleShowPriorityModal}
              fieldBox1={taskFields}
              fieldBox1Heading="Task Information"
              fieldBox3={statusFields}
              fieldBox3Heading="Status Information"
            />

            <RecentActivity
              type={type}
              show={showRecentActivity}
              onHide={handleClosRecentActivity}
            />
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
          status={taskStatusOptions}
          onSubmit={onSubmitStatus}
          errors={errors}
        />

        {/* Change Status Modal */}
        <ChangePriorityModal
          show={showPriorityModal}
          handleClose={handleClosePriorityModal}
          handleSubmit={handlePrioritySubmit}
          control={priorityControl}
          priority={priorityOptions}
          onSubmit={onSubmitPriority}
          errors={errors}
        />
      </div>
    </>
  );
}

export default ViewTask;
