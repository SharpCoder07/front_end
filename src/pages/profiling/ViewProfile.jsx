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
import { Button } from 'react-bootstrap';
import ChangeStatusModal from '../../modals/ChangeStatus';

function ViewProfile() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState('');
    const [statusData, setStatusData] = useState('');
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const { handleSubmit: handleAssigneeSubmit, control: assigneeControl } = useForm();
    const { control: statusControl, handleSubmit: handleStatusSubmit } = useForm();
    const [callLogData, setCallLogData] = useState({});
    const [AssigneeList, setAssigneeList] = useState([]);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const handleCloseAssignModal = () => setShowAssignModal(false);
    const handleShowAssignModal = () => setShowAssignModal(true);
    const [showCallLogModal, setShowCallLogModal] = useState(false);
    const handleCloseCallLogModal = () => setShowCallLogModal(false);
    const handleShowCallLogModal = () => { setShowCallLogModal(true); }
    const [showStatusModal, setShowStatusModal] = useState(false);
    const handleCloseStatusModal = () => setShowStatusModal(false);
    const handleShowStatusModal = () => setShowStatusModal(true);
    const status = [
        { value: 'pending', label: 'Pending' },
        { value: 'verified', label: 'Verified' },
        { value: 'unverified', label: 'Unverified' }
    ];
    const today = new Date().toISOString().split('T')[0];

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
                    type_id: parseInt(id) || 0,
                    status: data.status || 'Status not found',
                    feedback_type: data.feedback_type || "negative",
                    response: data.response || "not_interested",
                    remarks: data.remarks || "NA",
                    rescheduled_at: data.date || null,
                }
            };

            const response = await CallLogService.createLog(requestBody);

            if (response.status === 201) {
                console.log('New log created:', response.data.data);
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

    const onSubmitStatus = async (data) => {
        try {
            const { status } = data;
            const requestBody = {
                data: {
                    status: status ? status.value : null,
                },
            };

            const response = await ProfilingService.changeProfilingStatus(id, requestBody);

            console.log(response)

            if (response.status === 200) {
                setProfile((prevProfile) => ({ ...prevProfile, status: status.value }));
                toast.success("Profile status updated successfully");
                handleCloseStatusModal();
            }
            else {
                toast.error(response.message || "An error occurred.");
            }

        } catch (error) {
            toast.error(error?.message || "An error occurred.");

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
                                id="rescheduleDate"
                                {...register('date', { required: 'Date is required' })}
                                onChange={(e) => setCallLogData({ ...callLogData, date: e.target.value })}
                                className={`form-control mb-2 ${errors.date ? 'is-invalid' : ''}`}
                                min={today}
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
                        <div className="container card p-3">
                            <div>
                                <NavLink className='float-end pb-4' to={`/profiling/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div>
                            <div className="row">
                                <div className="col-12 col-md-12 col-lg-8 mb-4">
                                    <div className="card p-4">
                                        <form>
                                            <div className='d-flex justify-content-between'>
                                            <div className="row col-12 col-md-6">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Product Name:</label>
                                                        &nbsp;<label>{profile?.product_name || 'Product name not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Name:</label>
                                                        &nbsp;<label>{profile?.name || 'Name not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Email:</label>
                                                        &nbsp;<label>{profile?.email || 'Email not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Phone No:</label>
                                                        &nbsp;<label>{profile?.phone || 'Phone no not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Mobile No:</label>
                                                        &nbsp;<label>{profile?.mobile_no || 'Mobile no not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Address:</label>
                                                        &nbsp;<label>{profile?.address || 'Address not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">City:</label>
                                                        &nbsp;<label>{profile?.city || 'City not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">State:</label>
                                                        &nbsp;<label>{profile?.state || 'State not found'}</label>
                                                    </div>                                               
                                            </div>
                                            <div className='custom-left-column'></div>
                                            <div className="row col-12 col-md-6">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Zipcode:</label>
                                                        &nbsp;<label>{profile?.zipcode || 'Zipcode not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Country:</label>
                                                        &nbsp;<label>{profile?.country || 'Country not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Company:</label>
                                                        &nbsp;<label>{profile?.company || 'Company not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Department:</label>
                                                        &nbsp;<label>{profile?.department || 'Department not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Designation:</label>
                                                        &nbsp;<label>{profile?.designation || 'Designation not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Source:</label>
                                                        &nbsp;<label>{profile?.source || 'Source not found'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Assigned To:</label>
                                                        &nbsp;<label>{profile?.assignedTo?.name || 'No assignees'}</label>
                                                    </div>
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Status:</label>
                                                        &nbsp;
                                                        <span className='d-flex'><label> {profile?.status || 'Status not found'}</label><span><Button size="sm" className="btnC">
                                                        <FaRegEdit size={15} onClick={handleShowStatusModal}/></Button></span></span>
                                                    </div>                                            
                                            </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>

                                <div className="col-12 col-md-12 col-lg-4 mb-4">
                                    <div class="card">
                                        <div class="card-header">

                                            <h4 class="card-header-title">
                                                Recent Activity
                                            </h4>

                                            <a class="small" href="#!">View all</a>

                                        </div>
                                        <div class="card-body">

                                            <div class="list-group list-group-flush list-group-activity my-n3">
                                                <div class="list-group-item">
                                                    <div class="row">
                                                        <div class="col-auto">

                                                            <div class="avatar avatar-sm">
                                                                <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                    <i class="fe fe-mail"></i>
                                                                </div>
                                                            </div>

                                                        </div>
                                                        <div class="col ms-n2">

                                                            <h5 class="mb-1">
                                                                Launchday 1.4.0 update email sent
                                                            </h5>

                                                            <p class="small text-gray-700 mb-0">
                                                                Sent to all 1,851 subscribers over a 24 hour period
                                                            </p>

                                                            <small class="text-body-secondary">
                                                                2m ago
                                                            </small>

                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="list-group-item">
                                                    <div class="row">
                                                        <div class="col-auto">

                                                            <div class="avatar avatar-sm">
                                                                <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                    <i class="fe fe-archive"></i>
                                                                </div>
                                                            </div>

                                                        </div>
                                                        <div class="col ms-n2">

                                                            <h5 class="mb-1">
                                                                New project "Goodkit" created
                                                            </h5>

                                                            <p class="small text-gray-700 mb-0">
                                                                Looks like there might be a new theme soon.
                                                            </p>

                                                            <small class="text-body-secondary">
                                                                2h ago
                                                            </small>

                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="list-group-item">
                                                    <div class="row">
                                                        <div class="col-auto">

                                                            <div class="avatar avatar-sm">
                                                                <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                    <i class="fe fe-code"></i>
                                                                </div>
                                                            </div>

                                                        </div>
                                                        <div class="col ms-n2">

                                                            <h5 class="mb-1">
                                                                Dashkit 1.5.0 was deployed.
                                                            </h5>

                                                            <p class="small text-gray-700 mb-0">
                                                                A successful to deploy to production was executed.
                                                            </p>

                                                            <small class="text-body-secondary">
                                                                2m ago
                                                            </small>

                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="list-group-item">
                                                    <div class="row">
                                                        <div class="col-auto">

                                                            <div class="avatar avatar-sm">
                                                                <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                    <i class="fe fe-git-branch"></i>
                                                                </div>
                                                            </div>

                                                        </div>
                                                        <div class="col ms-n2">

                                                            <h5 class="mb-1">
                                                                "Update Dependencies" branch was created.
                                                            </h5>

                                                            <p class="small text-gray-700 mb-0">
                                                                This branch was created off of the "master" branch.
                                                            </p>

                                                            <small class="text-body-secondary">
                                                                2m ago
                                                            </small>

                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                            <LogsTable taskType={"profilings"}/>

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
                    reset={reset}
                    today={today}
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

                {/* Change Status Modal */}
                <ChangeStatusModal
                    show={showStatusModal}
                    handleClose={handleCloseStatusModal}
                    handleSubmit={handleStatusSubmit}
                    control={statusControl}
                    status={status}
                    onSubmit={onSubmitStatus}
                    errors={errors}
                />
                <ToastContainer />
            </div>
        </>
    );
}

export default ViewProfile;
