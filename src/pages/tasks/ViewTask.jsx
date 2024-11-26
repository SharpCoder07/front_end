import React, { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import TasksService from '../../services/TasksService';
import { FaRegEdit } from "react-icons/fa";
import { useForm } from 'react-hook-form';
import CallLogService from '../../services/CallLogService';

function ViewTask() {
    const { id } = useParams();
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState('');
    const [statusData, setStatusData] = useState('');
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [callLogData, setCallLogData] = useState({
        status: '',
        feedback_type: '',
        response: '',
        remarks: '',
        date: '',
    });

    useEffect(() => {
        const fetchTask = async () => {
            try {
                const response = await TasksService.getTask(id);
                if (response.status) {
                    setTask(response.data.data);
                } else {
                    setError(response.data.message);
                }
            } catch (error) {
                setError('Something went wrong');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchTask();
        }
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    const onSubmit = async (data) => {
        try {
            const payload = {
                type: "leads",
                task_id: id,
                status: callLogData.status,
                feedback_type: callLogData.feedback_type,
                response: callLogData.response,
                remarks: callLogData.remarks,
                rescheduled_at: callLogData.date,
            };

            const response = await CallLogService.createLog(payload);

            console.log(payload)

            if (response.status === 200) {
                alert('Call log saved successfully!');
            } else {
                alert('Failed to save call log');
            }
        } catch (error) {
            console.error('Error submitting data:', error);
            alert('Something went wrong while saving the data');
        }
    };

    const handleStatusChange = (e) => {
        const value = e.target.value;
        setSelectedStatus(value);
        setCallLogData(prevState => ({ ...prevState, status: value }));
        if (value === '1' || value === '2') {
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

                        {value === '1' && (
                            <div className="form-group mt-3">
                                <select
                                    className="form-select"
                                    {...register('feedback_type', { required: 'Feedback type is required' })}
                                    onChange={(e) => setCallLogData({ ...callLogData, feedback_type: e.target.value })}
                                >
                                    <option value="">Select Feedback Type</option>
                                    <option value="positive">Positive</option>
                                    <option value="negative">Negative</option>
                                    <option value="neutral">Neutral</option>
                                </select>
                                {errors.feedback_type && <p className="text-danger">{errors.feedback_type.message}</p>}
                            </div>
                        )}

                        <div className="form-group mt-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Response"
                                {...register('response')}
                                onChange={(e) => setCallLogData({ ...callLogData, response: e.target.value })}
                            />
                        </div>

                        <div className="form-group mt-3">
                            <button type="submit" className="btn btn-primary">Save</button>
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
                            title="Task"
                            button_label="Call Logs"
                            button_label2="Assign"
                            buttonAttributes={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#exampleModal' }}
                            buttonAttributes2={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#assignModal' }}
                            className="btn btn-primary mx-1"
                            className2="btn btn-info me-1"
                            className3="btn btn-dark"
                        />
                        <div className="container card p-5">
                            <div>
                                <NavLink className="float-end pb-4" to={`/tasks/${id}/edit`}>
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
                                                        <label className="form-label">Subject:</label>
                                                        <label>{task.subject}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Start Date:</label>
                                                        <label>{task.start_date}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Due Date:</label>
                                                        <label>{task.due_date}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Priority:</label>
                                                        <label>{task.priority}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Tags:</label>
                                                        <label>{task.tags}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Description:</label>
                                                        <label>{task.description}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Type:</label>
                                                        <label>{task.type}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Attachment:</label>
                                                        <label>{task.attachment}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Modals */}
                {/* Call Logs Modal */}
                <div className="modal fade" id="exampleModal" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-3" id="exampleModalLabel">Call Logs</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <select className="form-select"
                                            aria-label="Default select example"
                                            value={selectedStatus}
                                            onChange={handleStatusChange}>
                                            <option value="">-- Select Call Status --</option>
                                            <option value="1">Connected</option>
                                            <option value="2">Disconnected</option>
                                            <option value="3">Not Reachable</option>
                                            <option value="4">Invalid No</option>
                                        </select>
                                    </div>
                                    <div className="mt-3">
                                        {statusData && <p>{statusData}</p>}
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="submit" className="btn btn-primary">Save</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Assign Modal */}
                <div className="modal fade" id="assignModal" aria-labelledby="assignModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-3" id="assignModalLabel">Assign</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <label htmlFor="searchInput" className="form-label">Search:</label>
                                        <input type="text" className="form-control" id="searchInput" placeholder="Search..." />
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-primary">Assign</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ViewTask;
