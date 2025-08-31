import { useState, useEffect, useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import Assign from '../../modals/Assign';
import Import from '../../modals/Import';
import UsersService from '../../services/UsersService';
import ProfilingService from '../../services/ProfilingService';
import ChangeStatusModal from '../../modals/ChangeStatus';
import CommonTable from '../../components/CommonTable';
import Pagination from '../../components/Pagination';
import Filters from '../../components/Filters';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils'
import { profilingStatusOptions } from '../../utils/OptionUtils';
import ConfirmModal from '../../modals/ConfirmModal';
import usePreservedFilters from '../../hooks/usePreservedFilters';
import FvAssign from '../../modals/FvAssign';
import Kanban from '../../components/kanban';
import { PiSquaresFour } from "react-icons/pi";
import { MdFormatListBulleted, MdOutlineKeyboardDoubleArrowRight, MdClose } from "react-icons/md";
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import { Link } from 'react-router-dom';
import MaskedField from '../../components/MaskedField';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';

const Profiling = ({ type, removeCreateButton }) => {
  const { appliedFilters, currentPage, setCurrentPage, searchTerm, setSearchTerm, handleFilterSubmit } = usePreservedFilters("/profiling");
  const [totalPages, setTotalPages] = useState(1);
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const { control: statusControl, handleSubmit: handleStatusSubmit, register: statusRegister, formState: { errors: statusErrors } } = useForm();
  const [selectedProfileId, setSelectedProfileId] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'kanban'
  const [kanbanData, setKanbanData] = useState({});
  const [defaultView, setDefaultView] = useState(localStorage.getItem('defaultView') || 'table');
  const statusColumn = [
    'pending', 'convert', 'verified', 'unverified',
  ];

  const columns = [
    { Header: '', accessor: '', sample: 'Sample Data' },
    { Header: '#', accessor: 'id', sample: 'Sample Data' },
    { Header: 'Company', accessor: 'company', sample: 'Sample Data', freeze: true },
    { Header: 'Name', accessor: 'name', sample: 'Sample Data' },
    { Header: 'Email', accessor: 'email', sample: 'Sample Data' },
    { Header: 'Phone No', accessor: 'phone', sample: 'Sample Data' },
    { Header: 'Mobile No', accessor: 'mobile_no', sample: 'Sample Data' },
    // { Header: 'Department', accessor: 'department', sample: 'Sample Data' },
    // { Header: 'Designation', accessor: 'designation', sample: 'Sample Data' },
    { Header: 'Source', accessor: 'source', sample: 'Sample Data' },
    { Header: 'Status', accessor: 'status', sample: 'Sample Data' },
    { Header: 'City', accessor: 'city', sample: 'Sample Data' },
    { Header: 'State', accessor: 'state', sample: 'Sample Data' },
    { Header: 'Rescheduled', accessor: 'callLogs', sample: 'Sample Data' },
    { Header: 'Created By', accessor: 'createdBy', sample: 'Sample Data' },
    { Header: 'Assigned To', accessor: 'assignedTo', sample: 'Sample Data' },
    { Header: 'Assigned By', accessor: 'assignedBy', sample: 'Sample Data' },
    { Header: 'Field Visit Assigned To', accessor: 'fvAssignedTo', sample: 'Sample Data' },
    { Header: 'Field Visit Assigned By', accessor: 'fvAssignedBy', sample: 'Sample Data' },
    { Header: 'Action', accessor: 'action', sample: 'Sample Data', buttons: ['delete'] }
  ];
  const instructions = [
    "Your file data should be in the format below. The first line of your file should be the column headers as in the table example. Also make sure that your file is UTF-8 to avoid unnecessary encoding problems.",
    "If the column you are trying to import is date, make sure that it is formatted as Y-m-d (e.g., 2024-09-05).",
    "Based on your data unique validation configured options, the lead won't be imported if: Lead company already exists. If you still want to import all data, uncheck all unique validation fields."
  ];
  const [selectedRows, setSelectedRows] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showFvAssignModal, setShowFvAssignModal] = useState(false);
  const { formState: { errors }, control, handleSubmit } = useForm();
  const { control: fvAssignController, handleSubmit: fvAssignHandleSubmit } = useForm();
  const [assigneeList, setAssigneeList] = useState([]);
  const [showImportModal, setShowImportModal] = useState(false);
  const handleCloseImportModal = () => setShowImportModal(false);
  const handleShowImportModal = () => setShowImportModal(true);
  const [user, setUser] = useState({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [superAdmin, setSuperAdmin] = useState(false);
  const { showFullSidebar } = useSidebar();
  const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset,
        filters: appliedFilters ?? {},
        type: type,
      };

      // If date range selected, merge it into filters
      if (dateRange.startDate && dateRange.endDate) {
        params.filters["filters[start_date]"] = dateRange.startDate;
        params.filters["filters[end_date]"] = dateRange.endDate;
      } else {
        delete params.filters["filters[start_date]"];
        delete params.filters["filters[end_date]"];
      }

      // For Kanban view
      if (viewMode === "kanban") {
        params.groupBy = "status";
      }

      const response = await ProfilingService.getAllProfiling(params);

      if (response.status === 200 && response.data.success) {
        const profilingData = response.data.data;
        if (viewMode === "kanban") {
          setKanbanData(profilingData?.data);
        } else {
          setRows(profilingData?.data);
          setTotalPages(profilingData?.totalPages);
          const backendPage = profilingData?.currentPage;
          if (typeof backendPage === "number" && backendPage !== currentPage) {
            setCurrentPage(backendPage);
          }
        }
      } else {
        toast.error(response?.data?.message || "Error fetching profilings data");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Error fetching profilings data");
      console.error("Error in fetching profilings data:", error);
    } finally {
      setLoading(false);
    }
  }, [itemsPerPage, debouncedSearchTerm, offset, appliedFilters, type, viewMode, currentPage, setCurrentPage, dateRange.startDate, dateRange.endDate,
  ]);

  useEffect(() => {
    fetchData();
    setViewMode(defaultView);
  }, [appliedFilters, fetchData, defaultView, dateRange, setCurrentPage]);


  const handleResetDateRange = () => {
    setDateRange({ startDate: null, endDate: null });
  };

  const [visibleField, setVisibleField] = useState({
    type: null,   // 'email' or 'phone'
    id: null      // item id
  });

  const toggleVisibility = (id, field) => {
    setVisibleField((prev) => {
      // If the same item/field is already visible, hide it
      if (prev.id === id && prev.type === field) {
        return { id: null, type: null };
      }
      // Otherwise, show the new one and hide others
      return { id, type: field };
    });
  };

  const renderCard = (item) => {
    return (
      <div className="card-body pt-3 pb-2 px-3">
        <div className="d-flex justify-content-between">
          <h4 className="mb-1 fs-5">Name :</h4>
          <h5 className="mb-1 text-secondary fw-normal">{item.name || 'N/A'}</h5>
        </div>
        <div className="d-flex justify-content-between">
          <h4 className="mb-1 fs-5">Phone :</h4>
          <h5 className="mb-1 text-secondary fw-normal">
            <MaskedField
              value={item.phone || item.mobile_no || 'N/A'}
              isUnmasked={visibleField.id === item.id && visibleField.type === 'phone'}
              onToggle={() => toggleVisibility(item.id, 'phone')}
              maskFn={maskPhone}
            />
          </h5>
        </div>
        <div className="d-flex justify-content-between">
          <h4 className="mb-1 fs-5">Email :</h4>
          <h5 className="mb-1 text-secondary fw-normal">
            <MaskedField
              value={item.email || 'N/A'}
              isUnmasked={visibleField.id === item.id && visibleField.type === 'email'}
              onToggle={() => toggleVisibility(item.id, 'email')}
              maskFn={maskEmail}
            />
          </h5>
        </div>
        <div className="text-end py-2">
          <Link to={`/profiling/${item.id}`} className="btn btn-sm btn-outline-primary rounded-pill border-0 fs-6">
            View More <MdOutlineKeyboardDoubleArrowRight />
          </Link>
        </div>
      </div>
    );
  };

  const handleStatusChange = async (profile, fromStatus, toStatus) => {
    try {
      await ProfilingService.changeProfilingStatus(profile.id, {
        data: { status: toStatus }
      });

      // Update UI after success
      setKanbanData(prev => {
        const updated = { ...prev };
        updated[fromStatus] = (updated[fromStatus] || []).filter(item => item.id !== profile.id);
        updated[toStatus] = [profile, ...(updated[toStatus] || [])];
        return updated;
      });
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleViewChange = (view) => {
    setViewMode(view);
    setDefaultView(view);
    localStorage.setItem('defaultView', view); // Persisting the preference
  };

  const fetchAssignees = async () => {
    try {
      const response = await UsersService.list();
      const formattedAssigneeList = response.data.data.map(assignee => ({
        value: assignee.id,
        label: assignee.name + ' - ' + assignee.email,
      }));
      setAssigneeList(formattedAssigneeList);
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to load assignees');
      console.error('Failed to load assignees', error);
    }
  };

  const onSubmit = async (data) => {
    console.log("Data is ", data)
    const assigneeIds = data?.assignee.map((assignee) => assignee.value);

    try {
      for (let profileId of selectedRows) {
        const requestBody = {
          data: {
            assigned_to: assigneeIds,
          },
        };

        const response = await ProfilingService.profilingAssignToUser(profileId, requestBody);

        if (response.status === 200) {
          const profileResponse = await ProfilingService.getProfiling(profileId);
          if (profileResponse.status) {
            toast.success(profileResponse?.data?.message || "Profiles assigned successfully");
            updateProfileInRows(profileResponse.data.data);
          }
        } else {
          toast.error(response?.data?.message || `Failed to assign profile ID ${profileId}`);
        }
      }

      handleCloseAssignModal();
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "An error occurred while assigning profiles.");
      console.error('Error assigning profiles:', error);
    }
  };


  const onSubmitFvAssignee = async (data) => {
    try {
      console.log("data is ", data.fv)
      const fvAssigneeId = data?.fvAssignee?.value;
      for (let profileId of selectedRows) {
        const requestBody = {
          data: {
            fv_assigned_to: fvAssigneeId,
          },
        };
        const response = await ProfilingService.profilingFvAssignToUser(profileId, requestBody);
        if (response.status === 200) {
          const profileResponse = await ProfilingService.getProfiling(profileId);
          if (profileResponse.status) {
            toast.success(profileResponse?.data?.message || "Profiles field visit assigned successfully");
            updateProfileInRows(profileResponse.data.data);
          }
        } else {
          toast.error(response?.data?.message || `Failed to field visit assign profile ID ${profileId}`);
        }
      }

      handleCloseFvAssignModal();
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "An error occurred while field visit assigning profiles.");
      console.error('Error in field visit assigning profiles:', error);
    }
  };
  const handleUserData = (user) => {
    setUser(user);
    setSuperAdmin(user?.is_super_admin || false);
  }
  const onSubmitStatus = async (data) => {
    if (!selectedProfileId) return;
    try {
      const response = await ProfilingService.changeProfilingStatus(selectedProfileId, { data });

      if (response.status === 200) {
        setRows(prevRows => prevRows.map(row =>
          row.id === selectedProfileId ? { ...row, status: data.status } : row
        ));
        toast.success(response?.data?.message || "Profile status updated successfully");
        handleCloseStatusModal();
      }
      else {
        toast.error(response?.data?.message || "Error updating profile status");
      }

    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error in updating profile status');
      console.error('Error updating profile status', error);

    }
  };

  const handleShowStatusModal = (profileId) => {
    setSelectedProfileId(profileId);
    setShowStatusModal(true);
  };

  const handleCloseStatusModal = () => {
    setShowStatusModal(false);
    setSelectedProfileId(null);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  };

  const handleShowAssignModal = async (profileIds) => {
    setSelectedRows(profileIds);
    await fetchAssignees();
    setShowAssignModal(true);
  }
  const handleShowFvAssignModal = async (profileIds) => {
    setSelectedRows(profileIds);
    await fetchAssignees();
    setShowFvAssignModal(true);
  }
  const handleCloseAssignModal = () => {
    setShowAssignModal(false);
    setSelectedRows([]);
  };
  const handleCloseFvAssignModal = () => {
    setShowFvAssignModal(false);
    setSelectedRows([]);
  };
  const handleSelectAllChange = (e) => {
    const isChecked = e.target.checked;
    if (isChecked && rows.length > 0) {
      setSelectedRows(rows.map(row => row.id));
    } else {
      setSelectedRows([]);

    }
  };

  const handleCheckboxChange = (rowId) => {
    setSelectedRows(prevSelectedRows =>
      prevSelectedRows.includes(rowId)
        ? prevSelectedRows.filter(id => id !== rowId)
        : [...prevSelectedRows, rowId]
    );

    if (!selectedRows.includes(rowId)) {

    } else if (selectedRows.length === 1) {

    }
  };

  const updateProfileInRows = (updatedProfile) => {
    setRows(prevRows =>
      prevRows.map(row => (row.id === updatedProfile.id ? updatedProfile : row))
    );
  };

  const refreshData = () => {
    fetchData();
  };

  const filterFields = [
    { name: 'company', placeholder: 'Company', Dropdown: "yes" },
    { name: 'name', placeholder: 'Name', Dropdown: "yes" },
    { name: 'email', placeholder: 'Email', Dropdown: "yes" },
    { name: 'phone', placeholder: 'Phone No', Dropdown: "yes" },
    { name: 'mobile_no', placeholder: 'Mobile No', Dropdown: "yes" },
    // { name: 'department', placeholder: 'Department' , Dropdown : "no" },
    { name: 'designation', placeholder: 'Designation', Dropdown: "no" },
    { name: 'source', placeholder: 'Source', Dropdown: "yes", },
    { name: 'industry_type', placeholder: 'Industry Type', Dropdown: "yes" },
    { name: 'status', placeholder: 'Status', Dropdown: "yes", options: profilingStatusOptions },
    { name: 'city', placeholder: 'City', Dropdown: "yes" },
    { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
    { name: 'assigned_to', placeholder: 'Assigned To', Dropdown: "yes" },
    { name: 'assigned_by', placeholder: 'Assigned By', Dropdown: "yes" },
    { name: 'unassigned', placeholder: 'Check Unassigned', Dropdown: "yes" },
    // { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
    // { name: 'end_date', placeholder: 'End Date', DateDropdown: "yes" },

  ];

  const handleDelete = async (id) => {
    setSelectedProfileId(id);
    setShowConfirmModal(true);
  }
  const onDelete = async (id) => {
    try {
      const response = await ProfilingService.deleteProfiling(id);
      if (response.status === 200) {
        toast.success(response?.data?.message || "Profile deleted successfully");
        refreshData();
        return true;
      } else {
        toast.error(response?.data?.message || "An error occurred deleting profile data");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error deleting profile data');
      console.error('Error deleting profile data', error);
    }
  }

  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader
                title={type ? "verified" : "Profiling"}
                user={user}
                module="profiling"
                buttons={[
                  type === "verified" || removeCreateButton
                    ? null
                    : {
                      label: "Create",
                      to: "create",
                      className: "btn btn-sm btn-primary me-2"
                    },
                  {
                    label: "Import Data",
                    className: "btn btn-sm btn-secondary",
                    attributes: { onClick: handleShowImportModal }
                  }
                ].filter(Boolean)}
                extraButtons={
                  Array.isArray(selectedRows) &&
                  selectedRows.length >= 1 &&
                  selectedRows.length <= rows.length && (
                    <button
                      className="btn btn-sm btn-danger me-2"
                      onClick={() => handleShowAssignModal?.(selectedRows)}
                    >
                      Assign Selected
                    </button>
                  )
                }
                viewToggleButton={
                  <div className="d-flex align-items-center">
                    {/* Table View Button */}
                    <button
                      className={`btn btn-sm me-1 ${viewMode === "table"
                          ? "btn-outline-primary active"
                          : "btn-outline-secondary"
                        }`}
                      onClick={() => handleViewChange("table")}
                      title="Table View"
                    >
                      <MdFormatListBulleted size={20} />
                    </button>

                    {/* Kanban View Button */}
                    <button
                      className={`btn btn-sm ${viewMode === "kanban"
                          ? "btn-outline-primary active"
                          : "btn-outline-secondary"
                        }`}
                      onClick={() => handleViewChange("kanban")}
                      title="Kanban View"
                    >
                      <PiSquaresFour size={20} />
                    </button>
                  </div>
                }
              />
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
                        </div>
                        <div className="col-auto">
                          {/* Use the Filters component here */}
                          <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={ProfilingService.getProfilingFilter} />
                        </div>
                      </div>
                    </div>

                    {/* Common Table component*/}
                    {viewMode === 'table' ? (
                      <CommonTable
                        loading={loading}
                        rows={rows}
                        columns={columns}
                        onSelectAllChange={handleSelectAllChange}
                        onCheckboxChange={handleCheckboxChange}
                        selectedRows={selectedRows}
                        handleShowAssignModal={handleShowAssignModal}
                        handleShowFvAssignModal={handleShowFvAssignModal}
                        setSelectedRows={setSelectedRows}
                        basePath="profiling"
                        showLimitedOptions={false}
                        handleShowStatusModal={handleShowStatusModal}
                        offset={offset}
                        handleDelete={handleDelete}
                        superAdmin={superAdmin}
                        appliedFilters={appliedFilters}
                        currentPage={currentPage}
                        searchTerm={debouncedSearchTerm}
                        statusOptions={profilingStatusOptions}
                      />
                    ) : (
                      <Kanban
                        columnsOrder={statusColumn}
                        groupedItems={kanbanData}
                        loading={loading}
                        onStatusChange={handleStatusChange}
                        maskEmail={maskEmail}
                        maskPhone={maskPhone}
                        renderCard={renderCard}
                      />
                    )}
                    {/* Pagination Component */}
                    {viewMode === 'table' && (
                      <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        setCurrentPage={setCurrentPage}
                      />
                    )}

                    {/* Assign Modal */}
                    <Assign
                      show={showAssignModal}
                      handleClose={handleCloseAssignModal}
                      handleSubmit={handleSubmit}
                      control={control}
                      assigneeList={assigneeList}
                      onSubmit={onSubmit}
                      errors={errors}
                    />
                    <FvAssign
                      show={showFvAssignModal}
                      handleClose={handleCloseFvAssignModal}
                      handleSubmit={fvAssignHandleSubmit}
                      control={fvAssignController}
                      fvAssigneeList={assigneeList}
                      onSubmit={onSubmitFvAssignee}
                      errors={errors}
                    />
                    {/* Change Status Modal */}
                    <ChangeStatusModal
                      show={showStatusModal}
                      handleClose={handleCloseStatusModal}
                      handleSubmit={handleStatusSubmit}
                      control={statusControl}
                      status={profilingStatusOptions}
                      onSubmit={onSubmitStatus}
                      errors={statusErrors}
                      register={statusRegister}
                    />

                    {/* Import Modal */}
                    <Import
                      show={showImportModal}
                      handleClose={handleCloseImportModal}
                      refreshData={refreshData}
                      modalTitle="Import Profiling"
                      pageHeaderTitle="Profiling Data"
                      service={ProfilingService}
                      columns={columns}
                      instructions={instructions}
                      statusOptions={profilingStatusOptions}
                      sampleFileUrl="/assets/sample files/sample_profiling_import_file.xlsx"
                      sampleFileName="sample_profiling_import_file.xlsx"
                    />

                    {/* Confirmation Modal */}
                    {showConfirmModal && (
                      <ConfirmModal
                        show={showConfirmModal}
                        onCancel={() => setShowConfirmModal(false)}
                        onConfirm={async () => {
                          const success = await onDelete(selectedProfileId);
                          if (success) {
                            setShowConfirmModal(false);
                            setSelectedProfileId(null);
                          }
                        }}
                        heading="Delete Profile"
                        content="Are you sure you want to delete this profile?"
                        type="profiling"
                      />
                    )}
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

export default Profiling;