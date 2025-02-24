import React, { useState, useEffect } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from "../../components/AppHeader"
import PageHeader from '../../components/PageHeader'
import { BsFillTrashFill } from "react-icons/bs";
import { FaEye } from "react-icons/fa";
import { Link, NavLink } from 'react-router-dom';
import PlanService from '../../services/PlanService';
import ConfirmModal from "../../modals/ConfirmModal";
import { toast, ToastContainer } from "react-toastify";
import ViewPlanModal from './ViewPlanModal';

const ListPlan = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [alert, setAlert] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [planId, setPlanId] = useState(null);
    const [moduleType, setModuleType] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState({});

    const fetchPlans = async () => {
        try {
            const response = await PlanService.getAll();
            if (response.status === 200) {
                setRows(response?.data?.data?.plans);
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
        fetchPlans();
    }, [])

    const handleEditClick = (row) => {
        setSelectedPlan(row);
        setShowViewModal(true);
    }
    const handleDeleteClick = (row) => {
        setModuleType('plans');
        setPlanId(row.id);
        setShowConfirmModal(true);
    }
    const handleDelete = async (id) => {
        if (!id) return;
        try {
            const response = await PlanService.delete(id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchPlans();
                setShowConfirmModal(false);
            } else {
                console.error("Error in deleting plans", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            setError(error);
            toast.error(error.message);
            console.log("Error in deleting plans", error);
        }
    };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Plans' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Plans" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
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
                                                        <ul className="dropdown-menu">
                                                            <li>
                                                                <a className="dropdown-item" href="/page1">Option 1</a>
                                                            </li>
                                                            <li>
                                                                <a className="dropdown-item" href="/page2">Option 2</a>
                                                            </li>
                                                        </ul>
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
                                                        <th scope="col">Price</th>
                                                        <th scope="col">Duration</th>
                                                        <th scope="col">Description</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Array.isArray(rows) && rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={row.id}>
                                                                <th scope="row">{index + 1}</th>
                                                                <td> <NavLink to={`/plans/${row.id}/edit`}>{row.name}</NavLink></td>
                                                                <td>{row?.label}</td>
                                                                <td>{row?.price || "Not Set"}</td>
                                                                <td>{row?.duration || 0}</td>
                                                                <td>{row?.description}</td>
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
            <ViewPlanModal data={selectedPlan} show={showViewModal} handleClose={handleClose} />
            {showConfirmModal && (
                <ConfirmModal show={showConfirmModal} onCancel={handleCancel} onConfirm={handleDelete} id={planId} type={moduleType} heading='Delete Plan'
                content='Are you sure you want to delete this plan?' />
            )
            }
            <ToastContainer />
        </>
    )
}

export default ListPlan