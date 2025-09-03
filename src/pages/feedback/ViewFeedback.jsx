import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import RecentActivity from "../../components/RecentActivity";
import LogsTable from "../../components/LogsTable";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import FeedbackService from "../../services/FeedbackService";
import CallLogService from "../../services/CallLogService";
import CallLog from "../../modals/CallLog";
import { useForm } from 'react-hook-form';
import { toast } from "react-toastify";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import ViewCard from '../../components/viewcard/ViewCard';
import { FiEye } from 'react-icons/fi';
import { FiActivity } from "react-icons/fi";
import { FaArrowLeft } from 'react-icons/fa';
import { FaRegMessage } from "react-icons/fa6";

const ViewFeedback = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const { id } = useParams();
    const type = "feedback";
    const [feedback, setFeedback] = useState(null);
    const [allCallLogs, setAllCallLogs] = useState([]);
    const [showCallLogModal, setShowCallLogModal] = useState(false);
    const [statusData, setStatusData] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const today = new Date().toISOString().split('T')[0];
    const callLogForm = useForm();
    const [callLogData, setCallLogData] = useState({});
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    const handleShowRecentActivity = () => setShowRecentActivity(true);
    const handleClosRecentActivity = () => setShowRecentActivity(false);
    const { showFullSidebar } = useSidebar();
    const navigate = useNavigate();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
    const fetchFeedback = useCallback(async () => {
        try {
            const response = await FeedbackService.get(id);
            if (response.status === 200) {
                setFeedback(response?.data?.data);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching feedback');
            console.error('Error fetching feedback', error);
        }
    }, [id]);

    useEffect(() => {
        fetchFeedback();
    }, [fetchFeedback]);

    const fetchCallLogs = useCallback(async () => {
        try {
            const response = await CallLogService.getLogByType(type, id);
            if (response.status === 200) {
                setAllCallLogs(response?.data?.data || []);
            } else {
                toast.error(response?.data?.message || "An error occurred fetching call logs");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching call logs');
            console.error('Error fetching call logs', error);
        }
    }, [id]);

    useEffect(() => {
        fetchCallLogs();
    }, [fetchCallLogs]);

    const openCallLogModal = () => setShowCallLogModal(true);
    const handleClose = () => setShowCallLogModal(false);

    const onCallLogSubmit = async (data) => {
        try {
            const requestData = {
                type: "feedback",
                type_id: parseInt(id) || 0,
                status: data?.status || '',
                feedback_type: data?.feedback_type || "negative",
                response: data?.response || "not_interested",
                remarks: data?.remarks || "NA",
                rescheduled_at: data.date || null,
            }

            const response = await CallLogService.createLog({ data: requestData });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                setAllCallLogs(prevLogs => [...prevLogs, response.data.data]);
                setShowCallLogModal(false);
                reset();
            } else {
                toast.error(response?.data?.message || "An error occurred creating call log");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while creating call log');
            console.error('Error creating call log', error);
        }
    };
    const handleCallLog = (e) => {
        const value = e.target.value;
        setSelectedStatus(value);
        setCallLogData(prevState => ({ ...prevState, status: value }));
        if (value === 'connected' || value === 'disconnected') {
            setStatusData(
                <div>
                    <form onSubmit={handleSubmit(onCallLogSubmit)}>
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

    const contactFields = [
        {
            label: 'Customer',
            key: 'employee', render: (employee) => employee?.customer?.company || 'N/A'
        },
        {
            label: 'Name',
            key: 'employee',
            render: (employee) =>
                `${employee?.first_name || ""} ${employee?.last_name || ""}`.trim() || "N/A",
        },
        { label: 'Email', key: 'employee', render: (employee) => employee?.email || 'N/A' },
    ];

    const feedbackFields = [
        {
            label: 'Feedback',
            key: 'feedback',
        },
        {
            label: 'Ratings',
            key: 'rating',
        },
        {
            label: 'Feedback Link',
            key: 'feedbackLink',
            render: (feedbackLink) =>
                feedbackLink?.link ? (
                    <a
                        href={feedbackLink.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-dark d-inline-flex align-items-center gap-2"
                    >
                        <FiEye />
                        View
                    </a>
                ) : (
                    "N/A"
                ),
        },

    ]

    const productFields = [

        {
            label: 'Product',
            key: 'product', render: (product) => product?.name || 'N/A'
        },
    ]

    const handleBack = () => {
        navigate(-1)
    };

    const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));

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
                                            {feedback?.employee?.customer.company || 'N/A'}
                                        </div>
                                    }
                                    user={user}
                                    module="feedback"
                                    buttons={[
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <FaRegMessage size={15} />
                                                    Log a Call
                                                </span>
                                            ),
                                            className: "btn btn-sm border border-dark me-2",
                                            attributes: { onClick: openCallLogModal }
                                        },
                                        hasAccess
                                            ? {
                                                label: (
                                                    <span className="d-flex align-items-center gap-2">
                                                        <FiActivity size={15} />
                                                        Recent Activity
                                                    </span>
                                                ),
                                                className: hasAccess ? "btn btn-sm border border-dark ms-2" : null,
                                                attributes: { onClick: handleShowRecentActivity }
                                            }
                                            : null
                                    ].filter(Boolean)}
                                />
                            </div>
                        </div>
                        <ViewCard data={feedback}
                            fieldBox1={contactFields}
                            fieldBox1Heading="Contact Information"
                            fieldBox2={productFields}
                            fieldBox2Heading="Product Information"
                            fieldBox3={feedbackFields}
                            fieldBox3Heading="Feedback Information"
                        />
                        <RecentActivity
                            type={type}
                            show={showRecentActivity}
                            onHide={handleClosRecentActivity}
                        />
                        <LogsTable allCallLogs={allCallLogs} />
                    </div>
                </div>
            </div>
            {showCallLogModal && (
                <CallLog
                    show={showCallLogModal}
                    handleClose={handleClose}
                    handleSubmit={callLogForm.handleSubmit}
                    onSubmit={onCallLogSubmit}
                    register={callLogForm.register}
                    errors={callLogForm.formState.errors}
                    selectedStatus={selectedStatus}
                    handleCallLog={handleCallLog}
                    statusData={statusData}
                    reset={reset}
                    today={today}
                />
            )}
        </>
    );
};

export default ViewFeedback;
