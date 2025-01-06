import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import LeadsService from '../../services/LeadsService';
import { FaRegEdit } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import LogsTable from '../../components/LogsTable';
import CallLogService from '../../services/CallLogService';
import UsersService from '../../services/UsersService';
import CallLog from '../../modals/CallLog';
import Assign from '../../modals/Assign';
import { Button } from 'react-bootstrap';
import ChangeStatusModal from '../../modals/ChangeStatus';

function ViewLead() {
    const { id } = useParams();
    const [lead, setLead] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState('');
    const [statusData, setStatusData] = useState('');
    const { register, handleSubmit, formState: { errors } , reset } = useForm();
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
        { value: 'open', label: 'Open' },
        { value: 'converted', label: 'Converted' },
        { value: 'closed', label: 'Closed' },
        { value: 'Lost', label: 'Lost' }
    ];

    useEffect(() => {
        const fetchLead = async () => {
            try {
                const response = await LeadsService.get(id);
                if (response.status) {
                    setLead(response.data.data);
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

        fetchLead();
        fetchAssignees();

    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    const onSubmit = async (data) => {

        try {
            const requestBody = {
                data: {
                    type: "leads",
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
            const response = await LeadsService.leadAssignToUser(id, requestBody);

            if (response.status === 200) {
                const assignResponse = await LeadsService.get(id);
                if (assignResponse.status) {
                    setLead(assignResponse.data.data);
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

            const response = await LeadsService.changeLeadStatus(id, requestBody);

            console.log(response)

            if (response.status === 200) {
                setLead((prevLead) => ({ ...prevLead, status: status.value }));
                toast.success("Lead status updated successfully");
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
                            title='Customer Lead'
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
                                <NavLink className='float-end pb-4' to={`/leads/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div>
                            <div className="row">
                                <div className="col-12 col-md-12 col-lg-8 mb-4">
                                    <div className="card p-4">
                                        <form>
                                            <div className="row">
                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Name:</label>
                                                    &nbsp;<label>{lead?.name || 'Name not found'}</label>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Email:</label>
                                                    &nbsp;<label>{lead?.email || 'Email not found'}</label>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Phone:</label>
                                                    &nbsp;<label>{lead?.phone || 'Phone no not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Company:</label>
                                                    &nbsp;<label>{lead?.company || 'Company not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Address:</label>
                                                    &nbsp;<label>{lead?.address || 'Address not found'}</label>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">City:</label>
                                                    &nbsp;<label>{lead?.city || 'City not found'}</label>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">State:</label>
                                                    &nbsp;<label>{lead?.state || 'State not found'}</label>
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Country:</label>
                                                    &nbsp;<label>{lead?.country || 'Country not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Zip Code:</label>
                                                    &nbsp;<label>{lead?.zipcode || 'Zipcode not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Lead Value:</label>
                                                    &nbsp;<label>{lead?.value || 'Lead value not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Tags:</label>
                                                    &nbsp;<label>{lead?.tags || 'Tags not found'}</label>
                                                </div>
                                            </div>


                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Source:</label>
                                                    &nbsp;<label>{lead?.source || 'Source not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Designation:</label>
                                                    &nbsp;<label>{lead?.designation || 'Designation not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Department:</label>
                                                    &nbsp;<label>{lead?.department || 'Department not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                <div className="form-group d-flex justify-content-between">
                                                    <label className="form-label custom-font-color">Website:</label>
                                                    &nbsp;<label>{lead?.website || 'Website not found'}</label>
                                                </div>
                                            </div>

                                            <div className="col-12 col-md-6">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label custom-font-color">Assigned To:</label>
                                                        &nbsp;<label>{lead?.assignedTo?.name || 'No assignees'}</label>
                                                    </div>
                                            </div>
                                            <div className="col-12 col-md-6">
                                            <div className="form-group d-flex justify-content-between align-items-center">
                                                <label className="form-label custom-font-color">Status:</label>
                                                <div>
                                                    <label>{lead?.status || 'Status not found'}</label>
                                                    <span><Button size="sm" className="btnC align-baseline">
                                                        <FaRegEdit size={15} onClick={handleShowStatusModal} />
                                                    </Button>
                                                    </span>
                                                </div>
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
            <LogsTable taskType={"leads"} />
        </>
    );
}

export default ViewLead;
