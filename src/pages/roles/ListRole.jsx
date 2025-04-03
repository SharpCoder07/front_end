import React, { useEffect, useState, useMemo } from "react";
import AppSidebar from "../../components/AppSidebar";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import RolesService from "../../services/RolesService";
import { useNavigate } from "react-router-dom";
import EditRoleModal from "./EditRoleModal";
import { toast, ToastContainer } from "react-toastify";
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
import ConfirmModal from '../../modals/ConfirmModal';
import Filters from '../../components/Filters';

const ListRole = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState('20');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ 
    name: '',
    label: '', 
  });
  const columns = [
    { Header: '', accessor: '', sample: 'Sample Data' },
    { Header: 'ID', accessor: 'id', sample: 'Sample Data' },
    { Header: 'Name', accessor: 'name', sample: 'Sample Data' },
    { Header: 'Label', accessor: 'label', sample: 'Sample Data' },
    { Header: 'Action', accessor: 'action1', sample: 'Sample Data' },
  ];
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [rows, setRows] = useState([]);
  const [errors, setErrors] = useState('');
  const [alert, setAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState({ name: "", label: "" });
  const navigate = useNavigate();
  const fetchRoles = async () => {
    setLoading(true);
    try {
      const roles = await RolesService.getAll();
      setRows(roles.data.data);
    } catch (error) {
      console.error('Error in fetching roles:', error.message);
      setAlert(true)
      setErrors(error.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {

    fetchRoles();
  }, []);

  const handleEditClick = (role) => {
    setShowEditModal(true);
    setSelectedRole(role)
  }
  const handleSave = async (data) => {
    try {
      await RolesService.update(selectedRole.id, { data });
      setShowEditModal(false);
      setRows(prevRows => {
        const updatedRows = prevRows.map(role =>
          role.id === selectedRole.id ? {
            ...role,
            name: data?.name,
            label: data?.label,
            permissions: data?.permissions,
            modules: data?.modules
          } : role
        )
        return updatedRows;
      });
      toast.success('Role updated successfully!');
      setTimeout(() => {
        navigate('/role')
      }, 1000)
    } catch (error) {
      console.error('Error in updating role', error);
      setAlert(true)
      setErrors(error)
    }
  }

  const handleClose = () => {
    setShowEditModal(false);
  }

  const filteredRows = useMemo(() => {
    return rows.filter(row => {
      const matchesSearch = searchTerm === '' ||
        row?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row?.label?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesName = !appliedFilters?.name || row?.name?.toLowerCase().includes(appliedFilters?.name?.toLowerCase());
      const matchesLabel = !appliedFilters?.label || row?.label?.toLowerCase().includes(appliedFilters?.label?.toLowerCase());


      return matchesSearch && matchesName && matchesLabel;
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
        await RolesService.delete(id);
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
    { name: 'name', placeholder: 'Enter Name' },
    { name: 'label', placeholder: 'Enter Label' },
  ];

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader title="Role" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
              {alert && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  <strong> {errors ?? ''}!</strong>
                  <button type="button" onClick={() => setAlert(false)} className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
              )}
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
                      handleEditClick={handleEditClick}
                      basePath="role"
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
                        heading='Delete Role'
                        content='Are you sure you want to delete this role?'
                        type="role"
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
      <EditRoleModal data={selectedRole} show={showEditModal} handleSave={handleSave} handleClose={handleClose} />
      <ToastContainer />
    </>
  )
}

export default ListRole;