import { useState, useEffect, useCallback } from 'react';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import CreateLead from './CreateLead';
import Assign from '../../modals/Assign';
import Import from '../../modals/Import';
import UsersService from '../../services/UsersService';
import LeadsService from '../../services/LeadsService';
import ChangeStatusModal from '../../modals/ChangeStatus';
import CommonTable from '../../components/CommonTable';
import Pagination from '../../components/Pagination';
import Filters from '../../components/Filters';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils'
import { leadSourceOptions, leadStatusOptions } from '../../utils/OptionUtils';
import ConfirmModal from '../../modals/ConfirmModal';
import Export from '../../modals/Export';
import { downloadBlobFile } from '../../handlers/ExportResponseHandler';
import ViewFieldData from '../../modals/ViewFieldData';
import usePreservedFilters from '../../hooks/usePreservedFilters';
import FvAssign from '../../modals/FvAssign';
import Kanban from '../../components/kanban';
import { PiSquaresFour } from "react-icons/pi";
import { MdFormatListBulleted, MdOutlineKeyboardDoubleArrowRight, MdClose } from "react-icons/md";
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import { Link } from 'react-router-dom';
import MaskedField from '../../components/MaskedField';
import { hasModulePermission } from '../../utils/UserAccess';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';
import { assignUnAssignOptions } from '../../utils/OptionUtils';
import { handleApiError } from '../../handlers/ValidationErrorHandler';

