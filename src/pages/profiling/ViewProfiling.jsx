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
import ViewCard from '../../components/viewcard/ViewCard';
import { profilingStatusOptions } from '../../utils/OptionUtils';
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import { useNavigate, useLocation } from "react-router-dom";
import FvAssign from '../../modals/FvAssign';


function ViewProfiling() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedStatus, setSelectedStatus] = useState('');
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const { handleSubmit: handleAssigneeSubmit, control: assigneeControl } = useForm();
    const { handleSubmit: handleFvAssigneeSubmit, control: fvAssigneeControl } = useForm();
    const { control: statusControl, handleSubmit: handleStatusSubmit } = useForm();
    const [assigneeList, setAssigneeList] = useState([]);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [showFvAssignModal, setShowFvAssignModal] = useState(false);
    const handleCloseAssignModal = () => setShowAssignModal(false);
    const handleShowAssignModal = () => setShowAssignModal(true);
    const handleCloseFvAssignModal = () => setShowFvAssignModal(false);
    const handleShowFvAssignModal = () => setShowFvAssignModal(true);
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
    const navigate = useNavigate();
    const location = useLocation();
    const handleUserData = (user) => {
        setUser(user);
    }
    const handleBack = () => {
        const filters = location.state?.filters || {};
        const page = location.state?.page || 1;
        const search = location.state?.search || '';
        const from = location.state?.from || '/profiling'; // default if no state
        navigate(from, {
            state: {
                filters,
                page,
                search,
            },
        });
    };
    const fields = [
        { label: 'Name', key: 'name' },
        { label: 'Email', key: 'email', mask: maskEmail },
        { label: 'Phone No', key: 'phone', mask: maskPhone },
        { label: 'Mobile No', key: 'mobile_no', mask: maskPhone },
        { label: 'Address', key: 'address' },
        { label: 'City', key: 'city' },
        { label: 'State', key: 'state' },
        { label: 'Zipcode', key: 'zipcode' },
        { label: 'Country', key: 'country' },
        { label: 'Company', key: 'company' },
        { label: 'Company Type', key: 'company_type' },
        { label: 'Designation', key: 'designation' },
        { label: 'Source', key: 'source' },
        { label: 'Industry Type', key: 'industry_type' },
        { label: 'Employee Count', key: 'employee_count' },
        { label: 'Assigned To', key: 'assignedTo', render: (assignedTo) => assignedTo?.name || 'N/A' },
        { label: 'Assigned By', key: 'assignedBy', render: (assignedBy) => assignedBy?.name || 'N/A' },
        { label: 'Field Visit Assigned To', key: 'fvAssignedTo', render: (fvAssignedTo) => fvAssignedTo?.name || 'N/A' },
        { label: 'Field Visit Assigned By', key: 'fvAssignedBy', render: (fvAssignedBy) => fvAssignedBy?.name || 'N/A' },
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
                setLoading(true);
                const response = await ProfilingService.getProfiling(id);
                if (response.status) {
                    setProfile(response.data.data);
                } else {
                    toast.error(response.data.message);
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error fetching profile data');
                console.error('Error fetching profile data', error);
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
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Failed to load assignees');
                console.error('Error in load assignees', error);
            }
        };

        const fetchCallLogs = async () => {
            try {
                setLoading(true);
                const response = await CallLogService.getLogByType(type, id);
                if (response.status === 200 && response.data.success) {
                    setAllCallLogs(response.data.data || []);
                } else {
                    toast.error(response?.data?.message || "An error occurred fetching call logs");
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error fetching call logs');
                console.error('Error fetching call logs', error);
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
                    rescheduled_at: data.rescheduled_at || null,
                }
            };

            const response = await CallLogService.createLog(requestBody);

            if (response.status === 201) {
                setAllCallLogs(prevLogs => [...prevLogs, response.data.data]);
                handleCloseCallLogModal();
                toast.success(response?.data?.message || 'Call log saved successfully!');
            } else {
                toast.error(response?.data?.message || 'Failed to save call log');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Something went wrong while saving the data');
            console.error('Error saving call log data', error);
        }
    };
        
    /**
     * Description placeholder
     *
     * @async
     * @param {*} data 
     * @returns {*} 
     */
    const onSubmitFvAssignee = async (data) => {
        const fvAssigneeId = data.fvAssignee.map((fvAssignee) => fvAssignee.value);
        const requestBody = {
            data: {
                fv_assigned_to: fvAssigneeId
            }
        };

        try {
            const response = await ProfilingService.profilingFvAssignToUser(id, requestBody);

            if (response.status === 200) {
                const assignResponse = await ProfilingService.getProfiling(id);
                if (assignResponse.status) {
                    setProfile(assignResponse.data.data);
                } else {
                    toast.error(response?.data?.message || 'Failed to field visit assign profiling');
                }
                toast.success(response?.data?.message || 'Profiling field visit assigned successfully!');
                handleCloseFvAssignModal();
            } else {
                toast.error(response?.data?.message || 'Failed to field visit assign profiling');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error field visit assigning profiling');
            console.error('Error field visit assigning profiling:', error);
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
                    toast.error(response?.data?.message || 'Failed to assign profile');
                }
                toast.success(response?.data?.message || 'Profile assigned successfully!');
                handleCloseAssignModal();
            } else {
                toast.error(response?.data?.message || 'Failed to assign profile');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error assigning profile');
            console.error('Error assigning profile:', error);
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
                const updatedStatus = response?.data?.data?.status;
                setProfile((prevProfile) => ({ ...prevProfile, status: updatedStatus }));
                toast.success(response?.data?.message || "Status updated successfully!");
                handleCloseStatusModal();
            }
            else {
                toast.error(response?.data?.message || "Error in updating status");
            }

        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error updating status');
            console.error('Error updating status', error);

        }
    };

    const handleCallLog = (e) => {
        const value = e.target.value;
        setSelectedStatus(value);
    };

    const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader
                            title='Customer Profiling'
                            user={user}
                            module='profiling'
                            button_label="Log a Call"
                            button_label1="Assign"
                            button_label2={hasAccess ? "Recent Activity" : null}
                            button_label4="Back"
                            button_label5="Assign Field Visit"
                            buttonAttributes={{ onClick: handleShowCallLogModal }}
                            buttonAttributes1={{ onClick: handleShowAssignModal }}
                            buttonAttributes2={{ onClick: handleShowRecentActivity }}
                            buttonAttributes4={{ onClick: handleBack }}
                            buttonAttributes5={{ onClick: handleShowFvAssignModal }}
                            className="btn btn-sm btn-primary me-2"
                            className1="btn btn-sm btn-info"
                            className2={hasAccess ? "btn btn-sm btn-secondary ms-2" : null}
                            className3="btn btn-sm btn-primary ms-2"
                            className4="btn btn-sm btn-primary ms-2"
                            className5="btn btn-sm btn-warning ms-2"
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
                    reset={reset}
                    today={today}
                />

                {/* Assign Task Modal */}
                <Assign
                    show={showAssignModal}
                    handleClose={handleCloseAssignModal}
                    handleSubmit={handleAssigneeSubmit}
                    control={assigneeControl}
                    assigneeList={assigneeList}
                    onSubmit={onSubmitAssignee}
                    errors={errors}
                />
                <FvAssign
                    show={showFvAssignModal}
                    handleClose={handleCloseFvAssignModal}
                    handleSubmit={handleFvAssigneeSubmit}
                    control={fvAssigneeControl}
                    fvAssigneeList={assigneeList}
                    onSubmit={onSubmitFvAssignee}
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
