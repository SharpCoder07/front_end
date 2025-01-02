import React, { useState, useEffect } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from "../../components/AppHeader"
import PageHeader from '../../components/PageHeader'
import { BsFillTrashFill } from "react-icons/bs";
import { FaEye } from "react-icons/fa";
import { Link, NavLink } from 'react-router-dom';
import GroupService from '../../services/GroupService';
import ConfirmModal from "../../modals/ConfirmModal";
import { toast, ToastContainer } from "react-toastify";
import ViewGroupModal from './ViewGroupModal';


const ListGroup = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [alert, setAlert] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [groupId, setGroupId] = useState(null);
    const [moduleType, setModuleType] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState({});


    const fetchGroups = async () => {
        try {
            const response = await GroupService.getAll();
            if (response.status === 200) {
                setRows(response?.data?.data?.groups);
                setLoading(false);
            }
        } catch (error) {
            setError(error.message);
            setLoading(false);
            setAlert(true);
        } finally {
            setLoading(false);
        }
    }
    const handleCancel = () => {
        setShowConfirmModal(false);
    }
    const handleClose = () => {
        setShowViewModal(false);
    }

    useEffect(() => {
        fetchGroups();
    }, [])

    const handleEditClick = (row) => {
        setSelectedGroup(row);
        setShowViewModal(true);
        console.log(row);
    }
    const handleDeleteClick = (row) => {
        setModuleType('group');
        setGroupId(row.id);
        setShowConfirmModal(true);
        console.log(row);
    }
    const handleDelete = async (id) => {
        if (!id) return;
         try {
             const response = await GroupService.delete(id);
             if (response.status === 200) {
                 toast.success(response?.data?.message);
                 fetchGroups();
                 setShowConfirmModal(false);
             } else {
                 console.error("Error in deleting group", response);
                 toast.error(response?.data?.message);
             }
         } catch (error) {
             setError(error);
             toast.error(error.message);
             console.log("Error in deleting group", error);
         }
     };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Groups' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Groups" button_label="Add New" link_to="create" className="btn btn-primary" />
                            {alert && (
                                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                    <strong> {error}!</strong>
                                    <button type="button" onClick={() => setAlert(false)} className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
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
                                                        <th scope="col">Label</th>
                                                        <th scope="col">Name</th>
                                                        <th scope="col">Description</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Array.isArray(rows) && rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={row.id}>
                                                                <th scope="row">{index + 1}</th>
                                                                <td> <NavLink to={`/groups/${row.id}/edit`}>{row.name}</NavLink></td>
                                                                <td>{row?.label}</td>
                                                                <td>{row?.name}</td>
                                                                <td>{row.description}</td>
                                                                <td><Link to='' onClick={() => handleEditClick(row)}><FaEye /></Link> | <Link to='' onClick={() => handleDeleteClick(row)}><BsFillTrashFill /></Link></td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="6" className="text-center">No data available</td>
                                                        </tr>
                                                    )}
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
            <ViewGroupModal data={selectedGroup} show={showViewModal} handleClose={handleClose }/>
            { showConfirmModal &&(
                        <ConfirmModal
                        show={showConfirmModal}
                        onCancel={handleCancel}
                        onConfirm={handleDelete}
                        id={groupId}
                        type={moduleType}
                        heading="Delete Group"
                        content={"Are you sure you want to delete this group?"}
                        />
                    )
                }
            <ToastContainer />
        </>
    )
}

export default ListGroup