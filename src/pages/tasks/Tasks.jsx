import React, { useState, useEffect, useMemo } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import TasksService from '../../services/TasksService';
import Table from './TaskComponents/Table';
import TaskCounts from './TaskComponents/TaskCounts';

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

  useEffect(() => {
    fetchData();
  }, [searchTerm]);

  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const matchesSubject = appliedFilters.subject === '' || row.subject.toLowerCase() === appliedFilters.subject.toLowerCase();
      const matchesPriority = appliedFilters.priority === '' || row.priority.toLowerCase() === appliedFilters.priority.toLowerCase();
      const matchesTags = appliedFilters.tags === '' || row.tags.toLowerCase().includes(appliedFilters.tags.toLowerCase());
      const matchesSearch = searchTerm === '' || row.subject.toLowerCase().includes(searchTerm.toLowerCase()) || row.priority.toLowerCase().includes(searchTerm.toLowerCase()) || row.tags.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesSearch && matchesSubject && matchesPriority && matchesTags;
    });
  }, [searchTerm, appliedFilters, rows]);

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

                    <Table
                      filteredRows={filteredRows}
                      loading={loading}
                      selectedRows={selectedRows}
                      setSelectedRows={setSelectedRows}
                      showConfirmModal={showConfirmModal}
                      setShowConfirmModal={setShowConfirmModal}
                      handleCheckboxChange={handleCheckboxChange}
                      handleDelete={handleDelete}
                      currentPage={currentPage}
                      setCurrentPage={setCurrentPage}
                      itemsPerPage={itemsPerPage}
                      updateTaskInRows={updateTaskInRows}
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