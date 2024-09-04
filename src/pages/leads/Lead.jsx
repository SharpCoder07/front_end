<<<<<<< HEAD
import React from 'react'
import Sidebar from '../../components/AppSidebar'
import Header from '../../components/AppHeader'

export default function Lead() {
  return (
    <>
      <Sidebar />
      <div className="main-content">
        <Header title = 'Leads' />
        <h1>Lead</h1>
      </div>
    </>
  )
}
=======
import React, { useState, useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import './Lead.css';

const ImportLeads = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    department: '*',
    score: '*',
    company: '*',
  });
  const [selectedRows, setSelectedRows] = useState([]);

  const rows = [
    
    { id: 1, name: 'Diksha Chib', email: 'diksha@company.com', phone: '(011)-9568-3568', mobile: '(+91)-9568-3568', department: 'Sales & Servicing', company: 'Twitter', designation: 'Project Manager', source: 'Indiamart', avatar: 'assets/img/avatars/profiles/avatar-1.jpg' },
    { id: 2, name: 'Amit Arora', email: 'amit@company.com', phone: '(011)-9568-3568', mobile: '(+91)-9568-3568', department: 'IT & Solutions', company: 'Google', designation: 'Senior Developer', source: 'Cold Calling', avatar: 'assets/img/avatars/profiles/avatar-1.jpg' },
    { id: 3, name: 'Kunal Thakur', email: 'kunal@company.com', phone: '(011)-9568-3568', mobile: '(+91)-9568-3568', department: 'Customer Servicing', company: 'Microsoft', designation: 'Senior Associate', source: 'Sulekha', avatar: 'assets/img/avatars/profiles/avatar-1.jpg' },
    { id: 4, name: 'Sunil Pal', email: 'sunil@company.com', phone: '(011)-9568-3568', mobile: '(+91)-9568-3568', department: 'Delivery Services', company: 'Delhivery', designation: 'Delivery Head', source: 'Justdial', avatar: 'assets/img/avatars/profiles/avatar-1.jpg' },
    { id: 5, name: 'Jacky Dagar', email: 'jacky@company.com', phone: '(011)-9568-3568', mobile: '(+91)-9568-3568', department: 'Customer Servicing', company: 'Microsoft', designation: 'Senior Associate', source: 'Sulekha', avatar: 'assets/img/avatars/profiles/avatar-1.jpg' },
    { id: 6, name: 'Jacky Dagar', email: 'jacky@company.com', phone: '(011)-9568-3568', mobile: '(+91)-9568-3568', department: 'Customer Servicing', company: 'Microsoft', designation: 'Senior Associate', source: 'Sulekha', avatar: 'assets/img/avatars/profiles/avatar-1.jpg' },
    { id: 7, name: 'Jacky Dagar', email: 'jacky@company.com', phone: '(011)-9568-3568', mobile: '(+91)-9568-3568', department: 'Customer Servicing', company: 'Microsoft', designation: 'Senior Associate', source: 'Sulekha', avatar: 'assets/img/avatars/profiles/avatar-1.jpg' },
    
  ];

  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const matchesSearchTerm = row.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartment = filters.department === '*' || row.department === filters.department;
      const matchesCompany = filters.company === '*' || row.company === filters.company;
      return matchesSearchTerm && matchesDepartment && matchesCompany;
    });
  }, [searchTerm, filters, rows]);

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

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleSelectAllChange = (e) => {
    const isChecked = e.target.checked;
    if (isChecked) {
      setSelectedRows(paginatedRows.map(row => row.id));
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
  };

  const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="card mt-5">
              <div className="card-header">

                <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#staticBackdrop"> + New Lead</button>
                
                <NavLink to={"/importleads"} className="btn btn-primary">Import Leads</NavLink>

              </div>

          </div>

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
                              <option value="All">All</option>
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
                            <form className="dropdown-menu dropdown-menu-end dropdown-menu-card">
                              <div className="card-header">
                                <h4 className="card-header-title">Filters</h4>
                                <button className="btn btn-sm btn-link text-reset d-none" type="reset">
                                  <small>Clear filters</small>
                                </button>
                              </div>
                              <div className="card-body">
                                <div className="list-group list-group-flush mt-n4 mb-4">
                                  <div className="list-group-item">
                                    <div className="row">
                                      <div className="col">
                                        <small>Department</small>
                                      </div>
                                      <div className="col-auto">
                                        <select
                                          className="form-select form-select-sm"
                                          name="department"
                                          value={filters.department}
                                          onChange={handleFilterChange}
                                        >
                                          <option value="*">All</option>
                                          <option value="Customer Servicing">Customer Servicing</option>
                                          <option value="Delivery Services">Delivery Services</option>
                                          <option value="IT & Solutions">IT & Solutions</option>
                                        </select>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="list-group-item">
                                    <div className="row">
                                      <div className="col">
                                        <small>Company</small>
                                      </div>
                                      <div className="col-auto">
                                        <select
                                          className="form-select form-select-sm"
                                          name="company"
                                          value={filters.company}
                                          onChange={handleFilterChange}
                                        >
                                          <option value="*">All</option>
                                          <option value="Twitter">Twitter</option>
                                          <option value="Google">Google</option>
                                          <option value="Microsoft">Microsoft</option>
                                          <option value="Delhivery">Delhivery</option>
                                        </select>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="table-responsive">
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
                              <NavLink to="" className="list-sort text-body-secondary" data-sort="tables-name">Name</NavLink>
                            </th>
                            <th scope="col">
                              <NavLink to="" className="list-sort text-body-secondary" data-sort="tables-email">Email</NavLink>
                            </th>
                            <th scope="col">
                              <NavLink to="" className="list-sort text-body-secondary" data-sort="tables-phone">Phone No</NavLink>
                            </th>
                            <th scope="col">
                              <NavLink to="" className="list-sort text-body-secondary" data-sort="tables-mobile">Mobile No</NavLink>
                            </th>
                            <th scope="col">
                              <NavLink to="" className="list-sort text-body-secondary" data-sort="tables-department">Department</NavLink>
                            </th>
                            <th colSpan={1} scope="col">
                              <NavLink to="" className="list-sort text-body-secondary" data-sort="tables-company">Company</NavLink>
                            </th>
                            <th colSpan={1} scope="col">
                              <NavLink to="" className="list-sort text-body-secondary" data-sort="tables-designation">Designation</NavLink>
                            </th>
                            <th colSpan={1} scope="col">
                              <NavLink to="" className="list-sort text-body-secondary" data-sort="tables-source">Source</NavLink>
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
                                    to=""
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-haspopup="true"
                                    aria-expanded="false"
                                  >
                                    <i className="fe fe-more-vertical" />
                                  </NavLink>
                                  <div className="dropdown-menu dropdown-menu-end">
                                    <NavLink to="/profiling/viewprofile" className="dropdown-item">View</NavLink>
                                    <NavLink to="/profiling/editprofiling" className="dropdown-item">Edit</NavLink>
                                    <NavLink to="/" className="dropdown-item">Assign</NavLink>
                                    <NavLink to="/" className="dropdown-item">Re-assign</NavLink>
                                  </div>
                                </div>
                              </td>
                              <td>
                                <div className="avatar avatar-xs align-middle me-2">
                                  <img className="avatar-img rounded-circle" src={row.avatar} alt={row.name} />
                                </div>
                                <NavLink className="tables-name text-reset" to="">{row.name}</NavLink>
                              </td>
                              <td>
                                <span className="tables-email">{row.email}</span>
                              </td>
                              <td>
                                <span className="tables-phone">{row.phone}</span>
                              </td>
                              <td>
                                <span className="tables-mobile">{row.mobile}</span>
                              </td>
                              <td>
                                <span className="tables-department">{row.department}</span>
                              </td>
                              <td>
                                <span className="tables-company">{row.company}</span>
                              </td>
                              <td>
                                <span className="tables-designation">{row.designation}</span>
                              </td>
                              <td>
                                <span className="tables-source">{row.source}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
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


          <div class="modal fade custom-width-modal " id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
            <div class="modal-dialog">
              <div class="modal-content ">
                <div class="modal-header">
                  <h5 class="modal-title" id="staticBackdropLabel">Add a new lead</h5>
                  <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">

                  <form class="row g-3">
                    <div class="col-md-4">
                      <label for="inputState" class="form-label">Status</label>
                      <select id="inputState" class="form-select">
                        <option selected>Select</option>
                        <option>...</option>
                      </select>
                    </div>
                    <div class="col-md-4">
                      <label for="inputState" class="form-label">Source</label>
                      <select id="inputState" class="form-select">
                        <option selected>Select</option>
                        <option>...</option>
                      </select>
                    </div>
                    <div class="col-md-4">
                      <label for="inputState" class="form-label">Assigned</label>
                      <select id="inputState" class="form-select">
                        <option selected>Select</option>
                        <option>...</option>
                      </select>
                    </div>
                    <div class="col-md-6">
                      <label for="inputName" class="form-label">Name</label>
                      <input type="email" class="form-control" id="inputName" />
                    </div>
                    <div class="col-md-6">
                      <label for="inputAddress" class="form-label">Address</label>
                      <input type="password" class="form-control" id="inputAddress" />
                    </div>

                    <div class="col-md-6">
                      <label for="inputEmail4" class="form-label">Position</label>
                      <input type="email" class="form-control" id="inputEmail4" />
                    </div>
                    <div class="col-md-6">
                      <label for="inputPassword4" class="form-label">City</label>
                      <input type="password" class="form-control" id="inputPassword4" />
                    </div>

                    <div class="col-md-6">
                      <label for="inputEmail4" class="form-label">Email</label>
                      <input type="email" class="form-control" id="inputEmail4" />
                    </div>
                    <div class="col-md-6">
                      <label for="inputPassword4" class="form-label">State</label>
                      <input type="password" class="form-control" id="inputPassword4" />
                    </div>

                    <div class="col-md-6">
                      <label for="inputEmail4" class="form-label">Website</label>
                      <input type="email" class="form-control" id="inputEmail4" />
                    </div>
                    <div class="col-md-6">
                      <label for="inputState" class="form-label">Source</label>
                      <select id="inputState" class="form-select">
                        <option selected>Select</option>
                        <option>...</option>
                      </select>
                    </div>

                    <div class="col-md-6">
                      <label for="inputEmail4" class="form-label">Phone</label>
                      <input type="email" class="form-control" id="inputEmail4" />
                    </div>
                    <div class="col-md-6">
                      <label for="inputPassword4" class="form-label">Zipcode</label>
                      <input type="password" class="form-control" id="inputPassword4" />
                    </div>

                    <div class="col-12">
                      <label for="inputAddress" class="form-label">Lead Value</label>
                      <input type="text" class="form-control" id="inputAddress" />
                    </div>
                    <div class="col-12">
                      <label for="inputAddress2" class="form-label">Company</label>
                      <input type="text" class="form-control" id="inputAddress2" />
                    </div>

                    <div class="col-12">
                      <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="gridCheck" />
                        <label class="form-check-label" for="gridCheck">
                          Contacted Today
                        </label>
                      </div>
                    </div>

                  </form>


                </div>
                <div class="modal-footer">
                  <button type="button" class="btn btn-light border-primary" data-bs-dismiss="modal">Close</button>
                  <button type="button" class="btn btn-primary">Save</button>
                </div>
              </div>
            </div>
          </div>

          
        </div>
      </div>
      <Outlet />
    </>
  );
};

export default ImportLeads;


                        
               
>>>>>>> 96a782f724e028e4f6dd5868ef2d83b3c3ad2750
