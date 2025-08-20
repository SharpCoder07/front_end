import { useState, useEffect, useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import { toast } from 'react-toastify';
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
import SystemLogsService from '../../services/SystemLogsService';
import ViewData from '../../modals/ViewData';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils';
import Filters from '../../components/Filters';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';
import { MdClose } from "react-icons/md";

const SystemLogs = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const [appliedFilters, setAppliedFilters] = useState({});
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const { showFullSidebar } = useSidebar();
  const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
  }
  const columns = [
    { Header: 'Log ID', accessor: 'id' },
    { Header: 'Actioned By', accessor: 'user.name' },
    { Header: 'Activity', accessor: 'activity' },
    { Header: 'Action Time', accessor: 'createdAt' },
    { Header: 'Type', accessor: 'type' },
    { Header: 'Type ID', accessor: 'type_id' },
    { Header: 'IP Address', accessor: 'ip_address' },
    { Header: 'Log data', accessor: 'data' },
  ];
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
    setLoading(true);
    try {
      const params = {
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset,
        filters: appliedFilters,
      }

      // If date range selected, merge it into filters
      if (dateRange.startDate && dateRange.endDate) {
        params.filters["filters[start_date]"] = dateRange.startDate;
        params.filters["filters[end_date]"] = dateRange.endDate;
      } else {
        delete params.filters["filters[start_date]"];
        delete params.filters["filters[end_date]"];
      }

      const response = await SystemLogsService.getAllLogs(params);
      if (response.status === 200 && response.data.success) {
        setRows(response.data.data.systemLogs);
        setTotalPages(response.data.data.totalPages);
      } else {
        toast.error(response?.data?.message || "Error in fetching logs data:");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching call logs');
      console.error('Error fetching call logs', error);
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, currentPage, debouncedSearchTerm, itemsPerPage, offset, setCurrentPage, dateRange.startDate, dateRange.endDate]);

  useEffect(() => {
    fetchData();
  }, [appliedFilters, fetchData, dateRange, setCurrentPage]);

  const handleResetDateRange = () => {
    setDateRange({ startDate: null, endDate: null });
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleItemsPerPageChange = (e) => {
    setPageLimit(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterSubmit = (filters) => {
    setAppliedFilters(filters);
  };

  const filterFields = [
    { name: 'name', placeholder: 'Name', Dropdown: "yes" },
    { name: 'status', placeholder: 'Status', Dropdown: "yes" },
  ];


  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader title="System Logs" user={user}
                module="configuration" />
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
                              <option value="100">100 Records</option>
                            </select>
                          </form>
                        </div>
                        <div className="col-auto">
                          <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={SystemLogsService.getLogsFilter} />
                        </div>
                      </div>
                    </div>

                    {/* Common Table component*/}
                    <CommonTable
                      loading={loading}
                      columns={columns}
                      basePath="system-logs"
                      showCheckboxes={false}
                      showActions={false}
                      rows={rows}
                      handleView={(logId) => handleShowViewModal(logId)}
                      offset={offset}
                    />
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