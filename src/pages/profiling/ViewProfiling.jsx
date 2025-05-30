import { useState, useEffect } from 'react';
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
import ChangeStatusModal from '../../modals/ChangeStatus';
import RecentActivity from '../../components/RecentActivity';
import ViewCard from '../../components/ViewCard';
import { profilingStatusOptions } from '../../utils/OptionUtils';

function ViewProfiling() {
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
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    const handleShowRecentActivity = () => setShowRecentActivity(true);
    const handleClosRecentActivity = () => setShowRecentActivity(false);
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
    const fields = [
        { label: 'Product Name', key: 'product', render: (product) => product?.name || 'N/A' },
        { label: 'Name', key: 'name' },
        { label: 'Email', key: 'email' },
        { label: 'Phone No', key: 'phone' },
        { label: 'Mobile No', key: 'mobile_no' },
        { label: 'Address', key: 'address' },
        { label: 'City', key: 'city' },
        { label: 'State', key: 'state' },
        { label: 'Zipcode', key: 'zipcode' },
        { label: 'Country', key: 'country' },
        { label: 'Company', key: 'company' },
        { label: 'Company Type', key: 'company_type' },
        { label: 'Department', key: 'department' },
        { label: 'Designation', key: 'designation' },
        { label: 'Source', key: 'source' },
        { label: 'Industry Type', key: 'industry_type' },
        { label: 'Employee Count', key: 'employee_count' },
        { label: 'Assigned To', key: 'assignedTo', render: (assignedTo) => assignedTo?.name || 'N/A' },
        {
            label: 'Status',
            key: 'status',
            render: (status) => {
                const badgeClass =
                    status === 'verified' ? 'bg-success' :
                        status === 'pending' ? 'bg-warning' :
                            status === 'unverified' ? 'bg-danger' :
                                status === 'convert' ? 'bg-primary' :
                                    'bg-primary';
                const statusText =
                    status === 'verified' ? 'Verified' :
                        status === 'pending' ? 'Pending' :
                            status === 'unverified' ? 'Unverified' :
                                'converted';
                return <span className={`badge ${badgeClass}`}>{statusText}</span>;
            }
        }
    ];

    const today = new Date().toISOString().split('T')[0];
    const [allCallLogs, setAllCallLogs] = useState([]);
    const type = "profiling";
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
                setError(error?.message || 'Something went wrong');
            } finally {
                setLoading(false);
            }
        };

        const fetchAssignees = async () => {
            try {
                const response = await UsersService.list();
                const assignees = response.data.data;

                const formattedAssigneeList = assignees.map((assignee) => ({
                    value: assignee.id,
                    label: assignee.name + '-' + assignee.email,
                }));

                setAssigneeList(formattedAssigneeList);
            } catch (err) {
                toast.error(err?.message || 'Failed to load assignees');
            }
        };

        const fetchCallLogs = async () => {
            try {
                setLoading(true);
                const response = await CallLogService.getLogByType(type, id);
                if (response.status === 200 && response.data.success) {
                    setAllCallLogs(response.data.data || []);
                } else {
                    console.error('Error fetching data:', response);
                }
            } catch (error) {
                console.error('Error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCallLogs();
        fetchProfile();
        fetchAssignees();

    }, [id]);

    const onSubmit = async (data) => {

        try {
            const requestBody = {
                data: {
                    type: type || 'profiling',
                    type_id: parseInt(id) || 0,
                    status: data.status || 'N/A',
                    feedback_type: data.feedback_type || "negative",
                    response: data.response || "not_interested",
                    remarks: data.remarks || "NA",
                    rescheduled_at: data.date || null,
                }
            };

            const response = await CallLogService.createLog(requestBody);

            if (response.status === 201) {
                setAllCallLogs(prevLogs => [...prevLogs, response.data.data]);
                handleCloseCallLogModal();
                toast.success('Call log saved successfully!');
            } else {
                toast.error(response?.data?.message || 'Failed to save call log');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Something went wrong while saving the data');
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
                console.error('Error assigning profile:', response?.data?.message);
                toast.error(response?.data?.message || 'Failed to assign profile');
            }
        } catch (error) {
            console.error('Error assigning profile:', error);
            toast.error(error?.response?.data?.message || error?.message || 'Something went wrong');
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
                const updatedStatus  = response?.data?.data?.status;
                setProfile((prevProfile) => ({ ...prevProfile, status: updatedStatus }));
                toast.success(response?.data?.message || "Status updated successfully!");
                handleCloseStatusModal();
            }
            else {
                console.error('Error updating status:', response?.data?.message);
                toast.error(response?.data?.message || "An error occurred.");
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
                        {/* <div className="form-group mt-3">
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
                        </div> */}
                    </form>
                </div>
            );
        } else {
            setStatusData(null);
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));


    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader userData={handleUserData}/>
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader
                            title='Customer Profiling'
                            user={user}
                            module='profiling'
                            button_label="Log a Call"
                            button_label1="Assign"
                            button_label2={hasAccess ? "Recent Activity" : null}
                            className2={hasAccess ? "btn btn-sm btn-secondary ms-2" : null}
                            buttonAttributes={{ onClick: handleShowCallLogModal }}
                            buttonAttributes1={{ onClick: handleShowAssignModal }}
                            buttonAttributes2={{onClick: handleShowRecentActivity}}
                            className="btn btn-sm btn-primary me-2"
                            className1="btn btn-sm btn-info"
                        />
                        <div className="container card p-3">
                            <div>
                                <NavLink className='float-end pb-4' to={`/${type}/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div>
                            <div className="row">
                                <ViewCard data={profile} 
                                handleShowStatusModal={handleShowStatusModal} 
                                fields={fields} />
                                
                                <RecentActivity 
                                type={type}
                                show={showRecentActivity}
                                onHide={handleClosRecentActivity}
                                /> 
                            </div>
                            <LogsTable allCallLogs={allCallLogs} />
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
                    status={profilingStatusOptions}
                    onSubmit={onSubmitStatus}
                    errors={errors}
                />
                <ToastContainer containerId={'main'} />
            </div>
        </>
    );
}

export default ViewProfiling;