const Lead = () => {
  const { appliedFilters, currentPage, setCurrentPage, searchTerm, setSearchTerm, handleFilterSubmit } = usePreservedFilters("/leads");
  const [totalPages, setTotalPages] = useState(1);
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const { control: statusControl, handleSubmit: handleStatusSubmit, register: statusRegister, formState: { errors: statusErrors } , setError : setStatusError } = useForm();
  const { control: exportControl, handleSubmit: handleSubmitExport, setValue, watch, reset } = useForm();
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [viewFieldDataModal, setViewFieldDataModal] = useState(false);
  const [leadProducts, setLeadProducts] = useState([]);
  const { control: fvAssignController, handleSubmit: fvAssignHandleSubmit , formState: { errors: fvAssigneeErrors } , setError : setFvAssigneeError } = useForm();
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'kanban'
  const [kanbanData, setKanbanData] = useState({});
  const [defaultView, setDefaultView] = useState(localStorage.getItem('defaultView') || 'table');

  const statusColumn = [
    'open', 'call-done', 'in-progress', 'price-awaited', 'quotation-shared', 'follow-up', 'won',
    'loss',
  ];
  const [visibleField, setVisibleField] = useState({
    type: null,   // 'email' or 'phone'
    id: null      // item id
  });

  const columns = [
    { Header: '', accessor: '', sample: 'Sample Data' },
    { Header: '#', accessor: 'id', sample: 'Sample Data' },
    { Header: 'Company', accessor: 'company', sample: 'Sample Data', freeze: true },
    { Header: 'Products', accessor: 'products', sample: 'Sample Data', buttons: ['view'] },
    { Header: 'Name', accessor: 'name', sample: 'Sample Data' },
    { Header: 'Email', accessor: 'email', sample: 'Sample Data' },
    { Header: 'Phone No', accessor: 'phone', sample: 'Sample Data' },
    // { Header: 'Designation', accessor: 'designation', sample: 'Sample Data' },
    // { Header: 'Department', accessor: 'department', sample: 'Sample Data' },
    { Header: 'Status', accessor: 'status', sample: 'Sample Data' },
    { Header: 'Source', accessor: 'source', sample: 'Sample Data' },
    { Header: 'City', accessor: 'city', sample: 'Sample Data' },
    { Header: 'Rescheduled', accessor: 'callLogs', sample: 'Sample Data' },
    { Header: 'Assigned To', accessor: 'assignedTo', sample: 'Sample Data' },
    { Header: 'Assigned By', accessor: 'assignedBy', sample: 'Sample Data' },
    { Header: 'Field Visit Assigned To', accessor: 'fvAssignedTo', sample: 'Sample Data' },
    { Header: 'Field Visit Assigned By', accessor: 'fvAssignedBy', sample: 'Sample Data' },
    { Header: 'Created By', accessor: 'createdBy', sample: 'Sample Data' },
    { Header: 'Action', accessor: 'action', sample: 'Sample Data', buttons: ['delete'] },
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
  const { formState: { errors }, control, handleSubmit , setError } = useForm();
  const [assigneeList, setAssigneeList] = useState([]);
  const [showImportModal, setShowImportModal] = useState(false);
  const handleCloseImportModal = () => setShowImportModal(false);
  const handleShowImportModal = () => setShowImportModal(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const handleShowCreateModal = () => setShowCreateModal(true);
  const [user, setUser] = useState({});
  const [superAdmin, setSuperAdmin] = useState(false);
  const [tableError, setTableError] = useState('');
  const { showFullSidebar } = useSidebar();
  const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
  const handleUserData = (user) => {
    setUser(user);
    setSuperAdmin(user?.is_super_admin || false);
  }

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset,
        filters: appliedFilters ?? {},
      }

      // If date range selected, merge it into filters
      if (dateRange.startDate && dateRange.endDate) {
        params.filters["filters[start_date]"] = dateRange.startDate;
        params.filters["filters[end_date]"] = dateRange.endDate;
      } else {
        delete params.filters["filters[start_date]"];
        delete params.filters["filters[end_date]"];
      }

      // For Kanban view
      if (viewMode === 'kanban') {
        params.groupBy = 'status';
      }
      const response = await LeadsService.getAll(params);
      if (response.status === 200 && response.data.success) {
        const data = response?.data?.data;
        if (viewMode === 'kanban') {
          setKanbanData(data.leads);
        } else {
          setRows(data?.leads);
          setTotalPages(response?.data?.data?.totalPages);
          const backendPage = data?.currentPage;
          if (typeof backendPage === 'number' && backendPage !== currentPage) {
            setCurrentPage(backendPage);
          }
        }
      } else {
        toast.error(response?.data?.message || "Error in fetching leads data:");
      }
    } catch (error) {
      console.log("Error:", error);
      if (error?.response?.status === 403) {
        setTableError(error?.response?.data?.message || 'You do not have permission to view this module.');
      } else {
        toast.error(error?.response?.data?.message || error?.message || 'Failed to load lead data');
        console.error('Error fetching lead data:', error);
      }
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, debouncedSearchTerm, offset, appliedFilters, viewMode, setCurrentPage, dateRange.startDate, dateRange.endDate,]);


  useEffect(() => {
    fetchData();
    setViewMode(defaultView);
  }, [appliedFilters, defaultView, fetchData, dateRange, setCurrentPage]);

  const handleResetDateRange = () => {
    setDateRange({ startDate: null, endDate: null });
  };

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
          <Link to={`/leads/${item.id}`} className="btn btn-sm btn-outline-primary rounded-pill border-0 fs-6">
            View More <MdOutlineKeyboardDoubleArrowRight />
          </Link>
        </div>
      </div>
    );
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
    const assigneeIds = data.assignee.map((assignee) => assignee.value);

    console.log('Assigning leads to user IDs:', assigneeIds,);

    try {
      for (let leadId of selectedRows) {
        const requestBody = {
          data: {
            assigned_to: assigneeIds,
          },
        };

        const response = await LeadsService.leadAssignToUser(leadId, requestBody);

        if (response.status === 200) {
          const leadResponse = await LeadsService.get(leadId);
          if (leadResponse.status) {
            updateLeadInRows(leadResponse.data.data);
          }
          toast.success(response?.data?.message || 'lead assigned to user(s) successfully');

        } else {
          toast.error(response?.data?.message || `Failed to assign leads ID ${leadId}`);
        }
      }
      handleCloseAssignModal();
    } catch (error) {
       handleApiError(error, setError, 'Failed to assign lead', {
        assigned_to: 'assignee',
      });
      console.error('Error in assigning lead', error);
    }
  };


  const onSubmitFvAssignee = async (data) => {
    const fvAssigneeId = data?.fvAssignee?.value;
    try {
      for (let leadId of selectedRows) {
        const requestBody = {
          data: {
            fv_assigned_to: fvAssigneeId,
          },
        };
        const response = await LeadsService.leadFvAssignToUser(leadId, requestBody);
        if (response.status === 200) {
          const leadResponse = await LeadsService.get(leadId);
          if (leadResponse.status) {
            toast.success(leadResponse?.data?.message || "Lead field visit assigned successfully");
            updateLeadInRows(leadResponse.data.data);
          }
        } else {
          toast.error(response?.data?.message || `Failed to field visit assign lead ID ${leadId}`);
        }
      }
      handleCloseFvAssignModal();
    } catch (error) {
      handleApiError(error, setFvAssigneeError, 'Failed to assign field visit', {
        fv_assigned_to: 'fvAssignee',
      });
      console.error('Error in field visit assigning lead:', error);
    }
  };
  const onSubmitStatus = async (data) => {
    if (!selectedLeadId) return;
    try {
      const response = await LeadsService.changeLeadStatus(selectedLeadId, { data });
      if (response.status === 200) {
        const responseData = response?.data?.data;
        reset();
        setRows(prevRows => prevRows.map(row =>
          row.id === selectedLeadId ? { ...row, status: responseData.status } : row
        ));
        toast.success(response?.data?.message || "Lead status updated successfully");
        handleCloseStatusModal();
      }
      else {
        toast.error(response?.data?.message || "An error occurred while updating lead status");
      }
    } catch (error) {
      handleApiError(error, setStatusError);
      console.error('Error in updating lead status', error);
    }
  };

  const handleStatusChange = async (lead, fromStatus, toStatus) => {
    try {
      await LeadsService.changeLeadStatus(lead.id, {
        data: { status: toStatus }
      });

      // Update UI after success
      setKanbanData(prev => {
        const updated = { ...prev };
        updated[fromStatus] = (updated[fromStatus] || []).filter(item => item.id !== lead.id);
        updated[toStatus] = [lead, ...(updated[toStatus] || [])];
        return updated;
      });
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  };

  const handleShowAssignModal = (leadIds) => {
    fetchAssignees();
    setSelectedRows(leadIds);
    setShowAssignModal(true);
    reset();
  }
  const handleCloseAssignModal = () => {
    setShowAssignModal(false);
    setSelectedRows([]);
    reset();
  };
  const handleShowFvAssignModal = (leadIds) => {
    fetchAssignees();
    setSelectedRows(leadIds);
    setShowFvAssignModal(true);
  }
  const handleCloseFvAssignModal = () => {
    setShowFvAssignModal(false);
    setSelectedRows([]);
    reset();
  };
  const handleShowStatusModal = (leadId) => {
    setSelectedLeadId(leadId);
    setShowStatusModal(true);
  };

  const handleCloseStatusModal = () => {
    setShowStatusModal(false);
    setSelectedLeadId(null);
    reset();
  };
  const handleCloseCreateModal = () => {
    setShowCreateModal(false);
    reset();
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

  const updateLeadInRows = (updatedProfile) => {
    setRows(prevRows =>
      prevRows.map(row => (row.id === updatedProfile.id ? updatedProfile : row))
    );
  };

  const refreshData = () => {
    fetchData();
  };

  const filterFields = [
    { name: 'company', placeholder: 'Company', Dropdown: "yes" },
    { name: 'product_id', placeholder: 'Product', Dropdown: "yes" },
    { name: 'name', placeholder: 'Name', Dropdown: "yes" },
    { name: 'email', placeholder: 'Email', Dropdown: "yes" },
    { name: 'phone', placeholder: 'Phone no', Dropdown: "yes" },
    { name: 'designation', placeholder: 'Designation', Dropdown: "yes" },
    { name: 'status', placeholder: 'Status', options: leadStatusOptions, Dropdown: "yes" },
    { name: 'source', placeholder: 'Source', options: leadSourceOptions, Dropdown: "yes" },
    { name: 'website', placeholder: 'Website', Dropdown: "yes" },
    { name: 'city', placeholder: 'City', Dropdown: "yes" },
    { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
    { name: 'assigned_to', placeholder: 'Assigned To', Dropdown: "yes" },
    { name: 'assigned_by', placeholder: 'Assigned By', Dropdown: "yes" },
    { name: 'fv_assigned_to', placeholder: 'Fied Visit Assigned To', Dropdown: "yes" },
    { name: 'fv_assigned_by', placeholder: 'Fied Visit Assigned By', Dropdown: "yes" },
    { name: 'assignment_status', placeholder: 'Assignment', Dropdown: "yes", options: assignUnAssignOptions },
    { name: 'tags', placeholder: 'Tags', Dropdown: "yes", isMulti: true },
    { name: 'rescheduled_at', placeholder: 'Rescheduled At', Checkbox: "yes" },
  ];

  const handleDelete = async (id) => {
    setShowConfirmModal(true);
    setSelectedLeadId(id);
  }
  const onDelete = async (id) => {
    try {
      const response = await LeadsService.delete(id);
      if (response.status === 200) {
        toast.success(response?.data?.message);
        refreshData();
        return true;
      } else {
        toast.error(response?.data?.message || 'Failed to delete lead.');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error in deleting lead');
      console.error("Error in deleting lead", error);
    }
  };

  const handleExportModal = () => {
    setShowExportModal(true);
  };
  const onSubmitExport = async (data) => {
    setLoading(true);
    try {
      const response = await LeadsService.export({ data });
      if (response.status === 200) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        const filename = `leads_export_${timestamp}.xlsx`;
        downloadBlobFile(response.data, filename, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

        reset();
        setShowExportModal(false);
        toast.success(response?.data?.message || 'Leads exported successfully');
      } else {
        toast.error(response?.data?.message || 'Failed to export leads.');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error in exporting leads');
      console.error("Error in exporting leads", error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewProducts = (products) => {
    setViewFieldDataModal(true);
    setLeadProducts(products);
  }

  const handleViewChange = (view) => {
    setViewMode(view);
    setDefaultView(view);
    localStorage.setItem('defaultView', view); // Persisting the preference
  };
  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader
                title="Leads"
                user={user}
                module="lead"
                buttons={[
                  {
                    label: "Create",
                    className: "btn btn-sm btn-primary me-2",
                    attributes: { onClick: handleShowCreateModal }
                  },
                  {
                    label: "Import Data",
                    className: "btn btn-sm btn-secondary me-2",
                    attributes: { onClick: handleShowImportModal }
                  },
                  {
                    label: "Export",
                    className: "btn btn-sm btn-warning me-2",
                    attributes: { onClick: handleExportModal }
                  }
                ]}
                extraButtons={Array.isArray(selectedRows) &&
                  selectedRows.length >= 1 &&
                  selectedRows.length <= rows.length && (
                    <button
                      className="btn btn-sm btn-danger me-2"
                      onClick={() => {
                        if (handleShowAssignModal) {
                          handleShowAssignModal(selectedRows);
                        }
                      }}
                    >
                      Assign Selected
                    </button>
                  )}
                viewToggleButton={
                  <div className="d-flex align-items-center">
                    <button
                      className={`btn btn-sm me-1 ${viewMode === 'table' ? 'btn-outline-primary active' : 'btn-outline-secondary'}`}
                      onClick={() => handleViewChange('table')}
                      title="Table View"
                    >
                      <MdFormatListBulleted size={20} />
                    </button>
                    <button
                      className={`btn btn-sm ${viewMode === 'kanban' ? 'btn-outline-primary active' : 'btn-outline-secondary'}`}
                      onClick={() => handleViewChange('kanban')}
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
                          <Filters
                            filterFields={filterFields}
                            onApplyFilters={handleFilterSubmit}
                            getFilterService={LeadsService.getLeadsFilter}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Common Table component*/}

                    {
                      hasModulePermission(user, 'lead', 'view') ? (
                        viewMode === 'table' ? (
                          <CommonTable
                            loading={loading}
                            rows={rows}
                            columns={columns}
                            onSelectAllChange={handleSelectAllChange}
                            onCheckboxChange={handleCheckboxChange}
                            selectedRows={selectedRows}
                            handleFieldView={handleViewProducts}
                            handleShowAssignModal={handleShowAssignModal}
                            handleShowFvAssignModal={handleShowFvAssignModal}
                            setSelectedRows={setSelectedRows}
                            basePath="leads"
                            showLimitedOptions={false}
                            handleShowStatusModal={handleShowStatusModal}
                            offset={offset}
                            handleDelete={handleDelete}
                            superAdmin={superAdmin}
                            appliedFilters={appliedFilters}
                            currentPage={currentPage}
                            searchTerm={debouncedSearchTerm}
                            statusOptions={leadStatusOptions}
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
                        )
                      ) :
                        <div className="text-center p-5">
                          <h5 className="text-danger">{tableError || 'You do not have permission to view this module.'}</h5>
                          <p className="text-muted">Please contact your administrator for access.</p>
                        </div>
                    }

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
                      errors={fvAssigneeErrors}
                    />
                    {/* Change Status Modal */}
                    <ChangeStatusModal
                      show={showStatusModal}
                      handleClose={handleCloseStatusModal}
                      handleSubmit={handleStatusSubmit}
                      control={statusControl}
                      status={leadStatusOptions}
                      onSubmit={onSubmitStatus}
                      errors={statusErrors}
                      register={statusRegister}
                    />

                    {/* Import Modal */}
                    <Import
                      show={showImportModal}
                      handleClose={handleCloseImportModal}
                      refreshData={refreshData}
                      modalTitle="Import Leads"
                      pageHeaderTitle="Lead Data"
                      service={LeadsService}
                      columns={columns}
                      instructions={instructions}
                      statusOptions={leadStatusOptions}
                      sampleFileUrl="/assets/sample files/sample_leads_import_file.xlsx"
                      sampleFileName="sample_leads_import_file.xlsx"
                    />

                    {/* CreateLead Modal */}
                    <CreateLead
                      show={showCreateModal}
                      handleClose={handleCloseCreateModal}
                      refreshData={refreshData}
                    />

                    {/* Confirmation Modal */}
                    {showConfirmModal && (
                      <ConfirmModal
                        show={showConfirmModal}
                        onCancel={() => setShowConfirmModal(false)}
                        onConfirm={async () => {
                          const success = await onDelete(selectedLeadId);
                          if (success) {
                            setShowConfirmModal(false);
                            setSelectedLeadId(null);
                          }
                        }}
                        content="Are you sure you want to delete this lead?"
                      />
                    )}

                    {showExportModal && (
                      <Export
                        show={showExportModal}
                        handleClose={() => setShowExportModal(false)}
                        handleSubmit={handleSubmitExport}
                        control={exportControl}
                        onSubmit={onSubmitExport}
                        errors={errors}
                        setValue={setValue}
                        watch={watch}
                        loading={loading}
                      />
                    )}
                    {viewFieldDataModal && (
                      <ViewFieldData
                        show={viewFieldDataModal}
                        onCancel={() => setViewFieldDataModal(false)}
                        fieldData={leadProducts}
                        fieldName="Products"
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

export default Lead;
