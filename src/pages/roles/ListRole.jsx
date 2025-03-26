import React, { useEffect, useState } from "react";
import AppSidebar from "../../components/AppSidebar";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import RolesService from "../../services/RolesService";
import { Link, useNavigate } from "react-router-dom";
import { BsFillTrashFill, BsPencil } from "react-icons/bs";
import EditRoleModal from "./EditRoleModal";
import { toast, ToastContainer } from "react-toastify";
const ListRole = () => {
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
                                    <div className="table-responsive">
                                        {loading && (
                                            <div className="text-center">Loading...</div>
                                        )}
                                        <table className="table table-sm table-nowrap">
                                            <thead>
                                                <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">Name</th>
                                                <th scope="col">Label</th>
                                                <th scope="col">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                            {rows.length > 0 ? 
                                                rows.map((row, index) => (
                                                    <tr key={row.id}>
                                                        <th scope="row">{row.id} {++index}</th>
                                                        <td>{row.name}</td>
                                                        <td>{row.label}</td>
                                                        <td><Link to='' onClick={() => handleEditClick(row)}><BsPencil/></Link> | <Link to=''><BsFillTrashFill/></Link></td>
                                                    </tr>
                                                ))
                                            :
                                                <tr>
                                                    <td> No data</td>
                                                </tr>
                                            }
                                            </tbody>
                                        </table>
                                    </div>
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