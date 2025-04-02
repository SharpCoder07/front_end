import React, { useEffect, useMemo, useCallback, useState } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader';
import UsersService from '../../services/UsersService';
import { toast, ToastContainer } from 'react-toastify';
import ConfirmModal from '../../modals/ConfirmModal';
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
import Filters from '../../components/Filters';

  const ListUser = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [rows, setRows] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState('20');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [filters, setFilters] = useState({
      company: '',
      name: '',
      phone: '',
      status: ''  
    });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const columns = [
    { Header: '', accessor: '', sample: 'Sample Data' },
    { Header: 'ID', accessor: 'id', sample: 'Sample Data' },
    { Header: 'Company', accessor: 'company.name', sample: 'Sample Data' },
    { Header: 'Name', accessor: 'name', sample: 'Sample Data' },
    { Header: 'Email', accessor: 'email', sample: 'Sample Data' },
    { Header: 'Phone No', accessor: 'phone', sample: 'Sample Data' },
    { Header: 'Status', accessor: 'status', sample: 'Sample Data' },
    { Header: 'Is Verified', accessor: 'is_verified', sample: 'Sample Data' },
   
  ];

  const fetchData = useCallback(async() => {
    try{
      const users = await UsersService.getAll();
      setRows(users.data.data);
      console.log("nsdbcms",users.data.data)
    }catch(error){
      console.error('Error fetching users:', error);
      toast.error(error?.response?.data?.message || error?.message);
    }finally{
      setLoading(false);
    }
  },[]);

  useEffect(() => { 
    fetchData();
  }, [fetchData]);

   const filteredRows = useMemo(() => {
      return rows.filter(row => {
        const matchesSearch = searchTerm === '' ||
          row?.company?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row?.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row?.status?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesCompany = !appliedFilters?.company || row?.company?.name?.toLowerCase().includes(appliedFilters?.company.toLowerCase());
        const matchesName = !appliedFilters?.name || row?.name?.toLowerCase().includes(appliedFilters?.name?.toLowerCase());
        const matchesEmail = !appliedFilters?.email || row?.email?.toLowerCase().includes(appliedFilters?.email?.toLowerCase());
        const matchesPhone = !appliedFilters?.phone || row?.phone?.toString().includes(appliedFilters?.phone);
        const matchesStatus = !appliedFilters?.status || row?.status?.toLowerCase().includes(appliedFilters?.status?.toLowerCase());
        
  
        return matchesSearch && matchesCompany && matchesName && matchesEmail && matchesPhone && matchesStatus;
      });
    }, [searchTerm, appliedFilters, rows]);

   const paginatedRows = useMemo(() => {
      const startIndex = (currentPage - 1) * parseInt(itemsPerPage, 10);
      const endIndex = startIndex + parseInt(itemsPerPage, 10);
      return filteredRows.slice(startIndex, endIndex);
    }, [filteredRows, currentPage, itemsPerPage]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterSubmit = (newFilters) => {
    setFilters(newFilters);
    setAppliedFilters(newFilters);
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
        await UsersService.delete(id);
      }
      setRows(prevRows => prevRows.filter(row => !ids.includes(row.id)));
      setShowConfirmModal(false);
      setSelectedRows([]);
    } catch (error) {
      console.error('Error deleting records:', error);
    }
  };

  const totalPages = Math.ceil(filteredRows.length / parseInt(itemsPerPage, 10));
  
   // Define filter fields for the Filters component
   const filterFields = [

    { name: 'company', placeholder: 'Enter Company' },
    { name: 'name', placeholder: 'Enter Name' },
    { name: 'email', placeholder: 'Enter Email' },
    { name: 'phone', placeholder: 'Enter Phone no' },
    { name: 'status', placeholder: 'Enter Status' },
  ];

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
                               <option value="20">20 per page</option>
                              <option value="40">40 per page</option>
                              <option value="60">60 per page</option>
                              <option value="100">100 per page</option>

                            </select>
                          </form>
                        </div>
                        <div className="col-auto">
                           {/* Use the Filters component here */}
                           <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} />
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
                      basePath="user"
                      showLimitedOptions={true}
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
                        heading='Delete User'
                        content='Are you sure you want to delete this user?'
                        type="user"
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
    </>
  )
}

export default ListUser;
