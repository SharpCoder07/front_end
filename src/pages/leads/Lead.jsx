import React, { useState, useMemo } from 'react';
import { NavLink} from 'react-router-dom';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import PageHeader from '../../components/PageHeader';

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

                <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">Import Leads</button>
                
                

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

         {/* Add new lead Modal */}

          <div class="modal fade custom-width-modal " id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
            <div class="modal-dialog">
              <div class="modal-content ">
                <div class="modal-header">
                  <h5 class="modal-title fs-2" id="staticBackdropLabel">Add a new lead</h5>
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


          {/* Import leads Modal */}

          <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl">
              <div class="modal-content">
                <div class="modal-header">
                  <h1 class="modal-title fs-2" id="exampleModalLabel">.</h1>
                  <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">

                  <div className="container-fluid">
                   
                  <div className="card bg-light p-3 border-info lh-1 ">
                  
                  <p>1. Your CSV data should be in the format below. The first line of your CSV file should be the column headers as in the table example. Also make sure that your file is UTF-8 to avoid unnecessary encoding problems.</p>

                  <p>2. If the column you are trying to import is date make sure that is formatted in format Y-m-d (2024-09-05).</p>

                  <p>3. Based on your leads <span className='text-danger' >unique validation</span> configured options, the lead won't be imported if: <br/><br/>

                     - Lead company already exists <br/><br/>

                  If you still want to import all leads, uncheck all unique validation field</p>
                  
                  
                
                  </div> 
                    
                    <div className="row justify-content-center">
                      <div className="col-12 ">
                        <PageHeader title="Import Leads" button_label="Download Sample" href="/assets/sample_import_file.csv"  className="btn btn-success" download ="sample_import_file.csv" />
                      </div>
                      
                      <div className='table-responsive'>
                      <table className="table table-bordered table-responsiv table-th-padding" >
                        <thead>
                          <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Position</th>
                            <th scope="col">Company</th>
                            <th scope="col">Description</th>
                            <th scope="col">Country</th>
                            <th scope="col">Zip</th>
                            <th scope="col">City</th>
                            <th scope="col">State</th>
                            <th scope="col">Address</th>
                            <th scope="col">Status</th>
                            <th scope="col">Source</th>
                            <th scope="col">Email</th>
                            <th scope="col">Website</th>
                            <th scope="col">Phone Number</th>
                            <th scope="col">Lead Value</th>

                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                          </tr>
                          
                        </tbody>
                      </table>
                      </div>

                    </div>

                    <div className="mb-4 mt-5">
                      <label className="form-label require-asterisk"> Choose CSV File</label>
                      <input className="form-control form-control-sm" id="formFileSm" type="file" />
                    </div>

                    <div className="mb-4">
                    <label className="form-label "> Status (fallback)</label>
                    <select class="form-select" aria-label="Default select example">
                      <option selected value="1">Presales</option>
                      <option value="2">Proposal</option>
                      <option value="3">Follow up</option>
                      <option value="4">Won</option>
                      <option value="5">Lost</option>
                      <option value="6">Invalid</option>
                    </select>
                    </div>

                    <div className="mb-4">
                    <label className="form-label"> Source (fallback)</label>
                    <select class="form-select" aria-label="Default select example">
                      <option selected value="1">Profiling</option>
                      <option value="2">Proposal</option>
                      <option value="3">Follow up</option>
                      <option value="4">Won</option>
                      <option value="5">Lost</option>
                      <option value="6">Invalid</option>
                    </select> 
                    </div>

                    <div>
                      <button className='btn btn-primary'>Import</button>
                      <button className='btn btn-primary'>Simulate Report</button>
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

export default ImportLeads;


                        
               
