import React, { useEffect, useMemo, useRef, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import EmployeeService from "../../../services/EmployeeService";

const EmployeeList = (props) => {
  console.log("contacts tab")
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const dropdownRef = useRef(null);
  const [openDropdownId, setOpenDropdownId] = useState(null);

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
    if (!Array.isArray(props.employees)) {
      return [];
    }
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = itemsPerPage === 'All' ? props.employees.length : startIndex + parseInt(itemsPerPage, 10);
    return props.employees.slice(startIndex, endIndex);
  }, [props.employees, currentPage, itemsPerPage]);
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
      console.log(ids)
    } catch (error) {
      console.error('Error deleting records:', error);
    }
  };
  const handleEdit = (record) => {
    props.toggleView(props.type, 'form', record);
  }
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };
  const handleAddMore = () => {
      props.toggleView(props. type, 'form')
  }
  return (
      <>
        <div className="tab-content">
          <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
              <div className="card">
                  <div className="card-header">
                      <div className="card-title">
                          <div className="row align-items-end">
                              <div className="col">
                                  <h2 className="header-title">
                                      {props.company}
                                  </h2>
                              </div>
                              <div className="col-auto">
                                  <button 
                                      className="btn btn-primary btn-sm" 
                                      onClick={handleAddMore} 
                                  >
                                      Add More
                                  </button >
                              </div>
                          </div>
                      </div>
                  </div>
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
                    </div>
                </div>
                <div className="table-responsive">
                    {loading ? ( 
                    <div className="text-center">Loading...</div>
                    ) : (
                    <table className="table table-sm table-hover table-nowrap card-table">
                        <thead>
                        <tr>
                            <th colSpan={1} scope="col">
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
                            <Link className="list-sort text-body-secondary">Department</Link>
                            </th>
                            <th scope="col">
                            <Link className="list-sort text-body-secondary">Designation</Link>
                            </th>
                            <th scope="col">
                            <Link className="list-sort text-body-secondary">Is Copntact Person?</Link>
                            </th>
                        </tr>
                        </thead>
                        <tbody className="list fs-base">
                        {paginatedRows.map((row) => (
                            <tr key={row.id}>
                              <td className="text-end">
                                  <div className="dropdown profiling-dropdown">
                                    <Link
                                        className="dropdown-ellipses dropdown-toggle"
                                        aria-haspopup="true"
                                        aria-expanded={openDropdownId === row.id ? 'true' : 'false'}
                                        onClick={() => toggleDropDown(row.id)}>
                                        <i className="fe fe-more-vertical" />
                                    </Link>
                                  </div>
                              </td>
                              <td>
                                <Link to="#" onClick={() => handleEdit(row)}> <span className="tables-company text-reset" to="">{row.first_name} {row.last_name}</span></Link>
                              </td>
                              <td>
                                  <span className="tables-phone">{row.email}</span>
                              </td>
                              <td>
                                  <span className="tables-website">{row.phone}</span>
                              </td>
                              <td>
                                  <span className="tables-groups">{row.department.name}</span>
                              </td>
                              <td>
                                  <span className="tables-groups">{row.designation.name}</span>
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
              </div>
          </div>
        </div>
      </>
  )
}

export default EmployeeList; 