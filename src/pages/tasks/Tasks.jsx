import React, { useState, useEffect, useMemo, useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import TasksService from '../../services/TasksService';
import TaskCounts from './TaskComponents/TaskCounts';
import UsersService from '../../services/UsersService';
import { toast, ToastContainer } from 'react-toastify';
import { useForm } from 'react-hook-form';
import Assign from '../../modals/Assign';
import ConfirmModal from '../../modals/ConfirmModal';
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';

const Tasks = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    subject: '',
    priority: '',
    tags: '',
  });
  const columns = [
    { Header: '', accessor: '' },
    { Header: 'Subject', accessor: 'subject' },
    { Header: 'Start Date', accessor: 'start_date' },
    { Header: 'Due Date', accessor: 'due_date' },
    { Header: 'Description', accessor: 'description' },
    { Header: 'Priority', accessor: 'priority' },
    { Header: 'Assignees', accessor: 'assignees' },
    { Header: 'Status', accessor: 'status' },
    { Header: 'Type', accessor: 'type' },
    { Header: 'Tags', accessor: 'tags' },
    { Header: 'Attachment', accessor: 'attachment' }, 
  ];
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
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
      try {
        setLoading(true);
        const response = await TasksService.getAllTasks();
        if (response.status === 200 && response.data.success) {
          setRows(response.data.data.task || []);
          setTaskCounts(response?.data?.data?.counts);
          await fetchAssignees();
        } else {
          console.error('Error in fetching Tasks data:', response);
        }
      } catch (error) {
        console.error('Error fetching tasks:', error);
        toast.error(error?.response?.data?.message || error?.message);

      } finally {
        setLoading(false);
      }
    },[]);

    useEffect(() => {
    fetchData();
  }, [fetchData]);

  const fetchAssignees = async () => {
    try {
      const response = await UsersService.getAll();
      const formattedAssigneeList = response.data.data.map(assignee => ({
        value: assignee.id,
        label: assignee.name,
      }));
      setAssigneeList(formattedAssigneeList);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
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

        toast.success('Task assigned to user successfully');
        handleCloseAssignModal();
      } else {
        toast.error('Failed to assign task');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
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

  const handleReset = () => {
    setFilters();
    setAppliedFilters();
    fetchData();
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setAppliedFilters(filters);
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

  const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));

  return (
    <div>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className='row justify-content-center'>
            <div className="col-12">
              <PageHeader title="Task Summary" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
              <TaskCounts taskCounts={taskCounts} />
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
                                          value={filters?.subject || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Subject"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="priority"
                                          value={filters?.priority || ''}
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
                                          value={filters?.tags || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Tags"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="type"
                                          value={filters?.type || ''}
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
                                          value={filters?.status || ''}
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
                                <button className="btn btn-sm btn-secondary ms-2" type="button" onClick={handleReset}>Reset
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Common Table component*/}
                    <CommonTable
                    loading={loading}
                    paginatedRows={paginatedRows}
                    rows = {rows}
                    columns={columns}
                    onSelectAllChange={handleSelectAllChange}
                    selectedRows={selectedRows}
                    onCheckboxChange={handleCheckboxChange}
                    handleShowAssignModal = {handleShowAssignModal}
                    setSelectedRows = {setSelectedRows}
                    setShowConfirmModal ={setShowConfirmModal}
                    basePath="tasks"
                    />
                    <ToastContainer />
                          
                    {/* Confirm Modal */}
                    {showConfirmModal && (
                    <ConfirmModal
                      show={showConfirmModal}
                      onCancel={() => {
                        setShowConfirmModal(false);
                        setSelectedRows([]);
                      }}
                      onConfirm={() => handleDelete(selectedRows)}
                      id={selectedRows}
                      heading='Delete Task'
                      content='Are you sure you want to delete this task?'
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
                    {/* Pagination Component */}
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      setCurrentPage={setCurrentPage}
                    />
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