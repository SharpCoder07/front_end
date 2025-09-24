import { useState, useEffect, useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import TasksService from '../../services/TasksService';
import TaskCounts from './TaskComponents/TaskCounts';
import UsersService from '../../services/UsersService';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import Assign from '../../modals/Assign';
import ChangeStatusModal from '../../modals/ChangeStatus';
import ChangePriorityModal from './TaskModals/ChangePriority';
import CommonTable from '../../components/CommonTable';
import Pagination from '../../components/Pagination';
import Filters from '../../components/Filters';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils';
import { taskStatusOptions } from '../../utils/OptionUtils';
import { priorityOptions } from '../../utils/OptionUtils';
import ConfirmModal from '../../modals/ConfirmModal';
import usePreservedFilters from '../../hooks/usePreservedFilters';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';
import { MdClose } from "react-icons/md";
import { handleApiError } from '../../handlers/ValidationErrorHandler';

const Tasks = () => {
  const { appliedFilters, currentPage, setCurrentPage, searchTerm, setSearchTerm, handleFilterSubmit } = usePreservedFilters("/tasks");
  const pageLimit = PageLimit;
  const [totalPages, setTotalPages] = useState(1)
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100)
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showPriorityModal, setShowPriorityModal] = useState(false);
  const { control: statusControl, handleSubmit: handleStatusSubmit, register: statusRegister, formState: { errors: statusErrors } , setError : setStatusError } = useForm();
  const { control: priorityControl, handleSubmit: handlePrioritySubmit , formState: { errors: priorityErrors } , setError : setPriorityError } = useForm();
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [user, setUser] = useState({});
  const [superAdmin, setSuperAdmin] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const { showFullSidebar } = useSidebar();
  const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
  const handleUserData = (user) => {
    setUser(user);
    setSuperAdmin(user?.is_super_admin || false);
  }
  const columns = [
    { Header: '', accessor: '' },
    { Header: '#', accessor: 'id' },
    { Header: 'Subject', accessor: 'subject' },
    { Header: 'Start Date', accessor: 'start_date' },
    { Header: 'Due Date', accessor: 'due_date' },
    { Header: 'Description', accessor: 'description' },
    { Header: 'Priority', accessor: 'priority' },
    { Header: 'Assignees', accessor: 'assignees' },
    { Header: 'Status', accessor: 'status' },
    { Header: 'Type', accessor: 'type' },
    { Header: 'Tags', accessor: 'tags' },
    { Header: 'Created By', accessor: 'createdBy' },
    { Header: 'Action', accessor: 'action', buttons: ['delete'] },

  ];
  const [selectedRows, setSelectedRows] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [AssigneeList, setAssigneeList] = useState([]);
  const { formState: { errors }, control, handleSubmit } = useForm();
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [taskCounts, setTaskCounts] = useState({
    not_started: 0,
    in_progress: 0,
    completed: 0,
    on_hold: 0,
    canceled: 0,
    awaiting_feedback: 0,
    testing: 0,
  })

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset,
        filters: appliedFilters
      };

      // If date range selected, merge it into filters
      if (dateRange.startDate && dateRange.endDate) {
        params.filters["filters[start_date]"] = dateRange.startDate;
        params.filters["filters[end_date]"] = dateRange.endDate;
      } else {
        delete params.filters["filters[start_date]"];
        delete params.filters["filters[end_date]"];
      }

      const response = await TasksService.getAllTasks(params);
      if (response.status === 200 && response.data.success) {
        setRows(response.data.data.task || []);
        setTaskCounts(response?.data?.data?.counts);
        setTotalPages(response?.data?.data?.totalPages);
        setCurrentPage(response?.data?.data?.currentPage);
        await fetchAssignees();
      } else {
        toast.error(response?.data?.message || 'Error in fetching Tasks data');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching tasks');
      console.error('Error fetching tasks:', error);

    } finally {
      setLoading(false);
    }
  }, [itemsPerPage, debouncedSearchTerm, offset, appliedFilters, setTotalPages, setCurrentPage, dateRange.startDate, dateRange.endDate]);

  useEffect(() => {
    fetchData();
  }, [appliedFilters, fetchData, dateRange, setCurrentPage]);

  const handleResetDateRange = () => {
    setDateRange({ startDate: null, endDate: null });
  };

  const fetchAssignees = async () => {
    try {
      const response = await UsersService.list();
      const formattedAssigneeList = response.data.data.map(assignee => ({
        value: assignee.id,
        label: assignee.name + ' ' + assignee.email,
      }));
      setAssigneeList(formattedAssigneeList);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Failed to load assignees');
      console.error('Failed to load assignees');
    }
  };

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
          updateTaskInRows(taskResponse.data.data);
        } else {
          toast.error(taskResponse?.data?.message);
        }
        toast.success(taskResponse?.data?.message || 'Task assigned to user successfully');
        handleCloseAssignModal();
      } else {
        toast.error(response?.data?.message || 'Failed to assign task');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to assign task');
      console.error('Failed to assign task', error);
    }
  };

  const onSubmitStatus = async (data) => {
    try {

      const response = await TasksService.changeTaskStatus(selectedTaskId, { data });
      if (response.status === 200) {
        setRows(prevRows => prevRows.map(row =>
          row.id === selectedTaskId ? { ...row, status: data.status } : row
        ));
        toast.success(response?.data?.message || 'Task status updated successfully');
        handleCloseStatusModal();
      } else {
        toast.error(response?.data?.message || 'Failed to update task status');
      }
    } catch (error) {
      handleApiError(error, setStatusError)
      console.error('Error updating task', error);
    }
  };

  const onSubmitPriority = async (data) => {
    try {
      const requestBody = {
        data: {
          priority: data.priority ? data.priority.value : null
        }
      };

      const response = await TasksService.changeTaskPriority(selectedTaskId, requestBody);
      if (response.status === 200) {
        setRows(prevTask => prevTask.map(row =>
          row.id === selectedTaskId ? { ...row, priority: data.priority.value } : row
        ));
        toast.success(response?.data?.message || 'Task priority updated successfully');
        handleClosePriorityModal();
      } else {
        toast.error(response?.data?.message || 'Failed to update task priority');
      }
    } catch (error) {
      handleApiError(error, setPriorityError)
      console.error('Error updating the task priority', error);
    }
  };

  const handleShowStatusModal = (taskId) => {
    setSelectedTaskId(taskId);
    setShowStatusModal(true);
  };

  const handleCloseStatusModal = () => {
    setShowStatusModal(false);
    setSelectedTaskId(null);
  };

  const handleShowPriorityModal = (taskId) => {
    setSelectedTaskId(taskId);
    setShowPriorityModal(true);
  };

  const handleClosePriorityModal = () => {
    setShowPriorityModal(false);
    setSelectedTaskId(null);
  };


  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  };

  const handleShowAssignModal = (taskId) => {
    setSelectedRows([taskId]);
    setShowAssignModal(true);
  }
  const handleCloseAssignModal = () => {
    setShowAssignModal(false);
    setSelectedRows([]);
  }

  const updateTaskInRows = (updatedTask) => {
    setRows(prevRows =>
      prevRows.map(row => (row.id === updatedTask.id ? updatedTask : row))
    );
  };

  const handleDelete = async (taskId) => {
    setSelectedTaskId(taskId);
    setShowConfirmModal(true);
  }
  const onDelete = async ({ id }) => {
    try {
      if (!id) return;
      const response = await TasksService.deleteTask(id);
      if (response.status === 200) {
        toast.success(response.data.message || 'Task deleted successfully');
        setShowConfirmModal(false);
        setSelectedRows([]);
        fetchData();
      } else {
        toast.error(response.data.message || 'Failed to delete task');
        console.error('Failed to delete task:', response);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Error deleting task');
      console.error('Error deleting task:', error);
    }
  };
  const filterFields = [
    { name: 'subject', placeholder: 'Subject', Dropdown: "yes" },
    { name: 'priority', placeholder: 'Priority', Dropdown: "yes" },
    { name: 'type', placeholder: 'Type', Dropdown: "yes" },
    { name: 'status', placeholder: 'Status', Dropdown: "yes" },
    { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
    // { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
    // { name: 'end_date', placeholder: 'End Date', DateDropdown: "yes" },
  ];

  return (
    <div>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className='row justify-content-center'>
            <div className="col-12">
              <PageHeader
                  title="Task Summary"
                  user={user}
                  module="tasks"
                  buttons={[
                      {
                          label: "Create",
                          to: "/tasks/create",
                          className: "btn btn-sm btn-primary"
                      }
                  ]}
              />
              <TaskCounts taskCounts={taskCounts} />
              <div className="tab-content">
                <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                  <div className="card">
                    <div className="d-md-none mb-3 d-flex">
                      <DateRange value={dateRange} onDateChange={setDateRange} />
                      {dateRange?.startDate && dateRange?.endDate && (
                        <MdClose
                          size={30}
                          className="text-danger custom-cursor-pointer"
                          title="Reset Date Range"
                          onClick={handleResetDateRange}
                        />
                      )}
                    </div>
                    <div className="card-header">
                      <div className="row align-items-center">
                        <div className="col-12 col-md-4 d-none d-md-block">
                          <div className="d-flex align-items-center">
                            <label className="me-2 mb-0 fw-bold text-secondary">Duration </label>
                            <DateRange value={dateRange} onDateChange={setDateRange} />
                            {dateRange?.startDate && dateRange?.endDate && (
                              <MdClose
                                size={30}
                                className="text-danger custom-cursor-pointer"
                                title="Reset Date Range"
                                onClick={handleResetDateRange}
                              />
                            )}
                          </div>
                        </div>
                        <div className="col">
                          <div className="input-group input-group-flush input-group-merge input-group-reverse">
                            <input
                              className="form-control list-search border border-light ps-2"
                              type="search"
                              placeholder="Start typing to search"
                              value={searchTerm}
                              onChange={handleSearchChange}
                            />
                            <span className="input-group-text bg-light">
                              <i className="fe fe-search ps-3" />
                            </span>
                          </div>
                        </div>
                        <div className="col-auto me-n3">
                          <form>
                            <select
                              className="form-select form-select-sm form-control-flush"
                              value={itemsPerPage}
                              onChange={handleItemsPerPageChange}
                            >
                              <option value="20">20 per page</option>
                              <option value="40">40 per page</option>
                              <option value="60">60 per page</option>
                              <option value="100">100 per page</option>
                            </select>
                          </form>
                        </div>
                        <div className="col-auto">
                          {/* Use the Filters component here */}
                          <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={TasksService.getTasksFilter} />
                        </div>
                      </div>
                    </div>
                    {/* Common Table component*/}
                    <CommonTable
                      loading={loading}
                      rows={rows}
                      columns={columns}
                      selectedRows={selectedRows}
                      handleShowAssignModal={handleShowAssignModal}
                      setSelectedRows={setSelectedRows}
                      basePath="tasks"
                      handleShowStatusModal={handleShowStatusModal}
                      handleShowPriorityModal={handleShowPriorityModal}
                      offset={offset}
                      showCheckboxes={false}
                      superAdmin={superAdmin}
                      handleDelete={handleDelete}
                      appliedFilters={appliedFilters}
                      currentPage={currentPage}
                      searchTerm={debouncedSearchTerm}
                      statusOptions={taskStatusOptions}
                      priorityOptions={priorityOptions}
                    />
                    {/* Pagination Component */}
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      setCurrentPage={setCurrentPage}
                    />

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
                      errors={statusErrors}
                      register={statusRegister}
                    />

                    {/* Change Status Modal */}
                    <ChangePriorityModal
                      show={showPriorityModal}
                      handleClose={handleClosePriorityModal}
                      handleSubmit={handlePrioritySubmit}
                      control={priorityControl}
                      priority={priorityOptions}
                      onSubmit={onSubmitPriority}
                      errors={priorityErrors}
                    />

                    {/* Confirmation Modal for Delete */}
                    {showConfirmModal && (
                      <ConfirmModal
                        show={showConfirmModal}
                        onCancel={() => setShowConfirmModal(false)}
                        onConfirm={onDelete}
                        id={selectedTaskId}
                        title="Delete Task"
                        content="Are you sure you want to delete this task?"
                      />
                    )}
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