import React, { useState, useEffect, useMemo, useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import { toast, ToastContainer } from 'react-toastify';
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
import SystemLogsService from '../../services/SystemLogsService';
import ViewData from '../../modals/ViewData';

const SystemLogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    type: '',
    actioned_by: '',
  });
  const columns = [
    { Header: 'Log ID', accessor: 'id' },
    { Header: 'Actioned By', accessor: 'user.name' },
    { Header: 'Action Time', accessor: 'createdAt' },
    { Header: 'Type', accessor: 'type' },
    { Header: 'Type ID', accessor: 'type_id' },
    { Header: 'IP Address', accessor: 'ip_address' },
    { Header: 'Log data', accessor: 'data' }, 
  ];
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [rows, setRows] = useState([]);
  const [logId, setLogId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showViewModal, setShowViewModal] = useState(false);
  const handleShowViewModal = (id) => {
    setLogId(id);  
    setShowViewModal(true);
  };
  const handleCloseViewModal = () => {
      setShowViewModal(false);
  };
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await SystemLogsService.getAllLogs();
      if (response.status === 200 && response.data.success) {
        setRows(response.data.data.systemLogs);
      } else {
        console.error('Error in fetching logs data:', response);
        toast.error('Error fetching logs data :', response);
      }
    } catch (error) {
      toast.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const matchesSearch = searchTerm === '' ||
      row?.type?.toLowerCase().includes(searchTerm.toLowerCase()) 
    //   ||
    //   row?.actioned_by?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = !appliedFilters?.type || row?.type?.toLowerCase().includes(appliedFilters?.type?.toLowerCase());
      const matchesActionedBy = !appliedFilters?.actioned_by || row?.actioned_by?.toLowerCase().includes(appliedFilters?.actioned_by?.toLowerCase());
      
      return matchesSearch && matchesType && matchesActionedBy;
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

  const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader title="System Logs" />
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
                                          name="type"
                                          value={filters?.type || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Type"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="actioned_by"
                                          value={filters?.actioned_by || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Actioned By"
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

                    {/* Common Table component*/}
                    <CommonTable
                    loading={loading}
                    paginatedRows={paginatedRows}
                    columns={columns}
                    basePath="system-logs"
                    showCheckboxes={false}
                    showActions={false} 
                    handleShowViewModal={(logId) => handleShowViewModal(logId)}
                  />
                  <ToastContainer />

                    {/* Pagination Component */}
                    <Pagination
                     currentPage={currentPage}
                     totalPages={totalPages}
                     setCurrentPage={setCurrentPage}
                     />

                     {/* {ViewData Component} */}
                     <ViewData
                      show={showViewModal}
                      onCancel={handleCloseViewModal}
                      rows={rows}
                      showAllLogs={true}
                      logId={logId}
                      />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SystemLogs;