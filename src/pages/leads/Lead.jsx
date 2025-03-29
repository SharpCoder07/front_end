import React, { useState, useMemo, useEffect, useCallback } from 'react';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import CreateLead from './CreateLead';
import LeadsService from '../../services/LeadsService';
import PageHeader from '../../components/PageHeader';
import ConfirmModal from '../../modals/ConfirmModal';
import { toast, ToastContainer } from 'react-toastify';
import { useForm } from 'react-hook-form';
import UsersService from '../../services/UsersService';
import Assign from '../../modals/Assign';
import Import from '../../modals/Import';
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';

const Lead = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    department: '',
    source: ''
  });
  const columns = [
    { Header: '', accessor: '' , sample : 'Sample Data' },
    { Header: 'ID', accessor: 'id' , sample : 'Sample Data' },
    { Header: 'Company', accessor: 'company' , sample : 'Sample Data' },
    { Header: 'Name', accessor: 'name' , sample : 'Sample Data' },
    { Header: 'Email', accessor: 'email' , sample : 'Sample Data' },
    { Header: 'Phone No', accessor: 'phone' , sample : 'Sample Data' },
    { Header: 'Address', accessor: 'address' , sample : 'Sample Data' },
    { Header: 'City', accessor: 'city' , sample : 'Sample Data' },
    { Header: 'State', accessor: 'state' , sample : 'Sample Data' },
    { Header: 'Country', accessor: 'country' , sample : 'Sample Data' },
    { Header: 'Zipcode', accessor: 'value' , sample : 'Sample Data' },
    { Header: 'Lead Value', accessor: 'zipcode' , sample : 'Sample Data' },
    { Header: 'Tags', accessor: 'tags' , sample : 'Sample Data' },
    { Header: 'Status', accessor: 'status' , sample : 'Sample Data' },
    { Header: 'Source', accessor: 'source' , sample : 'Sample Data' },
    { Header: 'Designation', accessor: 'designation' , sample : 'Sample Data' },
    { Header: 'Department', accessor: 'department' , sample : 'Sample Data' },
    { Header: 'Website', accessor: 'website' , sample : 'Sample Data' },
    { Header: 'Assigned To', accessor: 'assignedTo.name' , sample : 'Sample Data' },
  ];
  const instructions = [
    "Your file data should be in the format below. The first line of your file should be the column headers as in the table example. Also make sure that your file is UTF-8 to avoid unnecessary encoding problems.",
    "If the column you are trying to import is date, make sure that it is formatted as Y-m-d (e.g., 2024-09-05).",
    "Based on your data unique validation configured options, the lead won't be imported if: Lead company already exists. If you still want to import all data, uncheck all unique validation fields."
  ];
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const { formState: { errors }, control, handleSubmit } = useForm();
  const [AssigneeList, setAssigneeList] = useState([]);
  const [showImportModal, setShowImportModal] = useState(false);
  const handleCloseImportModal = () => setShowImportModal(false);
  const handleShowImportModal = () => setShowImportModal(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const handleCloseCreateModal = () => setShowCreateModal(false);
  const handleShowCreateModal = () => setShowCreateModal(true);
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await LeadsService.getAll();
      if (response.status === 200 && response.data.success) {
        setRows(response.data.data);
        await fetchAssignees();
      } else {
        console.error('Error in fetching leads data:', response);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  },[]);

  useEffect(() => {
    fetchData();
  },[fetchData]);

  const fetchAssignees = async () => {
    try {
      const response = await UsersService.getAll();
      const formattedAssigneeList = response.data.data.map(assignee => ({
        value: assignee.id,
        label: assignee.name,
      }));
      setAssigneeList(formattedAssigneeList);
    } catch (err) {
      console.error('Failed to load assignees');
    }
  };

  const onSubmit = async (data) => {
    const assigneeIds = data.assignee.map((assignee) => assignee.value);
    const requestBody = {
      data: {
        assigned_to: assigneeIds,
      },
    };

    try {
      const leadId = selectedRows[0];
      const response = await LeadsService.leadAssignToUser(leadId, requestBody);

      if (response.status === 200) {
        const leadResponse = await LeadsService.get(leadId);
        if (leadResponse.status) {
          updateLeadInRows(leadResponse.data.data);
        } else {
          toast.error('Failed to update lead');
        }
        toast.success('lead assigned to user successfully');
        handleCloseAssignModal();
      } else {
        toast.error('Failed to assign lead');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    }
  };

  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const matchesSearch = searchTerm === '' ||
        row?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.designation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.state?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.website?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.phone?.toString().includes(searchTerm.toLowerCase()) ||
        row?.zipcode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.source?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesName = !appliedFilters?.name || row?.name?.toLowerCase().includes(appliedFilters?.name?.toLowerCase());
      const matchesEmail = !appliedFilters?.email || row?.email?.toLowerCase().includes(appliedFilters?.email?.toLowerCase());
      const matchesPhone = !appliedFilters?.phone || row?.phone?.toString().includes(appliedFilters?.phone);
      const matchesCompany = !appliedFilters?.company || row?.company?.toLowerCase().includes(appliedFilters?.company?.toLowerCase());
      const matchesDepartment = !appliedFilters?.department || row?.department?.toLowerCase().includes(appliedFilters?.department?.toLowerCase());
      const matchesSource = !appliedFilters?.source || row?.source?.toLowerCase().includes(appliedFilters?.source?.toLowerCase());
      return matchesSearch && matchesName && matchesEmail && matchesPhone && matchesCompany && matchesDepartment && matchesSource;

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
      setSelectedRows(rows.map(row => row.id));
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
        await LeadsService.delete(id);
      }
      setRows(prevRows => prevRows.filter(row => !ids.includes(row.id)));
      setShowConfirmModal(false);
      setSelectedRows([]);
    } catch (error) {
      console.error('Error deleting records:', error);
    }
  };

  const handleShowAssignModal = (leadId) => {
    setSelectedRows([leadId]);
    setShowAssignModal(true);
  }
  const handleCloseAssignModal = () => {
    setShowAssignModal(false);
    setSelectedRows([]);
  };

  const updateLeadInRows = (updatedProfile) => {
    setRows(prevRows =>
      prevRows.map(row => (row.id === updatedProfile.id ? updatedProfile : row))
    );
  };

  const refreshData = () => {
    fetchData();
  };

  const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <PageHeader title="Leads" button_label="Create" button_label1="Import Data" buttonAttributes1={{ onClick: handleShowImportModal }} buttonAttributes={{ onClick: handleShowCreateModal }}
            className="btn btn-sm btn-primary me-2" className1="btn btn-sm btn-secondary" />
          <div className="row justify-content-center">
            <div className="col-12 ">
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
                              data-bs-auto-close="true"
                              aria-haspopup="true"
                              aria-expanded="false"
                            >
                              <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                            </button>
                            <form className="dropdown-menu dropdown-menu-end dropdown-menu-card" style={{ width: '550px' }} onSubmit={handleFilterSubmit}>
                              <div className="card-header">
                                <h4 className="card-header-title">Filters</h4>
                              </div>
                              <div className="card-body">
                                <div className="list-group list-group-flush mt-n4 ">
                                  {/* First Row - Name and Email */}
                                  <div className="list-group-item">
                                    <div className="row">
                                      <div className="col-12 col-md-6 mb-3 mb-md-0">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="name"
                                          value={filters?.name || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Name"
                                        />
                                      </div>
                                      <div className="col-12 col-md-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="email"
                                          value={filters?.email || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Email"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                  {/* Second Row - Mobile No and Source */}
                                  <div className="list-group-item">
                                    <div className="row">
                                      <div className="col-12 col-md-6 mb-3 mb-md-0">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="phone"
                                          value={filters?.phone || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Phone"
                                        />
                                      </div>
                                      <div className="col-12 col-md-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="company"
                                          value={filters?.company || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Company"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                 {/* Third Row - Department and Company */}
                                  <div className="list-group-item">
                                    <div className="row">
                                      <div className="col-12 col-md-6 mb-3 mb-md-0">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="department"
                                          value={filters?.department || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Department"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="source"
                                          value={filters?.source || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Source"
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
                    basePath="leads"
                    showLimitedOptions={false}
                    />
                    <ToastContainer containerId={'toast-container'}/>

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
                        heading='Delete Lead'
                        content='Are you sure you want to delete this lead ?'
                        type="lead"
                      />
                    )}

                    {/* Assign Modal */}
                    <Assign
                      show={showAssignModal}
                      handleClose={handleCloseAssignModal}
                      handleSubmit={handleSubmit}
                      control={control}
                      AssigneeList={AssigneeList}
                      onSubmit={onSubmit}
                      errors={errors}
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
                      statusOptions={[
                        { value: 'open', label: 'Open' },
                        { value: 'converted', label: 'Converted' },
                        { value: 'closed', label: 'Closed' },
                        { value: 'lost', label: 'Lost' }
                      ]}
                      sampleFileUrl = "/assets/sample files/sample_leads_import_file.xlsx"
                      sampleFileName = "sample_leads_import_file.xlsx"
                    />

                    {/* CreateLead Modal */}
                    <CreateLead
                      show={showCreateModal}
                      handleClose={handleCloseCreateModal}
                      refreshData = {refreshData}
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
    </>
  );
};

export default Lead;
