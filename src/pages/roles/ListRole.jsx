import React, { useEffect, useState, useMemo } from "react";
import AppSidebar from "../../components/AppSidebar";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import RolesService from "../../services/RolesService";
import { Link, useNavigate } from "react-router-dom";
import { BsFillTrashFill, BsPencil } from "react-icons/bs";
import EditRoleModal from "./EditRoleModal";
import { toast, ToastContainer } from "react-toastify";
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
import ConfirmModal from '../../modals/ConfirmModal';

const ListRole = () => {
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
        product: '',
        phone: '',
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
    const [selectedRole, setSelectedRole] = useState({name: "", label: ""});
    const navigate = useNavigate();
    const fetchRoles = async() => {
        setLoading(true);
        try{
            const roles = await RolesService.getAll();
            setRows(roles.data.data);
        }catch(error){
            console.error('Error in fetching roles:', error.message);
            setAlert(true)
            setErrors(error.response?.data?.message || error.message)
        }finally{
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
        try{
            await RolesService.update(selectedRole.id, {data});
            setShowEditModal(false);
            setRows(prevRows =>{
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
        }catch(error){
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
        fetchRoles();
      };
    
      const handleFilterSubmit = (e) => {
        e.preventDefault();
        setAppliedFilters(filters);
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

      const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));

    return (
        <>
        <AppSidebar />
        <div className="main-content">
            <AppHeader/>
            <div className="container-fluid">
                <div className="row justify-content-center">
                    <div className="col-12 ">
                        <PageHeader title="Role" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
                        {alert && (
                            <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                <strong> {errors ?? ''}!</strong>
                                <button type="button" onClick={() =>setAlert(false)} className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                            </div>
                        )}
                        <div className="tab-content">
                            <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                <div className="card">
                                    <div className="card-header">
                                        <div className="row align-items-center">
                                            <div className="col">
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
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <EditRoleModal data={selectedRole} show={showEditModal} handleSave={handleSave} handleClose={handleClose}/>
        <ToastContainer/>
        </>
    )
}

export default ListRole;