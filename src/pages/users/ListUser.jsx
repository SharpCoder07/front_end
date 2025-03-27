import React, { useEffect, useMemo, useRef, useState } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader';
import UsersService from '../../services/UsersService';
import { Link, NavLink } from 'react-router-dom';
import { Button, Modal } from 'react-bootstrap';
import { toast, ToastContainer } from 'react-toastify';

export default function ListUser() {
  const [rows, setRows] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const dropdownRef = useRef(null);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const getUsers = async() => {
    try{
      const users = await UsersService.getAll();
      setRows(users.data.data);
    }catch(error){
      console.error('Error fetching users:', error);
      toast.error(error?.response?.data?.message || error?.message);
    }finally{
      setLoading(false);
    }
  }
  useEffect(() => {
    setLoading(true); 
    getUsers();
  }, []);

  const toggleDropDown = (id) => {
    setOpenDropdownId((prevId) => (prevId === id ? null : id));  
  }
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(e.target.value);
    setCurrentPage(1);
  };
  const handleSearchValue = (e) => {
    setSearchValue(e.target.value);
  };
  const paginatedRows = useMemo(() => {
    if (!Array.isArray(rows)) {
      return [];
    }
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = itemsPerPage === 'All' ? rows.length : startIndex + parseInt(itemsPerPage, 10);
    return rows.slice(startIndex, endIndex);
  }, [rows, currentPage, itemsPerPage]);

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
        await UsersService.deleteUsers(id);
      }
      
      setRows(prevRows => prevRows.filter(row => !ids.includes(row.id)));
      
      setSelectedRows([]);
      setShowConfirmModal(false);
    } catch (error) {
      console.error('Error deleting records:', error);
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const totalPages = Math.ceil(rows.length / (itemsPerPage === 'All' ? rows.length : parseInt(itemsPerPage, 10)));

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader title = 'Users' />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader title="Users" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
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
                                value={searchValue}
                                onChange={handleSearchValue}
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
                            <form className="dropdown-menu dropdown-menu-end dropdown-menu-card" style={{ width: '550px' }}>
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
                                          name="company"
                                          placeholder="Enter Company"
                                        />  
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="gst_no"
                                          placeholder="Enter GST Number"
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
                                          name="phone"
                                          placeholder="Enter Phone"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="groups"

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
                                <Link className="list-sort text-body-secondary" >Company Name</Link>
                              </th>
                              <th scope="col">
                                <Link className="list-sort text-body-secondary">Name</Link>
                              </th>
                              <th scope="col">
                                <Link className="list-sort text-body-secondary">Email</Link>
                              </th>                              
                              <th scope="col">
                                <Link className="list-sort text-body-secondary">Phone</Link>
                              </th>
                              <th scope="col">
                                <Link className="list-sort text-body-secondary">Status</Link>
                              </th>
                              <th scope="col">
                                <Link className="list-sort text-body-secondary">Is Verified?</Link>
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
                                    <Link
                                      className="dropdown-ellipses dropdown-toggle"
                                      aria-haspopup="true"
                                      aria-expanded={openDropdownId === row.id ? 'true' : 'false'}
                                      onClick={() => toggleDropDown(row.id)}>
                                      <i className="fe fe-more-vertical" />
                                    </Link>
                                  { openDropdownId === row.id && (
                                    <div className={`dropdown-menu dropdown-menu-end ${openDropdownId === row.id ? 'show' : ''}`} ref={dropdownRef}>
                                      <Link to={`/user/${row.id}/edit`} className="dropdown-item">Edit</Link>
                                      <Link to="#" 
                                        className="dropdown-item" 
                                        onClick={(e) => {
                                          e.preventDefault();
                                          setSelectedRows([row.id]);
                                          setShowConfirmModal(true);
                                        }}
                                      >
                                        Delete
                                      </Link>
                                    </div>
                                  )}
                                  </div>
                                </td>
                                <td>
                                  <NavLink to={`/company/${row.company.id}/view`}> <span className="tables-company text-reset" to="">{row.company.name}</span></NavLink>
                                </td>
                                <td>
                                  <NavLink to={`/user/${row.id}/edit`}> <span className="tables-vatNumber">{row.name}</span></NavLink>
                                </td>
                                <td>
                                  <NavLink to={`/user/${row.id}/edit`}> <span className="tables-vatNumber"></span><span className="tables-phone">{row.email}</span></NavLink>
                                </td>
                                <td>
                                  <span className="tables-website">{row.phone}</span>
                                </td>
                                <td>
                                  <span className="tables-groups">{row.status}</span>
                                </td>
                                <td>
                                  <span className="tables-currency">{row.is_verified ? 'TRUE' : "FALSE"}</span>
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
      <ToastContainer />
    </>
  )
}
