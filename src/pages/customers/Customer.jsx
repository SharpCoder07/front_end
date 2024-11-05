import React, { useState, useEffect, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import { Modal, Button } from 'react-bootstrap';
import customersService from "../../services/CustomersService"


const Customer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    company: '',
    vatNumber: '',
    phone : '',
    groups: '',
    status : ''
  });

  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [rows, setRows] = useState([]); 
  const [loading, setLoading] = useState(true); 
   
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true); 
        const response = await customersService.getAllCustomers(); 
        setRows(response.data.data.company); 
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false); 
      }
    };

    fetchData();
  }, []); 
  
  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const term = searchTerm.toLowerCase();
      const matchesSearchTerm = 
      row.company.toLowerCase().includes(term) ||
      row.vatNumber.toLowerCase().includes(term)||
      row.phone.toString().includes(term) ||
      row.website.toLowerCase().includes(term) ||
      row.groups.toLowerCase().includes(term) ||
      row.currency.toLowerCase().includes(term)||
      row.address.toLowerCase().includes(term)
      row.zipCode.toLowerCase().includes(term);
       
      const matchesCompany = appliedFilters.company === '' || row.company.toLowerCase() === appliedFilters.company.toLowerCase();
      const matchesVatNumber = appliedFilters.vatNumber === '' || row.vatNumber.toLowerCase() === appliedFilters.vatNumber.toLowerCase();
      const matchesPhone = appliedFilters.phone === '' || row.phone.toString().includes(appliedFilters.phone);
      const matchesGroups = appliedFilters.groups === '' || row.groups.toLowerCase() === appliedFilters.groups.toLowerCase();
      const matchesStatus = appliedFilters.status === '' || row.status.toLowerCase().includes(appliedFilters.status.toLowerCase());
      return matchesSearchTerm && matchesCompany && matchesVatNumber && matchesPhone && matchesGroups && matchesStatus;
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
    if (isChecked) {
      setSelectedRows(paginatedRows.map(row => row.id));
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
        await customersService.deleteCustomers(id);
      }
      
      setRows(prevRows => prevRows.filter(row => !ids.includes(row.id)));
      
      setSelectedRows([]);
      setShowConfirmModal(false);
    } catch (error) {
      console.error('Error deleting records:', error);
    }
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
              <PageHeader title="Customers" button_label="Create Customer" link_to="create" className="btn btn-primary" />
              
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
                              data-bs-auto-close="outside"
                              aria-haspopup="true"
                              aria-expanded="false"
                            >
                              <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                            </button>
                            <form className="dropdown-menu dropdown-menu-end dropdown-menu-card" onSubmit={handleFilterSubmit}>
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
                                          className="form-control form-control-sm"
                                          name="company"
                                          value={filters.company}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Company"
                                        />  
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control form-control-sm"
                                          name="vatNumber"
                                          value={filters.vatNumber}
                                          onChange={handleFilterChange}
                                          placeholder="Enter VAT Number"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="list-group-item">
                                    <div className="row">
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control form-control-sm"
                                          name="phone"
                                          value={filters.phone}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Phone"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control form-control-sm"
                                          name="groups"
                                          value={filters.groups}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Groups"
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
                        <table className="table table-sm table-hover table-nowrap card-table">
                          <thead>
                            <tr>
                              <th scope="col">
                                <div className="form-check mb-n2">
                                  <input
                                    className="form-check-input list-checkbox-all"
                                    id="listCheckboxAll"
                                    type="checkbox"
                                    checked={selectedRows.length === paginatedRows.length && paginatedRows.length > 0}
                                    onChange={handleSelectAllChange}
                                  />
                                </div>
                              </th>
                              <th colSpan={1} scope="col">
                              
                              </th>
                              <th scope="col">
                                <NavLink to="" className="list-sort text-body-secondary" >Company Name</NavLink>
                              </th>
                              <th scope="col">
                                <NavLink to="" className="list-sort text-body-secondary">VAT Number</NavLink>
                              </th>
                              <th scope="col">
                                <NavLink to="" className="list-sort text-body-secondary">Phone No</NavLink>
                              </th>
                              <th scope="col">
                                <NavLink to="" className="list-sort text-body-secondary">Website</NavLink>
                              </th>
                              <th scope="col">
                                <NavLink to="" className="list-sort text-body-secondary" >Groups</NavLink>
                              </th>
                              <th colSpan={1} scope="col">
                                <NavLink to="" className="list-sort text-body-secondary" >Currency</NavLink>
                              </th>
                              <th colSpan={1} scope="col">
                                <NavLink to="" className="list-sort text-body-secondary" >Address</NavLink>
                              </th>
                              <th colSpan={1} scope="col">
                                <NavLink to="" className="list-sort text-body-secondary" >Zipcode</NavLink>
                              </th>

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
                                      to={`/customers/${row.id}`}
                                      role="button"
                                      data-bs-toggle="dropdown"
                                      aria-haspopup="true"
                                      aria-expanded="false"
                                    >
                                      <i className="fe fe-more-vertical" />
                                    </NavLink>
                                    <div className="dropdown-menu dropdown-menu-end">
                                      <NavLink to={`/customers/${row.id}`} className="dropdown-item">View</NavLink>
                                      <NavLink to={`/customers/${row.id}/edit`} className="dropdown-item">Edit</NavLink>
                                      <NavLink to="/" className="dropdown-item">Assign</NavLink>
                                      <NavLink to="/" className="dropdown-item">Re-assign</NavLink>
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
                                 
                                <NavLink to={`/customers/${row.id}`}> <span className="tables-company text-reset" to="">{row.company}</span></NavLink>
                                </td>
                                <td>
                                  <span className="tables-vatNumber">{row.vatNumber}</span>
                                </td>
                                <td>
                                  <span className="tables-phone">{row.phone}</span>
                                </td>
                                <td>
                                  <span className="tables-website">{row.website}</span>
                                </td>
                                <td>
                                  <span className="tables-groups">{row.groups}</span>
                                </td>
                                <td>
                                  <span className="tables-currency">{row.currency}</span>
                                </td>
                                <td>
                                  <span className="tables-address">{row.address}</span>
                                </td>
                                <td>
                                  <span className="tables-zipCode">{row.zipCode}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>

                    {/* Delete Confirmation Modal */}
                    <Modal show={showConfirmModal} onHide={() => setShowConfirmModal(false)}>
                    <Modal.Header closeButton>
                      <Modal.Title>Confirm Deletion</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>Are you sure you want to delete the selected item?</Modal.Body>
                    <Modal.Footer>
                      <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>Cancel</Button>
                      <Button
                        variant="danger"
                        onClick={() => {

                          handleDelete(selectedRows[0]);
                        }}
                      >
                        Delete
                      </Button>
                    </Modal.Footer>
                    </Modal>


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

export default Customer;
