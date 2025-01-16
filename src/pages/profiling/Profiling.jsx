import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import ProfilingService from '../../services/ProfilingService';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import Assign from '../../modals/Assign';
import ConfirmDelete from '../../modals/ConfirmDelete';
import UsersService from '../../services/UsersService';
import Import from '../../modals/Import';

const Profiling = ({ type }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    department: '',
    company: '',
    name: '',
    email: '',
    mobile_no: '',
    source: '',
    product_name: '',
    phone: '',
  });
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
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await ProfilingService.getAllProfiling(type);
      console.log(response.data.data.data)
      if (response.status === 200 && response.data.success) {
        setRows(response.data.data.data);
        await fetchAssignees();
      } else {
        console.error('Error in fetching profillings data:', response);
      }
    } catch (error) {
      return new Error(error.message)
    } finally {
      setLoading(false);
    }
  }, [type]);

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

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onSubmit = async (data) => {
    const assigneeIds = data.assignee.map((assignee) => assignee.value);
    const requestBody = {
      data: {
        assigned_to: assigneeIds,
      },
    };

    try {
      const profileId = selectedRows[0];
      const response = await ProfilingService.profilingAssignToUser(profileId, requestBody);

      if (response.status === 200) {
        const profileResponse = await ProfilingService.getProfiling(profileId);
        if (profileResponse.status) {
          updateProfileInRows(profileResponse.data.data);
        } else {
          toast.error('Failed to update profile');
        }
        toast.success('Profile assigned to user successfully');
        handleCloseAssignModal();
      } else {
        toast.error('Failed to assign profile');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    }
  };

  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const matchesSearch = searchTerm === '' ||
        row?.product_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.mobile_no?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.designation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.source?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment = !appliedFilters?.department || row?.department?.toLowerCase().includes(appliedFilters?.department?.toLowerCase());
      const matchesCompany = !appliedFilters?.company || row?.company?.toLowerCase().includes(appliedFilters?.company?.toLowerCase());
      const matchesName = !appliedFilters?.name || row?.name?.toLowerCase().includes(appliedFilters?.name?.toLowerCase());
      const matchesEmail = !appliedFilters?.email || row?.email?.toLowerCase().includes(appliedFilters?.email?.toLowerCase());
      const matchesMobile = !appliedFilters?.mobile_no || row?.mobile_no?.toString().includes(appliedFilters?.mobile_no);
      const matchesPhone = !appliedFilters?.phone || row?.phone?.toString().includes(appliedFilters?.phone);
      const matchesSource = !appliedFilters?.source || row?.source?.toLowerCase().includes(appliedFilters?.source?.toLowerCase());
      const matchesProduct = !appliedFilters?.product_name || row?.product_name?.toLowerCase().includes(appliedFilters?.product_name?.toLowerCase());

      return matchesSearch && matchesDepartment && matchesCompany && matchesName && matchesEmail && matchesMobile && matchesPhone && matchesSource && matchesProduct;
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

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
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
        await ProfilingService.deleteProfiling(id);
      }

      setRows(prevRows => prevRows.filter(row => !ids.includes(row.id)));

      setShowConfirmModal(false);
      setSelectedRows([]);
    } catch (error) {
      console.error('Error deleting records:', error);
    }
  };

  const handleShowAssignModal = (profileId) => {
    setSelectedRows([profileId]);
    setShowAssignModal(true);
  }
  const handleCloseAssignModal = () => {
    setShowAssignModal(false);
    setSelectedRows([]);
  };

  const updateProfileInRows = (updatedProfile) => {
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
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader title="Profiling" button_label="Create" button_label1="Import Data" link_to="create" buttonAttributes1={{ onClick: handleShowImportModal }}
                className="btn btn-primary me-2" className1="btn btn-secondary" />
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
                                          name="name"
                                          value={filters?.name || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter name"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="email"
                                          value={filters?.email || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter email"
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
                                          name="mobile_no"
                                          value={filters?.mobile_no || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter mobile"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="source"
                                          value={filters?.source || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter source"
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
                                          name="department"
                                          value={filters?.department || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter department"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="company"
                                          value={filters?.company || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter company"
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
                                          name="product_name"
                                          value={filters?.product_name || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Product name"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="phone"
                                          value={filters?.phone || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Phone no"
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
                    <div className="table-responsive">
                      {loading ? (
                        <div className="text-center">Loading...</div>
                      ) : (
                        <table className="table table-hover table-sm table-nowrap card-table">
                          <thead>
                            <tr>
                              <th scope="col">
                                <div className="form-check">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={selectedRows.length === paginatedRows.length && paginatedRows.length > 0}
                                    onChange={handleSelectAllChange}
                                    disabled={rows.length === 0}
                                  />
                                </div>
                              </th>
                              <th scope="col" />
                              <th scope="col">Product Name</th>
                              <th scope="col">Name</th>
                              <th scope="col">Email</th>
                              <th scope="col">Phone No</th>
                              <th scope="col">Mobile No</th>
                              <th scope="col">Company</th>
                              <th scope="col">Department</th>
                              <th scope="col">Designation</th>
                              <th scope="col">Source</th>
                              <th scope="col">Zipcode</th>
                              <th scope="col">Status</th>
                              <th scope="col">Address</th>
                              <th scope="col">City</th>
                              <th scope="col">State</th>
                              <th scope="col">Country</th>
                              <th scope="col">Assigned To</th>
                            </tr>
                          </thead>
                          <tbody className="list fs-base">
                            {paginatedRows.map((row) => (
                              <tr key={row.id}>
                                <td>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input list-checkbox"
                                      id={`listCheckbox${row.id}`}
                                      type="checkbox"
                                      checked={selectedRows.includes(row.id)}
                                      onChange={() => handleCheckboxChange(row.id)}
                                    />
                                  </div>
                                </td>
                                <td className="text-end">
                                  <div className="dropdown profiling-dropdown">
                                    <NavLink
                                      className="dropdown-ellipses dropdown-toggle"
                                      to=""
                                      role="button"
                                      data-bs-toggle="dropdown"
                                      aria-haspopup="true"
                                      aria-expanded="false"
                                    >
                                      <i className="fe fe-more-vertical" />
                                    </NavLink>
                                    <div className="dropdown-menu dropdown-menu-end">
                                      <NavLink to={`/profiling/${row.id}`} className="dropdown-item">View</NavLink>
                                      <NavLink to={`/profiling/${row.id}/edit/`} className="dropdown-item">Edit</NavLink>
                                      <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                        e.preventDefault();
                                        handleShowAssignModal(row.id);
                                      }}>Assign</NavLink>
                                      <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                        e.preventDefault();
                                        setSelectedRows([row.id]);
                                        setShowConfirmModal(true);
                                      }}>Delete
                                      </NavLink>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <span className="tables-product">{row?.product_name || 'Product name not found'}</span>
                                </td>
                                <td>
                                  <NavLink to={`/profiling/${row.id}`}><span className="tables-email">{row?.name || 'Name not found'}</span></NavLink>
                                </td>
                                <td>
                                  <span className="tables-email">{row?.email || 'Email not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-phone">{row?.phone || 'Phone no not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-mobile">{row?.mobile_no || 'Mobile no not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-company">{row?.company || 'Company not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-department">{row?.department || 'Department not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-designation">{row?.designation || 'Designation not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-source">{row?.source || 'Source not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-source">{row?.zipcode || 'Zipcode not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-source">{row?.status || 'Status not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-source">{row?.address || 'Address not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-source">{row?.city || 'City not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-source">{row?.state || 'State not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-source">{row?.country || 'Country not found'}</span>
                                </td>
                                <td>
                                  <span className="tables-description">{row?.assignedTo?.name || 'No assignees'}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                    <ToastContainer />

                    {showConfirmModal && (
                      <ConfirmDelete
                        show={showConfirmModal}
                        onCancel={() => {
                          setShowConfirmModal(false);
                          setSelectedRows([]);
                        }}
                        onConfirm={() => handleDelete(selectedRows)}
                        id={selectedRows}
                        type="profile"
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
                      modalTitle="Import Profiling"
                      pageHeaderTitle="Profiling Data"
                      service={ProfilingService}
                      statusOptions={[
                        { value: '', label: 'Select' },
                        { value: 'verified', label: 'Verified' },
                        { value: 'unverified', label: 'Unverified' },
                        { value: 'pending', label: 'Pending' }
                      ]}
                      sampleFileUrl="/assets/sample files/sample_profiling_import_file.xlsx"
                      sampleFileName="sample_profiling_import_file.xlsx"
                    />

                    <div className="card-footer">
                      {totalPages > 1 && (
                        <nav aria-label="Page navigation">
                          <ul className="pagination">
                            <li className="page-item">
                              <button
                                className="page-link"
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                              >
                                Previous
                              </button>
                            </li>
                            {[...Array(totalPages)].map((_, index) => (
                              <li
                                key={index}
                                className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}
                              >
                                <button
                                  className="page-link"
                                  onClick={() => handlePageChange(index + 1)}
                                >
                                  {index + 1}
                                </button>
                              </li>
                            ))}
                            <li className="page-item">
                              <button
                                className="page-link"
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                              >
                                Next
                              </button>
                            </li>
                          </ul>
                        </nav>
                      )}
                    </div>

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
