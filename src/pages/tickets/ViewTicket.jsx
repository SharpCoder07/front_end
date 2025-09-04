import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import RecentActivity from "../../components/RecentActivity";
import LogsTable from "../../components/LogsTable";
import ProductTicketService from "../../services/ProductTicketService";
import SubscriptionTicketService from "../../services/SubscriptionTicketService";
import ReplyService from "../../services/ReplyService";
import UsersService from "../../services/UsersService";
import CallLogService from "../../services/CallLogService";
import Assign from "../../modals/Assign";
import EditTicketModal from "../customers/components/modals/EditTicketModal";
import CallLog from "../../modals/CallLog";
import {
    statusClasses,
    priorityClasses,
    priorityOptions,
    statusOptions,
} from "../../utils/OptionUtils";
import { DateFormat, DateTimeFormat } from "../../utils/DateFormat";
import AnonymousTicketService from "../../services/AnonymousTicketService";
import CustomAccordion from "./model/CustomAccordion";
import TechVisitModal from "./model/TechVisitModal";
import TechVisitService from "../../services/TechVisitService";
import VisitExpenseService from "../../services/VisitExpenseService";
import TechVisitCard from "./TechVisitCard";
import AddExpenseModal from "./model/AddExpenseModal";
import { handleApiError } from "../../handlers/ValidationErrorHandler";
import SidebarContainer from "../../components/Sidebars/SidebarContainer";
import { useSidebar } from "../../contexts/SidebarContext";
import { FaRegMessage } from "react-icons/fa6";
import { FiActivity } from "react-icons/fi";
import { FaArrowLeft } from 'react-icons/fa';

