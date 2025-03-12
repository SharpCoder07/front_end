import React, { useEffect, useState } from 'react'
import AppSidebar from '../../../components/AppSidebar'
import AppHeader from '../../../components/AppHeader'
import PageHeader from '../../../components/PageHeader'
import ConfigurationService from '../../../services/ConfigurationsServices';
import { BsFillTrashFill, BsPencil } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import ConfirmModal from '../../../modals/ConfirmModal';
import UpdateFeedbackSettings from './UpdateFeedbackSettings';

const FeedbackSettings = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [feedbackId, setFeedbackId] = useState(null);
    const moduleType = "feedback-settings";
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [feedbackData, setFeedbackData] = useState({});

    const fetchFeedbackSettings = async () => {
        setLoading(true);
        try {
            const response = await ConfigurationService.getAllConfiguration('feedback-settings');
            if (response.status === 200) {
                setLoading(false);
                setRows(response?.data?.data?.configuration);
            }
        } catch (error) {
            setLoading(false);
            console.error(error);
            toast.error(error?.response?.data?.message || error?.message || "An error occurred");
        }
    };
    useEffect(() => {
        fetchFeedbackSettings();
    }, []);

    const handleEditClick = async (row) => {
        if (!row.id) return;
       try {
        const response = await ConfigurationService.getConfiguration(row.id);
        if (response.status === 200) {
            setFeedbackData(response?.data?.data);
            setShowUpdateModal(true);
            setFeedbackId(row.id);
        }
       } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || "An error occurred");
       }
    }
    const handleDeleteClick = async (row) => {
        setFeedbackId(row.id);
        setShowConfirmModal(true);
    }
    const handleDelete = async (id) => {
        try {
            const response = await ConfigurationService.deleteConfiguration(id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchFeedbackSettings();
                setShowConfirmModal(false);

            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || "An error occurred");
        }
    }
    const handleCancel = () => {
        setShowConfirmModal(false);
        setShowUpdateModal(false);
    }
    const onSubmit = async (data) => {
        try {
            data.type = moduleType;
            data.value = [data.value];
            const response = await ConfigurationService.updateConfiguration(feedbackId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchFeedbackSettings();
                setShowUpdateModal(false);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || "An error occurred");
        }
    }
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Feedback Settings' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Feedback Settings" button_label="Add New" link_to="create" className="btn btn-primary btn-sm" />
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
                                                        <th scope="col">Value</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Array.isArray(rows) && rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={row.id}>
                                                                <td>{index + 1}</td>
                                                                <td>{row?.name}</td>
                                                                <td>{row?.value}</td>
                                                                <td><Link to='' onClick={() => handleEditClick(row)}><BsPencil /></Link> | <Link to='' onClick={() => handleDeleteClick(row)}><BsFillTrashFill /></Link></td>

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
            <ToastContainer />
            {showConfirmModal && (
                <ConfirmModal show={showConfirmModal}
                    onCancel={handleCancel}
                    onConfirm={handleDelete}
                    id={feedbackId}
                    heading="Feedback Settings"
                    content="Are you sure you want to delete this setting ?"
                    type={moduleType} />
            )
            }
            {showUpdateModal && (
                <UpdateFeedbackSettings
                    show={showUpdateModal}
                    handleClose={handleCancel}
                    onSubmit={onSubmit}
                    data={feedbackData}
                />
            )}

        </>
    )
}

export default FeedbackSettings