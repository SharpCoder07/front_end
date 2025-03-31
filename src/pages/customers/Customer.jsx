import React, { useState, useEffect, useMemo , useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import CustomersService from "../../services/CustomersService";
import ConfirmModal from '../../modals/ConfirmModal';
import { toast, ToastContainer } from 'react-toastify';
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';

const Customer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    company: '',
    gst_no: '',
    phone : '',
    groups: '',
    status : ''
  });
  const columns = [
    { Header: '', accessor: '', sample: 'Sample Data' },
    { Header: 'Company', accessor: 'company', sample: 'Sample Data' },
    { Header: 'GST Number', accessor: 'gst_no', sample: 'Sample Data' },
    { Header: 'Phone No', accessor: 'phone', sample: 'Sample Data' },
    { Header: 'Website', accessor: 'website', sample: 'Sample Data' },
    { Header: 'Groups', accessor: 'groups', sample: 'Sample Data' },
    { Header: 'Currency', accessor: 'currency', sample: 'Sample Data' },
    { Header: 'Address', accessor: 'address', sample: 'Sample Data' },
    { Header: 'Zipcode', accessor: 'zipCode', sample: 'Sample Data' },
    
  ];
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [rows, setRows] = useState([]); 
  const [loading, setLoading] = useState(true); 
   
    const fetchData =useCallback(async () => {
      try {
        setLoading(true); 
        const response = await CustomersService.getAll(); 
        if (response.status === 200 && response.data.success) {
          setRows(response.data.data);
        } 
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error(error?.response?.data?.message || error?.message);
      } finally {
        setLoading(false); 
      }
    },[])

    useEffect(() => {
    fetchData();
  }, [fetchData]); 
  
  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const matchesSearchTerm = searchTerm === '' ||
      row?.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row?.gst_no?.toLowerCase().includes(searchTerm.toLowerCase())||
      row?.phone?.toString().includes(searchTerm.toLowerCase()) ||
      row?.website?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row?.groups?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row?.currency?.toLowerCase().includes(searchTerm.toLowerCase())||
      row?.address?.toLowerCase().includes(searchTerm.toLowerCase())
      row?.zipCode?.toLowerCase().includes(searchTerm.toLowerCase());
       
      const matchesCompany = !appliedFilters?.company || row?.company?.toLowerCase().includes(appliedFilters?.company?.toLowerCase());
      const matchesGst_no = !appliedFilters?.gst_no || row?.gst_no?.toLowerCase().includes(appliedFilters?.gst_no?.toLowerCase());
      const matchesPhone = !appliedFilters?.phone || row?.phone?.toString().includes(appliedFilters?.phone);
      const matchesGroups = !appliedFilters?.groups || row?.groups?.toLowerCase().includes(appliedFilters?.groups?.toLowerCase());
      const matchesStatus = !appliedFilters?.status || row?.status?.toLowerCase().includes(appliedFilters?.status?.toLowerCase());
      
      return matchesSearchTerm && matchesCompany && matchesGst_no && matchesPhone && matchesGroups && matchesStatus;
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
        await CustomersService.delete(id);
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
              <PageHeader title="Customers" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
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
                                  <div className="list-group-item">
                                    <div className="row">
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="company"
                                          value={filters?.company || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Company"
                                        />  
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="gst_no"
                                          value={filters?.gst_no || ''}
                                          onChange={handleFilterChange}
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
                                          value={filters?.phone || ''}
                                          onChange={handleFilterChange}
                                          placeholder="Enter Phone"
                                        />
                                      </div>
                                      <div className="col-6">
                                        <input
                                          type="text"
                                          className="form-control"
                                          name="groups"
                                          value={filters?.groups || ''}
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
                      rows={rows}
                      columns={columns}
                      onSelectAllChange={handleSelectAllChange}
                      selectedRows={selectedRows}
                      onCheckboxChange={handleCheckboxChange}
                      setSelectedRows={setSelectedRows}
                      setShowConfirmModal={setShowConfirmModal}
                      basePath="customers"
                      showLimitedOptions={false}
                    />
                    <ToastContainer />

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
                        heading='Delete Customer'
                        content='Are you sure you want to delete this customer ?'
                        type="customers"
                      />
                    )}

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
      <ToastContainer />
    </>
  );
};

export default Customer;
