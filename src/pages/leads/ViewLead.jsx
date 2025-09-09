import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import LeadsService from '../../services/LeadsService';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import LogsTable from '../../components/LogsTable';
import CallLogService from '../../services/CallLogService';
import UsersService from '../../services/UsersService';
import CallLog from '../../modals/CallLog';
import Assign from '../../modals/Assign';
import ChangeStatusModal from '../../modals/ChangeStatus';
import RecentActivity from '../../components/RecentActivity';
import ViewCard from '../../components/viewcard/ViewCard';
import { leadStatusOptions } from '../../utils/OptionUtils';
import ConfirmModal from '../../modals/ConfirmModal';
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import FvAssign from '../../modals/FvAssign';
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { FaRegMessage } from "react-icons/fa6";
import { LuUserPlus } from "react-icons/lu";
import { MdOutlineDateRange, MdTurnRight, MdOutlineEdit } from "react-icons/md";
import { FiActivity } from "react-icons/fi";
import { FaArrowLeft } from 'react-icons/fa';

function ViewLead() {
    const { id } = useParams();
    const [lead, setLead] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedStatus, setSelectedStatus] = useState('');
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const { handleSubmit: handleAssigneeSubmit, control: assigneeControl } = useForm();
    const { handleSubmit: handleFvAssigneeSubmit, control: fvAssigneeControl } = useForm();
    const { control: statusControl, handleSubmit: handleStatusSubmit, register: statusRegister, formState: { errors: statusErrors } } = useForm();
    const [assigneeList, setAssigneeList] = useState([]);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [showFvAssignModal, setShowFvAssignModal] = useState(false);
    const handleCloseAssignModal = () => setShowAssignModal(false);
    const handleShowAssignModal = () => setShowAssignModal(true);
    const handleShowFvAssignModal = () => setShowFvAssignModal(true);
    const handleCloseFvAssignModal = () => setShowFvAssignModal(false);
    const [showCallLogModal, setShowCallLogModal] = useState(false);
    const handleCloseCallLogModal = () => setShowCallLogModal(false);
    const handleShowCallLogModal = () => { setShowCallLogModal(true); }
    const [showStatusModal, setShowStatusModal] = useState(false);
    const handleCloseStatusModal = () => setShowStatusModal(false);
    const handleShowStatusModal = () => setShowStatusModal(true);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    const handleShowRecentActivity = () => setShowRecentActivity(true);
    const handleClosRecentActivity = () => setShowRecentActivity(false);
    const [user, setUser] = useState({});
    const navigate = useNavigate();
    const { showFullSidebar } = useSidebar();
    const handleUserData = (user) => {
        setUser(user);
    }

    const leadFields = [
        { label: 'Company', key: 'company' },
        { label: 'Company Type', key: 'company_type' },
        { label: 'Address', key: 'address' },
        { label: 'City', key: 'city' },
        { label: 'State', key: 'state' },
        { label: 'Country', key: 'country' },
        { label: 'Zip Code', key: 'zipcode' },
        { label: 'Website', key: 'website' },
        { label: 'No. of users/Licence', key: 'value' },
        { label: 'Tags', key: 'tags' },
        { label: 'Source', key: 'source' },
        { label: 'Reason', key: 'reason' },
        { label: 'BOM (Bill of material) size', key: 'bom' },
        { label: 'No. of employees', key: 'employee_count' },
        { label: 'Linkedin Url', key: 'linkedin_url' },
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
        { label: 'Contact Person Name', key: 'name' },
        { label: 'Email', key: 'email', mask: maskEmail },
        { label: 'Phone', key: 'phone', mask: maskPhone },
        { label: 'Designation', key: 'designation' },
        { label: 'Department', key: 'department' },
    ];

    const statusFields = [
        {
            label: 'Status',
            key: 'status',
            render: (status) => {
                const statusOption = leadStatusOptions.find(option => option.value === status);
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

    ]

    const productFields = [
        {
            label: 'Products', key: 'products', render: (products) => {
                if (!products || products.length === 0) return 'N/A';
                return products.map((product, index) => (
                    <span key={index} className="badge bg-primary me-1">
                        {product.name} <span className="badge bg-danger me-1">QTY: {product.LeadProduct?.quantity}</span>
                    </span>
                ));
            }
        },
    ];


    const today = new Date().toISOString().split('T')[0];
    const [allCallLogs, setAllCallLogs] = useState([]);
    const type = "lead";

    useEffect(() => {
        const fetchLead = async () => {
            try {
                const response = await LeadsService.get(id);
                if (response?.status) {
                    setLead(response?.data?.data);
                } else {
                    toast.error(response?.data?.message || "An error occurred fetching lead data");
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error while fetching lead data');
                console.error('Error fetching lead data', error);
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
                console.error('Error while loading assignees', error);
            }
        };

        const fetchCallLogs = async () => {
            try {
                setLoading(true);
                const response = await CallLogService.getLogByType(type, id);
                if (response.status === 200 && response.data.success) {
                    setAllCallLogs(response.data.data || []);
                } else {
                    toast.error(response?.data?.message || "Error fetching call log data");
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error while fetching call log data');
                console.error('Error fetching call log data', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCallLogs();
        fetchLead();
        fetchAssignees();

    }, [id]);

    const onSubmit = async (data) => {
        console.log('Form data:', data);
        setLoading(true);
        try {
            const requestBody = {
                data: {
                    type: type,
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
            toast.error(error?.response?.data?.message || error?.message || 'Error while creating log data');
            console.error('Error creating log data', error);
        }
        finally {
            setLoading(false);
        }
    };

    const onSubmitAssignee = async (data) => {
        setLoading(true);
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
                    toast.error(response?.data?.message || 'Failed to assign lead');
                }
                toast.success(response.data.message || 'Lead assigned to user successfully');
                handleCloseAssignModal();
            } else {
                toast.error(response?.data?.message || 'Failed to assign lead');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Failed to assign lead');
            console.error('Error in assigning lead', error);
        }
        finally {
            setLoading(false);
        }
    };

    const onSubmitFvAssignee = async (data) => {
        setLoading(true);
        const fvAssigneeId = data.assignee.map((fvAssignee) => fvAssignee.value);
        const requestBody = {
            data: {
                fv_assigned_to: fvAssigneeId
            }
        };
        try {
            const response = await LeadsService.leadFvAssignToUser(id, requestBody);
            if (response.status === 200) {
                const assignResponse = await LeadsService.get(id);
                if (assignResponse.status) {
                    setLead(assignResponse.data.data);
                } else {
                    toast.error(response?.data?.message || 'Failed to field visit assign to lead');
                }
                toast.success(response.data.message || 'Lead field visit assigned to user successfully');
                handleCloseFvAssignModal();
            } else {
                toast.error(response?.data?.message || 'Failed to field visit assign to lead');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Failed to field visit assign lead');
            console.error('Error in field visit assigning lead', error);
        }
        finally {
            setLoading(false);
        }
    };
    const handleChangeLeadStatus = async (id, data) => {
        setLoading(true);
        try {
            const response = await LeadsService.changeLeadStatus(id, { data });
            if (response.status === 200) {
                const responseData = response?.data?.data;
                setLead((prevLead) => ({ ...prevLead, responseData }));
                toast.success(response?.data?.message || "Lead status updated successfully");
                if (responseData.customer_id) {
                    navigate(`/customers/${responseData.customer_id}/edit`);
                }
                return true;
            } else {
                toast.error(response?.data?.message || "An error occurred while updating lead status");
                return false;
            }
        } catch (error) {
            setLoading(false);
            handleApiError(error);
            console.error('Error in updating lead status', error);
            return false;
        }
        finally {
            setLoading(false);
        }
    };

    const handleConfirm = async (id) => {
        const statusValue = { status: 'quotation-shared' };

        const isSuccess = await handleChangeLeadStatus(id, statusValue);
        if (isSuccess) {
            setLead((prevLead) => ({ ...prevLead, status: statusValue.status }));
            handleClose();
        }
    };

    const onSubmitStatus = async (data) => {
        const isSuccess = await handleChangeLeadStatus(id, data);
        if (isSuccess) {
            setLead((prevLead) => ({ ...prevLead, status: data.status }));
            handleCloseStatusModal();
        }
    };

    const handleCallLog = (e) => {
        const value = e.target.value;
        setSelectedStatus(value);
    };
    const handleShowConfirmModal = () => {
        setShowConfirmModal(true);
    };
    const handleClose = () => {
        setShowConfirmModal(false);
    }

    const handleBack = () => {
        navigate(-1)
    };

    const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));

    if (loading) {
        return <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>;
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
                                            {lead?.company || 'N/A'}
                                        </div>
                                    }
                                    user={user}
                                    module='lead'
                                    buttons={[
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <FaRegMessage size={15} />
                                                    Log a Call
                                                </span>
                                            ),
                                            className: "btn btn-sm border border-dark me-2",
                                            attributes: { onClick: handleShowCallLogModal }
                                        },
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <LuUserPlus size={15} />
                                                    Assign
                                                </span>
                                            ),
                                            className: "btn btn-sm border border-dark",
                                            attributes: { onClick: handleShowAssignModal }
                                        },
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <MdTurnRight size={15} />
                                                    Make Customer
                                                </span>
                                            ),
                                            className: "btn btn-sm border border-dark ms-2",
                                            attributes: { onClick: handleShowConfirmModal }
                                        },
                                        hasAccess
                                            ? {
                                                label: (
                                                    <span className="d-flex align-items-center gap-2">
                                                        <FiActivity size={15} />
                                                        Recent Activity
                                                    </span>
                                                ),
                                                className: "btn btn-sm border border-dark ms-2",
                                                attributes: { onClick: handleShowRecentActivity }
                                            }
                                            : null,
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <MdOutlineEdit size={15} />
                                                    Edit
                                                </span>
                                            ),
                                            className: "btn btn-sm border border-dark ms-2",
                                            to: `/leads/${id}/edit`
                                        },
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <MdOutlineDateRange size={15} />
                                                    Assign Field Visit
                                                </span>
                                            ),
                                            className: "btn btn-sm border border-dark ms-2",
                                            attributes: { onClick: handleShowFvAssignModal }
                                        }
                                    ].filter(Boolean)}

                                />
                            </div>
                        </div>
                        {/* <div>

                                <NavLink className='float-end pb-4' to={`/leads/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div> */}
                        <ViewCard data={lead}
                            handleShowStatusModal={handleShowStatusModal}
                            fieldBox1={contactFields}
                            fieldBox1Heading="Contact Information"
                            fieldBox2={statusFields}
                            fieldBox2Heading="Status Information"
                            fieldBox3={leadFields}
                            fieldBox3Heading="lead Information"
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
                {showStatusModal && (
                    <ChangeStatusModal
                        show={showStatusModal}
                        handleClose={handleCloseStatusModal}
                        handleSubmit={handleStatusSubmit}
                        control={statusControl}
                        status={leadStatusOptions}
                        onSubmit={onSubmitStatus}
                        errors={statusErrors}
                        register={statusRegister}
                    />
                )}

                {/* Confirm Modal */}
                {showConfirmModal && (
                    <ConfirmModal
                        show={showConfirmModal}
                        onCancel={handleClose}
                        onConfirm={handleConfirm}
                        id={id}
                        heading="Convert Lead to Customer"
                        content="Are you sure you want to convert this lead to customer?"
                        type="lead"
                    />
                )}
            </div>
        </>
    );
}

export default ViewLead;
