import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';
import { FaRegEdit } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import CallLogService from '../../services/CallLogService';
import Assign from '../../modals/Assign';
import UsersService from '../../services/UsersService';
import LogsTable from '../../components/LogsTable'
import CallLog from '../../modals/CallLog';

function ViewProfile() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState('');
    const [statusData, setStatusData] = useState('');
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { handleSubmit: handleAssigneeSubmit, control: assigneeControl } = useForm();
    const [callLogData, setCallLogData] = useState({});
    const [AssigneeList, setAssigneeList] = useState([]);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const handleCloseAssignModal = () => setShowAssignModal(false);
    const handleShowAssignModal = () => setShowAssignModal(true);
    const [showCallLogModal, setShowCallLogModal] = useState(false);
    const handleCloseCallLogModal = () => setShowCallLogModal(false);
    const handleShowCallLogModal = () => { setShowCallLogModal(true); }


    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await ProfilingService.getProfiling(id);
                if (response.status) {
                    setProfile(response.data.data);
                } else {
                    setError(response.data.message);
                }
            } catch (error) {
                setError('Something went wrong');
            } finally {
                setLoading(false);
            }
        };

        const fetchAssignees = async () => {
            try {
                const response = await UsersService.getAll();
                const assignees = response.data.data;

                const formattedAssigneeList = assignees.map((assignee) => ({
                    value: assignee.id,
                    label: assignee.name,
                }));

                setAssigneeList(formattedAssigneeList);
            } catch (err) {
                toast.error('Failed to load assignees');
            }
        };

        fetchProfile();
        fetchAssignees();

    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    const onSubmit = async (data) => {

        try {
            const requestBody = {
                data: {
                    type: "profilings",
                    type_id: parseInt(id),
                    status: data.status,
                    feedback_type: data.feedback_type || "negative",
                    response: data.response,
                    remarks: data.remarks,
                    rescheduled_at: data.date,
                }
            };


            const response = await CallLogService.createLog(requestBody);

            if (response.status === 201) {
                handleCloseCallLogModal();
                toast.success('Call log saved successfully!');

            } else {
                toast.error('Failed to save call log');
            }
        } catch (error) {
            toast.error('Something went wrong while saving the data');
        }
    };

    const onSubmitAssignee = async (data) => {
        const assigneeId = data.assignee.map((assignee) => assignee.value);
        const requestBody = {
            data: {
                assigned_to: assigneeId
            }
        };

        try {
            const response = await ProfilingService.profilingAssignToUser(id, requestBody);

            if (response.status === 200) {
                const assignResponse = await ProfilingService.getProfiling(id);
                if (assignResponse.status) {
                    setProfile(assignResponse.data.data);
                } else {
                    toast.error('Failed to update profile');
                }

                toast.success('Profile assigned to user successfully');
                handleCloseAssignModal();
            } else {
                toast.error('Failed to assign profile');
            }
        } catch (error) {
            toast.error('An error occurred. Please try again.');
        }
    };

    const handleCallLog = (e) => {
        const value = e.target.value;
        setSelectedStatus(value);
        setCallLogData(prevState => ({ ...prevState, status: value }));
        if (value === 'connected' || value === 'disconnected') {
            setStatusData(
                <div>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="form-group">
                            <label htmlFor="rescheduleDate" className="form-label">Reschedule Date & Time</label>
                            <input
                                type="date"
                                className="form-control mb-2"
                                id="rescheduleDate"
                                {...register('date', { required: 'Date is required' })}
                                onChange={(e) => setCallLogData({ ...callLogData, date: e.target.value })}
                            />
                            {errors.date && <p className="text-danger">{errors.date.message}</p>}
                        </div>

                        <div className="form-group mt-3">
                            <textarea
                                className="form-control"
                                id="callRemark"
                                rows="2"
                                placeholder="Call Remark"
                                {...register('remarks', { required: 'Remark is required' })}
                                onChange={(e) => setCallLogData({ ...callLogData, remarks: e.target.value })}
                            ></textarea>
                            {errors.remarks && <p className="text-danger">{errors.remarks.message}</p>}
                        </div>

                        {value === 'connected' && (
                            <div className="form-group mt-3">
                                <select
                                    className="form-select"
                                    {...register('feedback_type', { required: 'Feedback type is required' })}
                                    onChange={(e) => setCallLogData({ ...callLogData, feedback_type: e.target.value })}
                                >
                                    <option value="">Select Feedback Type</option>
                                    <option value="positive">Positive</option>
                                    <option value="negative">Negative</option>
                                </select>
                                {errors.feedback_type && <p className="text-danger">{errors.feedback_type.message}</p>}
                            </div>
                        )}

                        <div className="form-group mt-3">
                            <select
                                className="form-select"
                                {...register('response', { required: 'response type is required' })}
                                onChange={(e) => setCallLogData({ ...callLogData, response: e.target.value })}
                            >
                                <option value="">Select Response Type</option>
                                <option value="interested">Interested</option>
                                <option value="not_interested">Not Interested</option>
                            </select>
                            {errors.feedback_type && <p className="text-danger">{errors.feedback_type.message}</p>}
                        </div>
                    </form>
                </div>
            );
        } else {
            setStatusData(null);
        }
    };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader
                            title='Customer Profiling'
                            button_label="Call Logs"
                            button_label2="Assign"
                            buttonAttributes={{ onClick: handleShowCallLogModal }}
                            buttonAttributes2={{ onClick: handleShowAssignModal }}
                            className="btn btn-primary mx-1"
                            className2="btn btn-info me-1"
                            className3="btn btn-dark"
                        />

                        <div className="container card p-5">
                            <div>
                                <NavLink className='float-end pb-4' to={`/profiling/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div>
                            <div className="row">
                                <div className="col-12 col-md-12 col-lg-8 mb-4">
                                    <div className="card p-4">
                                        <form>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Product Name:</label>
                                                        &nbsp;<label>{profile.product_name}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Name:</label>
                                                        &nbsp;<label>{profile.name}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Email:</label>
                                                        &nbsp;<label>{profile.email}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Phone No:</label>
                                                        &nbsp;<label>{profile.phone}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Mobile No:</label>
                                                        &nbsp;<label>{profile.mobile_no}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Address:</label>
                                                        &nbsp;<label>{profile.address}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">City:</label>
                                                        &nbsp;<label>{profile.city}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">State:</label>
                                                        &nbsp;<label>{profile.state}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Zipcode:</label>
                                                        &nbsp;<label>{profile.zipcode}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Country:</label>
                                                        &nbsp;<label>{profile.country}</label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Company:</label>
                                                        &nbsp;<label>{profile.company}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Department:</label>
                                                        &nbsp;<label>{profile.department}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Designation:</label>
                                                        &nbsp;<label>{profile.designation}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Source:</label>
                                                        &nbsp;<label>{profile.source}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Status:</label>
                                                        &nbsp;<label>{profile.status}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Assigned To:</label>
                                                        &nbsp;<label>{profile?.assignedTo?.name}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>

                                <div className="col-12 col-md-12 col-lg-4 mb-4">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="card-header-title">Recent Activity</h4>
                                            <a className="small" href="#!">View all</a>
                                        </div>
                                        <div className="card-body">
                                            <div className="list-group list-group-flush list-group-activity my-n3">
                                                {/* Example static content */}
                                                <div className="list-group-item">
                                                    <div className="row">
                                                        <div className="col-auto">
                                                            <div className="avatar avatar-sm">
                                                                <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                    <i className="fe fe-mail"></i>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col ms-n2">
                                                            <h5 className="mb-1">Launchday 1.4.0 update email sent</h5>
                                                            <p className="small text-gray-700 mb-0">Sent to all 1,851 subscribers over a 24 hour period</p>
                                                            <small className="text-body-secondary">2m ago</small>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* Add more list-group items as needed */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <hr className="my-5" />
                        </div>
                    </div>
                </div>

                {/* Call Logs Modal */}

                <CallLog
                    show={showCallLogModal}
                    handleClose={handleCloseCallLogModal}
                    handleSubmit={handleSubmit}
                    onSubmit={onSubmit}
                    register={register}
                    errors={errors}
                    selectedStatus={selectedStatus}
                    handleCallLog={handleCallLog}
                    statusData={statusData}

                />


                {/* Assign Task Modal */}
                <Assign
                    show={showAssignModal}
                    handleClose={handleCloseAssignModal}
                    handleSubmit={handleAssigneeSubmit}
                    control={assigneeControl}
                    AssigneeList={AssigneeList}
                    onSubmit={onSubmitAssignee}
                    errors={errors}
                />

                <ToastContainer />
            </div>
            <LogsTable taskType={"profilings"} />
        </>
    );
}

export default ViewProfile;
