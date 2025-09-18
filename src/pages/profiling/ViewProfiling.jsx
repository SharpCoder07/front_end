import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';
import { toast } from 'react-toastify';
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
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { FaRegMessage } from "react-icons/fa6";
import { LuUserPlus } from "react-icons/lu";
import { MdOutlineDateRange, MdOutlineEdit } from "react-icons/md";
import { FiActivity } from "react-icons/fi";
import { FaArrowLeft } from 'react-icons/fa';
import { handleApiError } from '../../handlers/ValidationErrorHandler';

function ViewProfiling() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedStatus, setSelectedStatus] = useState('');
    const { register, handleSubmit, formState: { errors }, reset, setError } = useForm();
    const { handleSubmit: handleAssigneeSubmit, control: assigneeControl, setError: setAssigneeError, formState: { errors: assigneeErrors } } = useForm();
    const { handleSubmit: handleFvAssigneeSubmit, control: fvAssigneeControl, setError: setFvAssigneeError, formState: { errors: fvAssigneeErrors } } = useForm();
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
    const { showFullSidebar } = useSidebar();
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
    const profilingFields = [
        { label: 'Company', key: 'company' },
        { label: 'Company Type', key: 'company_type' },
        { label: 'Source', key: 'source' },
        { label: 'Industry Type', key: 'industry_type' },
        { label: 'Employee Count', key: 'employee_count' },
        { label: 'Linkedin Url', key: 'linkedin_url' },
        { label: 'Address', key: 'address' },
        { label: 'City', key: 'city' },
        { label: 'State', key: 'state' },
        { label: 'Zipcode', key: 'zipcode' },
        { label: 'Country', key: 'country' },
        {
            label: 'Tags', key: 'entityTags',
            render: (entityTags) => {
                const tagNames = entityTags
                    ?.map((item) => item.tags?.name)
                    .filter(Boolean);

                return tagNames && tagNames.length > 0
                    ? tagNames.join(', ')
                    : 'N/A';
            }
        }
    ];

    const contactFields = [
        { label: 'Name', key: 'name' },
        { label: 'Email', key: 'email', mask: maskEmail },
        { label: 'Phone No', key: 'phone', mask: maskPhone },
        { label: 'Mobile No', key: 'mobile_no', mask: maskPhone },
        { label: 'Designation', key: 'designation' },
        { label: 'Department', key: 'department' },
    ];

    const statusFields = [
        {
            label: 'Status',
            key: 'status',
            render: (status) => {
                const statusOption = profilingStatusOptions.find(option => option.value === status);
                const badgeClass = statusOption ? statusOption.badgeClass : 'badge bg-secondary';
                const statusText = statusOption ? statusOption.label : 'Unknown';
                return <span className={`badge ${badgeClass}`}>{statusText}</span>;
            }
        },
        { label: 'Assigned To', key: 'assignedTo', render: (assignedTo) => assignedTo?.name || 'N/A' },
        { label: 'Assigned By', key: 'assignedBy', render: (assignedBy) => assignedBy?.name || 'N/A' },
        { label: 'Field Visit Assigned To', key: 'fvAssignedTo', render: (fvAssignedTo) => fvAssignedTo?.name || 'N/A' },
        { label: 'Field Visit Assigned By', key: 'fvAssignedBy', render: (fvAssignedBy) => fvAssignedBy?.name || 'N/A' },
        { label: 'Created By', key: 'createdBy', render: (createdBy) => createdBy?.name || 'N/A' },
        { label: 'Created At', key: 'createdAt', render: (createdAt) => new Date(createdAt).toLocaleString() },
    ];

    const productFields = [
        { label: 'Products', key: 'product', render: (product) => product?.name || 'N/A' },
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
                    status: data.status || null,
                    feedback_type: data.feedback_type || null,
                    response: data.response || null,
                    remarks: data.remarks || null,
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
            handleApiError(error, setError);
            console.error('Error saving call log data', error);
        }
    };


    const onSubmitFvAssignee = async (data) => {
        const fvAssigneeId = data?.fvAssignee?.value;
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
            handleApiError(error, setFvAssigneeError, 'Failed to assign field visit', {
                fv_assigned_to: 'fvAssignee',
            });
            console.error('Error field visit assigning profiling:', error);
        }
    };

    const onSubmitAssignee = async (data) => {
        const assigneeId = [data?.assignee?.value] || data?.assignee?.map((assignee) => assignee.value);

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
            handleApiError(error, setAssigneeError, 'Failed to assign profile', {
                assigned_to: 'assignee',
            });
            console.error('Error assigning profile:', error);
        }
    };

    const onSubmitStatus = async (data) => {
        try {
            const response = await ProfilingService.changeProfilingStatus(id, { data });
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
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid custom-body-color">
                    <div>
                        <div className="d-flex align-items-center ">
                            <button
                                className="btn btn-sm btn-light me-2"
                                onClick={handleBack}
                                title="Back"
                            >
                                <FaArrowLeft />
                            </button>
                            <div className='float-end w-100'>
                                <PageHeader
                                    title={
                                        <div className="mb-1">
                                            {profile?.company || 'N/A'}
                                        </div>
                                    }
                                    user={user}
                                    module='profiling'
                                    buttons={[
                                        {
                                            label: (<span className="d-flex align-items-center gap-2">
                                                <FaRegMessage size={15} />
                                                Log a Call
                                            </span>),
                                            className: "btn btn-sm me-2 border border-dark",
                                            attributes: { onClick: handleShowCallLogModal }
                                        },
                                        {
                                            label: (<span className="d-flex align-items-center gap-2">
                                                <LuUserPlus size={15} />
                                                Assign
                                            </span>),
                                            className: "btn btn-sm border border-dark",
                                            attributes: { onClick: handleShowAssignModal }
                                        },
                                        hasAccess ? {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <FiActivity size={15} />
                                                    Recent Activity
                                                </span>
                                            ),
                                            className: hasAccess ? "btn btn-sm border border-dark ms-2" : null,
                                            attributes: { onClick: handleShowRecentActivity }
                                        } : null,

                                        {
                                            label: (<span className="d-flex align-items-center gap-2">
                                                <MdOutlineEdit size={15} />
                                                Edit
                                            </span>),
                                            className: "btn btn-sm border border-dark ms-2",
                                            to: `/${type}/${id}/edit`
                                        },

                                        {
                                            label: <span className="d-flex align-items-center gap-2">
                                                <MdOutlineDateRange size={15} />
                                                Assign Field Visit
                                            </span>,
                                            className: "btn btn-sm border border-dark ms-2",
                                            attributes: { onClick: handleShowFvAssignModal }
                                        }


                                    ].filter(Boolean)}
                                />
                            </div>
                        </div>

                        <ViewCard data={profile}
                            handleShowStatusModal={handleShowStatusModal}
                            fieldBox1={contactFields}
                            fieldBox1Heading="Contact Information"
                            fieldBox2={statusFields}
                            fieldBox2Heading="Status Information"
                            fieldBox3={profilingFields}
                            fieldBox3Heading="Profiling Information"
                            fieldBox4={productFields}
                            fieldBox4Heading="Product Information"
                        />

                        <RecentActivity
                            type={type}
                            show={showRecentActivity}
                            onHide={handleClosRecentActivity}
                        />
                        <LogsTable allCallLogs={allCallLogs} />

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
                    errors={assigneeErrors}
                    isMulti={false}
                />
                <FvAssign
                    show={showFvAssignModal}
                    handleClose={handleCloseFvAssignModal}
                    handleSubmit={handleFvAssigneeSubmit}
                    control={fvAssigneeControl}
                    fvAssigneeList={assigneeList}
                    onSubmit={onSubmitFvAssignee}
                    errors={fvAssigneeErrors}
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
            </div>
        </>
    );
}

export default ViewProfiling;