const ViewTicket = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();
    const {
        register: techVisitRegister,
        handleSubmit: techVisitHandleSubmit,
        formState: { errors: techVisitErrors },
        reset: techVisitReset,
        setValue: techVisitSetValue,
    } = useForm();
    const {
        register: addExpenseRegister,
        handleSubmit: addExpenseHandleSubmit,
        formState: { errors: addExpenseErrors },
        reset: addExpenseReset,
        setValue: addExpenseSetValue,
        control: addExpenseControl,
    } = useForm();
    const referenceForm = useForm();
    const { id, service } = useParams();
    const [ticket, setTicket] = useState([]);
    const type =
        service === "basic"
            ? "product_ticket"
            : service === "premium"
                ? "subscription_ticket"
                : service === "anonymous"
                    ? "anonymous_ticket"
                    : "";
    const [comments, setComments] = useState([]);
    const [showStatusPriorityModal, setShowStatusPriorityModal] = useState(false);
    const [ticketId, setTicketId] = useState(null);
    const [columnType, setColumnType] = useState(null);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const statusPriorityForm = useForm();
    const assignForm = useForm();
    const callLogForm = useForm();
    const [usersList, setUsersList] = useState([]);
    const [showCallLogModal, setShowCallLogModal] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState("");
    const today = new Date().toISOString().split("T")[0];
    const [allCallLogs, setAllCallLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    const handleShowRecentActivity = () => setShowRecentActivity(true);
    const handleClosRecentActivity = () => setShowRecentActivity(false);
    const [user, setUser] = useState({});
    const [showTechVisitModal, setShowTechVisitModal] = useState(false);
    const [techVisitData, setTechVisitData] = useState({});
    const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
    const [addExpenseData, setAddExpenseData] = useState({});
    const [hoveredVisitIndex, setHoveredVisitIndex] = useState(null);
    const [visitId, setVisitId] = useState(null);
    const { showFullSidebar } = useSidebar();
    const handleUserData = (user) => {
        setUser(user);
    };
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                let selectedService = null;
                if (service === "basic") {
                    selectedService = ProductTicketService;
                } else if (service === "premium") {
                    selectedService = SubscriptionTicketService;
                } else {
                    selectedService = AnonymousTicketService;
                }
                const response = await selectedService.get(id);

                if (response.status === 200) {
                    const responseData = response?.data?.data;
                    setTicket(responseData);
                    if (responseData?.techVisits?.length > 0) {
                        setTechVisitData(
                            responseData?.techVisits[responseData?.techVisits?.length - 1]
                        );
                    }
                    referenceForm.setValue(
                        "reference_ticket",
                        response?.data?.data?.reference_ticket || ""
                    );
                } else {
                    console.error("Unexpected response:", response);
                }
            } catch (error) {
                toast.error(
                    error?.response?.data?.message ||
                    error?.message ||
                    "Error fetching ticket:"
                );
                console.error("Error fetching ticket:", error.message);
            }
        };

        if (id && service) {
            fetchTicket();
        }
    }, [id, service, referenceForm]);

    useEffect(() => {
        const getByTicketId = async () => {
            try {
                console.log("service", service);
                const ticketType =
                    service === "basic"
                        ? "product"
                        : service === "premium"
                            ? "premium"
                            : service === "anonymous"
                                ? "anonymous"
                                : "";
                const response = await ReplyService.getByTicketId(id, ticketType);
                if (response.status === 200) {
                    setComments(response?.data?.data);
                } else {
                    console.error("Unexpected response:", response);
                }
            } catch (error) {
                toast.error(
                    error?.response?.data?.message ||
                    error?.message ||
                    "Error while fetching replies:"
                );
                console.error("Error fetching replies:", error.message);
            }
        };

        if (id && service) {
            getByTicketId();
        }
    }, [id, service]);

    const onSubmit = async (data) => {
        try {
            data.ticket_id = id;
            data.ticket_type =
                service === "basic"
                    ? "product"
                    : service === "subscription"
                        ? "subscription"
                        : service === "anonymous"
                            ? "anonymous"
                            : "";
            data.replier_type = user?.guard || "user";
            data.replier_id = user.id;
            const response = await ReplyService.create({ data });

            if (response.status === 201) {
                toast.success(response?.data?.message);
                setComments([...comments, response?.data?.data]);
                reset();
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Error while creating reply."
            );
            console.error("Error in creating reply.", error);
        }
    };
    const handleColumnChange = (record, type) => {
        setTicketId(record.id);
        setColumnType(type);
        setShowStatusPriorityModal(true);
        reset({ [type]: record[type] });
    };

    const handleAssign = async (id) => {
        setTicketId(id);
        try {
            const response = await UsersService.list();
            if (response.status === 200) {
                const data = response?.data?.data || [];
                const formattedUsers = data.map((user) => ({
                    value: user.id,
                    label: user.name + "-" + user.email,
                }));
                setUsersList(formattedUsers);
                setShowAssignModal(true);
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "An error occurred while fetching users"
            );
            console.error("Error fetching users", error);
        }
    };

    const onStatusPrioritySubmit = async (data) => {
        try {
            const selectedService =
                service === "basic"
                    ? ProductTicketService
                    : service === "subscription"
                        ? SubscriptionTicketService
                        : AnonymousTicketService;
            const response = await selectedService.changeStatusOrPriority(
                ticketId,
                { data },
                columnType
            );
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setTicket((prevTicket) => ({
                    ...prevTicket,
                    [columnType]: data[columnType],
                    duration: response?.data?.data?.duration,
                    closedAt: response?.data?.data?.closedAt,
                }));
                setShowStatusPriorityModal(false);
                reset();
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Error while changing status or priority"
            );
            console.error("Error in changing status or priority", error);
        }
    };

    const onAssignSubmit = async (data) => {
        try {
            const assignedTo = data.assignee[0]?.value;
            data.assigned_to = assignedTo;
            delete data?.assignee;
            const selectedService =
                service === "basic"
                    ? ProductTicketService
                    : service === "subscription"
                        ? SubscriptionTicketService
                        : AnonymousTicketService;
            const response = await selectedService.assign(ticketId, { data });
            if (response.status === 200) {
                const resData = response?.data?.data;
                toast.success(response?.data?.message);
                setTicket((prevTicket) => ({
                    ...prevTicket,
                    assigned_to: resData.assigned_to,
                    assignedTo: { name: resData.assignedTo?.name },
                }));
                setShowAssignModal(false);
                reset();
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Error while assigning ticket"
            );
            console.error("Error in assigning ticket", error);
        }
    };

    const handleClose = () => {
        setShowStatusPriorityModal(false);
        setShowAssignModal(false);
        setShowCallLogModal(false);
    };

    const fetchCallLogs = useCallback(async () => {
        try {
            setLoading(true);
            const response = await CallLogService.getLogByType(type, id);
            if (response.status === 200) {
                setAllCallLogs(response?.data?.data || []);
            } else {
                toast.error(
                    response?.data?.message || "An error occurred fetching call logs"
                );
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Error while fetching call logs"
            );
            console.error("Error in fetching call logs", error);
        } finally {
            setLoading(false);
        }
    }, [type, id]);

    useEffect(() => {
        fetchCallLogs();
    }, [fetchCallLogs]);

    const handleButtonClick = () => {
        console.log("Import button clicked");
        setShowCallLogModal(true);
    };
    const handleCallLog = (e) => {
        const value = e.target.value;
        setSelectedStatus(value);
    };

    const onCallLogSubmit = async (data) => {
        try {
            const requestData = {
                type:
                    service === "basic"
                        ? "product_ticket"
                        : service === "subscription"
                            ? "subscription_ticket"
                            : service === "anonymous"
                                ? "anonymous_ticket"
                                : "",
                type_id: parseInt(id) || 0,
                status: data?.status || null,
                feedback_type: data?.feedback_type || null,
                response: data?.response || null,
                remarks: data?.remarks || null,
                rescheduled_at: data.rescheduled_at || null,
            };

            const response = await CallLogService.createLog({ data: requestData });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                setAllCallLogs((prevLogs) => [...prevLogs, response.data.data]);
                setShowCallLogModal(false);
                reset();
            } else {
                toast.error(
                    response?.data?.message || "An error occurred creating call log"
                );
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Error while creating call log"
            );
            console.error("Error in creating call log", error);
        }
    };

    if (loading) return <p>Loading...</p>;

    const onReferenceTicketSubmit = async (data) => {
        try {
            const reference_ticket = data?.reference_ticket || null;
            const response = await ProductTicketService.update(
                id,
                { data },
                reference_ticket
            );
            if (response.status === 200) {
                toast.success(response?.data?.message);
                reset();
            } else {
                toast.error(
                    response?.data?.message || "An error occurred updating ticket"
                );
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Error while updating ticket"
            );
            console.error("Error in updating ticket", error);
        }
    };

    const onContactSubmit = async (data) => {
        try {
            let selectedService = null;
            if (service === "basic") {
                selectedService = ProductTicketService;
            } else if (service === "premium") {
                selectedService = SubscriptionTicketService;
            } else {
                selectedService = AnonymousTicketService;
            }
            const response = await selectedService.updateContact(id, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setTicket(response?.data?.data);
                reset();
            } else {
                toast.error(
                    response?.data?.message || "An error occurred updating contact"
                );
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Error while updating contact"
            );
            console.error("Error in updating contact", error);
        }
    };

    const onTechVisitSubmit = async (data) => {
        try {
            data.type_id = id;
            data.type = type;
            data.ticket_id = ticket?.ticket_no || 0;
            const response = visitId
                ? await TechVisitService.update(visitId, { data })
                : await TechVisitService.create({ data });
            if (response.status === 200 || response.status === 201) {
                toast.success(response?.data?.message);
                setUpdatedTechVisits(response?.data?.data);
                techVisitReset();
                setVisitId(null);
                setShowTechVisitModal(false);
            } else {
                toast.error(
                    response?.data?.message || "An error occurred updating tech visit"
                );
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Error while updating tech visit"
            );
            console.error("Error in updating tech visit", error);
        }
    };

    const handleTechVisitModal = async (id = null) => {
        if (id) {
            setVisitId(id);
            const response = await TechVisitService.get(id);
            if (response.status === 200) {
                setTechVisitData(response?.data?.data);
            }
        } else {
            setVisitId(null);
            setTechVisitData({});
            techVisitReset();
        }
        setShowTechVisitModal(true);
    };

    const handleApproval = async (id, is_approved) => {
        try {
            const data = { is_approved };
            const response = await TechVisitService.approveOrReject(id, { data });
            if (response.status === 200) {
                setUpdatedTechVisits(response?.data?.data);
                techVisitReset();
                toast.success(
                    response?.data?.message ||
                    `Visit ${is_approved ? "approved" : "rejected"} successfully`
                );
            }
        } catch (error) {
            handleApiError(error);
            console.error(error?.response?.data?.message);
        }
    };

    const setUpdatedTechVisits = (updatedVisit) => {
        setTicket((prev) => {
            const existingVisits = prev.techVisits || [];

            const updatedVisits = existingVisits.some((v) => v.id === updatedVisit.id)
                ? existingVisits.map((v) =>
                    v.id === updatedVisit.id ? updatedVisit : v
                )
                : [...existingVisits, updatedVisit];

            const sortedVisits = updatedVisits.sort(
                (a, b) => new Date(b.visited_at) - new Date(a.visited_at)
            );

            return {
                ...prev,
                techVisits: sortedVisits,
            };
        });
    };

    const handleAddExpenseModal = () => {
        setAddExpenseData(null); // reset when adding
        setShowAddExpenseModal(true);
    };

    const handleEditExpense = (expense) => {
        setAddExpenseData(expense);
        setShowAddExpenseModal(true);
    };

    const onAddExpenseSubmit = async (data) => {
        const requestBody = {
            data: {
                ...data,
                type_id: id,
                type: "fieldVisit",
                bill_image: data?.bill_image ? data?.bill_image[0] : null,
            },
        };

        try {
            let response;

            if (data?.id) {
                // If there's an `id`, it's an edit request
                response = await VisitExpenseService.update(data.id, requestBody);
                if (response?.status === 200) {
                    const updatedExpense = response.data.data;
                    setTechVisitData((prev) => ({
                        ...prev,
                        visitExpenses: prev.visitExpenses.map((expense) =>
                            expense.id === updatedExpense.id ? updatedExpense : expense
                        ),
                    }));
                    toast.success(
                        response.data?.message || "Expense updated successfully"
                    );
                } else {
                    toast.error(
                        response?.data?.message ||
                        "An error occurred updating the field visit"
                    );
                }
            } else {
                // Otherwise, it's a create request
                response = await VisitExpenseService.create(requestBody);
                if (response?.status === 201) {
                    const newExpense = response.data.data;
                    setTechVisitData((prev) => ({
                        ...prev,
                        visitExpenses: [...(prev.visitExpenses || []), newExpense],
                    }));
                    toast.success(
                        response.data?.message || "Field visit created successfully"
                    );
                } else {
                    toast.error(
                        response?.data?.message ||
                        "An error occurred creating the field visit"
                    );
                }
            }

            // Reset and close modal after either create or edit
            addExpenseReset();
            setShowAddExpenseModal(false);
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error.message ||
                "Error while handling field visit"
            );
            console.error("Error in creating/updating field visit", error);
        }
    };

    const handleBack = () => {
        navigate(-1)
    };

    const hasAccess =
        user?.is_super_admin ||
        user?.roles?.some((role) => role.name.toLowerCase().trim() === "admin");

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? "" : "expanded"}`}>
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
                                    title="View Ticket"
                                    link_to="/tickets"
                                    user={user}
                                    module="tickets"
                                    buttons={[
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <FaRegMessage size={15} />
                                                    Log a Call
                                                </span>
                                            ),
                                            className: "btn btn-sm border border-dark me-2",
                                            attributes: { onClick: handleButtonClick },
                                        },
                                        hasAccess
                                            ? {
                                                label: (
                                                    <span className="d-flex align-items-center gap-2">
                                                        <FiActivity size={15} />
                                                        Recent Activity
                                                    </span>
                                                ),
                                                className: "btn btn-sm border border-dark me-2",
                                                attributes: { onClick: handleShowRecentActivity },
                                            }
                                            : null,
                                    ].filter(Boolean)}
                                />
                            </div>
                        </div>
                        <RecentActivity
                            type={type}
                            show={showRecentActivity}
                            onHide={handleClosRecentActivity}
                        />
                    </div>

                    <div className="tab-content">
                        <div
                            className="tab-pane fade show active"
                            id="contactsListPane"
                            role="tabpanel"
                            aria-labelledby="contactsListTab"
                        >
                            <div className="card">
                                <div className="card-header">
                                    <div className="row align-items-center">
                                        <div className="col d-flex justify-content-between align-items-center">
                                            <h3 className="mb-0">
                                                {ticket?.title || "No Title Available"} - (
                                                {ticket?.ticket_no || "No Ticket Number Available"})
                                            </h3>
                                            <div className="d-flex">
                                                <div className="me-4">
                                                    <strong>Status: </strong>
                                                    <span
                                                        className={`editable-field badge ${statusClasses[ticket.status] || ""
                                                            }`}
                                                        onClick={() =>
                                                            handleColumnChange(ticket, "status")
                                                        }
                                                    >
                                                        {ticket.status?.toUpperCase() || "N/A"}
                                                    </span>
                                                </div>
                                                <div>
                                                    <strong>Priority: </strong>
                                                    <span
                                                        className={`editable-field badge ${priorityClasses[ticket.priority] || ""
                                                            }`}
                                                        onClick={() =>
                                                            handleColumnChange(ticket, "priority")
                                                        }
                                                    >
                                                        {ticket.priority?.toUpperCase() || "N/A"}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="d-flex flex-column flex-md-row justify-content-between">
                                    <div className="col-12 col-md-8">
                                        <div className="card-body">
                                            <div className="row">
                                                <div className="col-12 col-md-12 col-lg-12">
                                                    <div className="card p-4">
                                                        <div className="row">
                                                            <div className="col-12">
                                                                <div className="form-group d-flex justify-content-between mb-3">
                                                                    {service === "basic" ? (
                                                                        <>
                                                                            <label className="form-label">
                                                                                Product Name:
                                                                            </label>
                                                                            <span>
                                                                                {ticket.customerProduct?.product
                                                                                    ?.name || "N/A"}
                                                                            </span>
                                                                        </>
                                                                    ) : service === "premium" ? (
                                                                        <>
                                                                            <label className="form-label">
                                                                                Plan Name:
                                                                            </label>
                                                                            <span>
                                                                                {ticket.subscription?.plan?.name ||
                                                                                    "N/A"}
                                                                            </span>
                                                                        </>
                                                                    ) : null}
                                                                </div>
                                                                <div className="form-group d-flex justify-content-between mb-3">
                                                                    <label className="form-label">
                                                                        Assigned To:
                                                                    </label>
                                                                    <span
                                                                        className="text-capitalize badge bg-info editable-field"
                                                                        onClick={() => handleAssign(ticket.id)}
                                                                    >
                                                                        {ticket.assignedTo?.name || "Assign Now"}
                                                                    </span>
                                                                </div>
                                                                <div className="form-group d-flex justify-content-between mb-3">
                                                                    <label className="form-label">
                                                                        Description:
                                                                    </label>
                                                                    <span>{ticket.description || "N/A"}</span>
                                                                </div>
                                                                <div className="form-group d-flex justify-content-between mb-3">
                                                                    <label className="form-label">
                                                                        Created By:
                                                                    </label>
                                                                    <span>
                                                                        {ticket.createdBy?.name || "N/A"}
                                                                    </span>
                                                                </div>
                                                                <div className="form-group d-flex justify-content-between mb-3">
                                                                    <label className="form-label">
                                                                        Customer:
                                                                    </label>
                                                                    {service === "basic" ||
                                                                        service === "anonymous" ? (
                                                                        <span>
                                                                            {ticket?.customer?.company || "N/A"}
                                                                        </span>
                                                                    ) : (
                                                                        <span>
                                                                            {ticket?.subscription?.customer
                                                                                ?.company || "N/A"}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <div className="form-group d-flex justify-content-between mb-3">
                                                                    <label className="form-label">
                                                                        Created At:
                                                                    </label>
                                                                    <span>
                                                                        {DateTimeFormat(ticket.createdAt) ||
                                                                            "N/A"}
                                                                    </span>
                                                                </div>
                                                                <div className="form-group d-flex justify-content-between mb-3">
                                                                    {ticket.duration && ticket.duration > 0 && (
                                                                        <>
                                                                            <label className="form-label">
                                                                                Duration:
                                                                            </label>
                                                                            <span>
                                                                                {ticket?.duration || "N/A"} Days
                                                                            </span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                                <div className="form-group d-flex justify-content-between mb-3">
                                                                    {ticket.closedAt && (
                                                                        <>
                                                                            <label className="form-label">
                                                                                Closed At:
                                                                            </label>
                                                                            <span>
                                                                                {DateTimeFormat(ticket?.closedAt) ||
                                                                                    "N/A"}
                                                                            </span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                                {service === "basic" && (
                                                                    <form
                                                                        onSubmit={referenceForm.handleSubmit(
                                                                            onReferenceTicketSubmit
                                                                        )}
                                                                        className="w-100"
                                                                    >
                                                                        <label className="form-label">
                                                                            Reference Ticket No (OEM):
                                                                        </label>

                                                                        <div className="relative-container mb-2">
                                                                            <input
                                                                                type="text"
                                                                                className="form-control"
                                                                                {...referenceForm.register(
                                                                                    "reference_ticket",
                                                                                    {
                                                                                        required:
                                                                                            "Reference ticket is required",
                                                                                    }
                                                                                )}
                                                                                placeholder="Reference Ticket No (OEM)"
                                                                            />

                                                                            {referenceForm.formState.errors
                                                                                .reference_ticket && (
                                                                                    <small className="text-danger error-text">
                                                                                        {
                                                                                            referenceForm.formState.errors
                                                                                                .reference_ticket.message
                                                                                        }
                                                                                    </small>
                                                                                )}
                                                                        </div>

                                                                        <button
                                                                            type="submit"
                                                                            className="btn btn-primary btn-sm"
                                                                        >
                                                                            Save
                                                                        </button>
                                                                    </form>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {service === "premium" && (
                                                        <div className="card p-4">
                                                            <div className="row">
                                                                <div className="col-12">
                                                                    <h3 className="text-primary">
                                                                        Subscription Details
                                                                    </h3>

                                                                    <div className="form-group d-flex justify-content-between mb-3">
                                                                        <label className="form-label">
                                                                            Start Date:
                                                                        </label>
                                                                        <span>
                                                                            {DateFormat(
                                                                                ticket.subscription?.start_date
                                                                            ) || "N/A"}
                                                                        </span>
                                                                    </div>
                                                                    <div className="form-group d-flex justify-content-between mb-3">
                                                                        <label className="form-label">
                                                                            End Date
                                                                        </label>
                                                                        <span>
                                                                            {DateFormat(
                                                                                ticket.subscription?.end_date
                                                                            ) || "N/A"}
                                                                        </span>
                                                                    </div>
                                                                    <div className="form-group d-flex justify-content-between mb-3">
                                                                        <label className="form-label">
                                                                            Status
                                                                        </label>
                                                                        <span
                                                                            className={`badge mb-auto ${ticket?.subscription?.status ===
                                                                                "active"
                                                                                ? "bg-success"
                                                                                : "bg-danger"
                                                                                }`}
                                                                        >
                                                                            {ticket?.subscription?.status}
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="card mt-4">
                                                        <div className="card-body p-3">
                                                            <div>
                                                                {comments?.length ? (
                                                                    comments.map(
                                                                        (
                                                                            { replier, reply, createdAt },
                                                                            index
                                                                        ) => {
                                                                            const { name } = replier || {};
                                                                            const guard = user?.gaurd || "user";
                                                                            const companyName =
                                                                                user?.company_name || "N/A";

                                                                            return (
                                                                                <div
                                                                                    key={index}
                                                                                    className="mb-3 p-2 border-bottom"
                                                                                    style={{
                                                                                        boxShadow:
                                                                                            "0 2px 4px rgba(203, 204, 223, 0.1)",
                                                                                        borderRadius: "8px",
                                                                                    }}
                                                                                >
                                                                                    <div className="d-flex justify-content-between align-items-center">
                                                                                        <div>
                                                                                            <strong className="me-1 text-primary">
                                                                                                {name}
                                                                                            </strong>
                                                                                            <small className="text-muted">
                                                                                                {" "}
                                                                                                ({`${guard} - ${companyName}`}
                                                                                                )
                                                                                            </small>
                                                                                        </div>
                                                                                        <small className="text-muted">
                                                                                            {new Date(
                                                                                                createdAt
                                                                                            ).toLocaleString()}
                                                                                        </small>
                                                                                    </div>
                                                                                    <p className="mt-2 mb-0 small">
                                                                                        {reply}
                                                                                    </p>
                                                                                </div>
                                                                            );
                                                                        }
                                                                    )
                                                                ) : (
                                                                    <p>No replies yet.</p>
                                                                )}
                                                            </div>
                                                            <div className="form-group position-relative">
                                                                <form onSubmit={handleSubmit(onSubmit)}>
                                                                    <textarea
                                                                        {...register("reply", {
                                                                            required: true,
                                                                            maxLength: 255,
                                                                        })}
                                                                        className="form-control"
                                                                        name="reply"
                                                                        data-autosize
                                                                        rows="1"
                                                                        placeholder="Add a reply"
                                                                        style={{
                                                                            paddingRight: "60px",
                                                                            paddingBottom: "30px",
                                                                        }}
                                                                    ></textarea>
                                                                    {errors.reply && (
                                                                        <small className="text-danger">
                                                                            Reply is required
                                                                        </small>
                                                                    )}

                                                                    {/* Icons Positioned Inside the Textarea */}
                                                                    <div
                                                                        className="position-absolute d-flex justify-content-end"
                                                                        style={{ bottom: "10px", right: "10px" }}
                                                                    >
                                                                        {/* Paperclip Icon */}
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-light btn-sm me-2"
                                                                            title="Attach File"
                                                                            onClick={() =>
                                                                                console.log("File button clicked")
                                                                            }
                                                                        >
                                                                            <i className="fe fe-paperclip"></i>
                                                                        </button>

                                                                        {/* Reply Button */}
                                                                        <button
                                                                            type="submit"
                                                                            className="btn btn-primary btn-sm"
                                                                            title="Submit Reply"
                                                                        >
                                                                            Reply
                                                                        </button>
                                                                    </div>
                                                                </form>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-4 mt-4 pe-2">
                                        <CustomAccordion
                                            ticket={ticket}
                                            onContactSubmit={onContactSubmit}
                                            type={type}
                                        />
                                        {/* New Tech Visit Section */}
                                        <TechVisitCard
                                            ticket={ticket}
                                            key={ticket.id}
                                            handleTechVisitModal={handleTechVisitModal}
                                            hoveredVisitIndex={hoveredVisitIndex}
                                            setHoveredVisitIndex={setHoveredVisitIndex}
                                            handleApproval={handleApproval}
                                            handleAddExpenseModal={handleAddExpenseModal}
                                        />
                                    </div>
                                </div>
                            </div>
                            <LogsTable allCallLogs={allCallLogs} />
                        </div>
                    </div>
                </div>
            </div>
            {showAssignModal && (
                <Assign
                    show={showAssignModal}
                    handleClose={handleClose}
                    handleSubmit={assignForm.handleSubmit}
                    onSubmit={onAssignSubmit}
                    assigneeList={usersList}
                    control={assignForm.control}
                    errors={assignForm.formState.errors}
                />
            )}

            {showStatusPriorityModal && (
                <EditTicketModal
                    show={showStatusPriorityModal}
                    handleSubmit={statusPriorityForm.handleSubmit}
                    handleClose={handleClose}
                    onSubmit={onStatusPrioritySubmit}
                    id={ticketId}
                    control={statusPriorityForm.control}
                    errors={statusPriorityForm.formState.errors}
                    options={columnType === "priority" ? priorityOptions : statusOptions}
                    type={columnType}
                    register={statusPriorityForm.register}
                />
            )}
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
                    reset={reset}
                    today={today}
                />
            )}
            {showTechVisitModal && (
                <TechVisitModal
                    show={showTechVisitModal}
                    onClose={() => setShowTechVisitModal(false)}
                    handleSubmit={techVisitHandleSubmit}
                    onSubmit={onTechVisitSubmit}
                    register={techVisitRegister}
                    errors={techVisitErrors}
                    reset={techVisitReset}
                    techVisitData={techVisitData}
                    setTechVisitData={setTechVisitData}
                    ticket={ticket}
                    visitId={visitId}
                    setValue={techVisitSetValue}
                />
            )}

            {showAddExpenseModal && (
                <AddExpenseModal
                    show={showAddExpenseModal}
                    onClose={setShowAddExpenseModal}
                    handleSubmit={addExpenseHandleSubmit}
                    onSubmit={onAddExpenseSubmit}
                    register={addExpenseRegister}
                    errors={addExpenseErrors}
                    reset={addExpenseReset}
                    setValue={addExpenseSetValue}
                    addExpenseData={addExpenseData}
                    control={addExpenseControl}
                />
            )}
        </>
    );
};

export default ViewTicket;
