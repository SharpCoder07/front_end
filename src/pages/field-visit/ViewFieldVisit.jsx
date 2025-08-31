import { useCallback, useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import FieldVisitService from '../../services/FieldVisitService';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { FaRegEdit } from 'react-icons/fa';
import ViewCard from '../../components/viewcard/ViewCard';
import RecentActivity from '../../components/RecentActivity';
import { DateFormat } from '../../utils/DateFormat';
import { useNavigate, useLocation } from "react-router-dom";
import ListExpense from '../../components/ListExpense';
import AddExpenseModal from '../tickets/model/AddExpenseModal';
import VisitExpenseService from '../../services/VisitExpenseService';
import { fieldVisitStatusOptions } from '../../utils/OptionUtils';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { maskEmail, maskPhone } from '../../utils/MaskUtils';

const ViewFieldVisit = () => {
    const { id } = useParams();
    const [user, setUser] = useState({});
    const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    const handleShowRecentActivity = () => setShowRecentActivity(true);
    const [fieldVisitData, setFieldVisitData] = useState({});
    const type = "field_visit";
    const { register: addExpenseRegister, handleSubmit: addExpenseHandleSubmit, formState: { errors: addExpenseErrors }, reset: addExpenseReset, setValue: addExpenseSetValue, control: addExpenseControl } = useForm();
    const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [addExpenseData, setAddExpenseData] = useState({});
    const { showFullSidebar } = useSidebar();

    const handleBack = () => {
        const filters = location.state?.filters || {};
        const page = location.state?.page || 1;
        const search = location.state?.search || '';
        const from = location.state?.from; // default if no state
        if (from) {
            navigate(from, {
                state: {
                    filters,
                    page,
                    search,
                },
            });
        } else {
            navigate(-1);
        }
        console.log("Back button clicked, navigating to:", from);
    };

    const fetchFieldVisit = useCallback(async () => {
        try {
            const response = await FieldVisitService.get(id);
            if (response.status === 200) {
                console.log(response.data);
                setFieldVisitData(response?.data?.data);
            }
        } catch (error) {

        }
    }, [id]);

    useEffect(() => {
        fetchFieldVisit();
    }, [fetchFieldVisit]);

    const handleUserData = (user) => {
        setUser(user);
    }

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
                type: 'fieldVisit',
                bill_image: data?.bill_image ? data?.bill_image[0] : null,
            }
        };

        try {
            let response;

            if (data?.id) {
                // If there's an `id`, it's an edit request
                response = await VisitExpenseService.update(data.id, requestBody);
                if (response?.status === 200) {
                    const updatedExpense = response.data.data;
                    setFieldVisitData(prev => ({
                        ...prev,
                        visitExpenses: prev.visitExpenses.map(expense =>
                            expense.id === updatedExpense.id ? updatedExpense : expense
                        ),
                    }));
                    toast.success(response.data?.message || 'Expense updated successfully');
                } else {
                    toast.error(response?.data?.message || "An error occurred updating the field visit");
                }
            } else {
                // Otherwise, it's a create request
                response = await VisitExpenseService.create(requestBody);
                if (response?.status === 201) {
                    const newExpense = response.data.data;
                    setFieldVisitData(prev => ({
                        ...prev,
                        visitExpenses: [...(prev.visitExpenses || []), newExpense],
                    }));
                    toast.success(response.data?.message || 'Field visit created successfully');
                } else {
                    toast.error(response?.data?.message || "An error occurred creating the field visit");
                }
            }

            // Reset and close modal after either create or edit
            addExpenseReset();
            setShowAddExpenseModal(false);
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message || 'Error while handling field visit');
            console.error('Error in creating/updating field visit', error);
        }
    };

    const handleExpenseApproval = async (expenseId, is_approved) => {
        try {
            const data = { is_approved };
            const response = await VisitExpenseService.approveOrReject(expenseId, { data });
            if (response.status === 200) {
                const updatedExpense = response?.data?.data;
                setFieldVisitData(prev => ({
                    ...prev,
                    visitExpenses: prev.visitExpenses.map(expense =>
                        expense.id === updatedExpense.id ? updatedExpense : expense
                    ),
                }));
                toast.success(response.data?.message || 'Expense status updated successfully');
            } else {
                toast.error(response?.data?.message || "An error occurred updating the field visit");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message || 'Error while handling field visit');
            console.error('Error in updating field visit status', error);
        }
    };

    const fields = [
        { label: 'Company', key: 'customer', render: (customer) => customer?.company || 'N/A' },
        { label: 'Origin', key: 'origin' },
        { label: 'Purpose', key: 'purpose' },
        { label: 'Destination', key: 'destination' },
        { label: 'Contact Person Name', key: 'contact_person_name' },
        { label: 'Contact Person Number', key: 'contact_person_number', mask: maskPhone },
        { label: 'Contact Person Email', key: 'contact_person_email', mask: maskEmail },
        { label: 'Remark', key: 'remarks' },
        { label: 'Visit Date', key: 'visit_date', render: (visit_date) => DateFormat(visit_date) },
        { label: 'Created By', key: 'createdBy', render: (createdBy) => createdBy?.name || 'N/A' },
        { label: 'Assigned By', key: 'assignedBy', render: (assignedBy) => assignedBy?.name || 'N/A' },
        { label: 'Assigned To', key: 'assignedTo', render: (assignedTo) => assignedTo?.name || 'N/A' },
        { label: 'Coworker', key: 'coworker', render: (coworker) => coworker?.name || 'N/A' },
        {
            label: 'Status',
            key: 'status',
            render: (status) => {
                const statusOption = fieldVisitStatusOptions.find(option => option.value === status);
                const badgeClass = statusOption ? statusOption.badgeClass : 'badge bg-secondary';
                const statusText = statusOption ? statusOption.label : 'Unknown';

                return <span className={`badge ${badgeClass}`}>{statusText}</span>;
            }
        }
    ]

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader
                            title="Field Visit"
                            user={user}
                            module="field_visit"
                            buttons={[
                                {
                                    label: "Log a Call",
                                    className: "btn btn-sm btn-primary me-2"
                                },
                                {
                                    label: "Assign",
                                    className: "btn btn-sm btn-info"
                                },
                                hasAccess && {
                                    label: "Recent Activity",
                                    className: "btn btn-sm btn-secondary ms-2",
                                    attributes: { onClick: handleShowRecentActivity }
                                },
                                {
                                    label: "Back",
                                    className: "btn btn-sm btn-primary ms-2",
                                    attributes: { onClick: handleBack }
                                },
                                {
                                    label: "Add Expense",
                                    className: "btn btn-sm btn-warning ms-2",
                                    attributes: { onClick: handleAddExpenseModal }
                                }
                            ].filter(Boolean)}
                        />
                        <div className="container card p-3">
                            <div>
                                <NavLink className='float-end pb-4' to={`/field-visits/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div>
                            <div className="row">
                                <ViewCard data={fieldVisitData}
                                    fields={fields} />

                                <RecentActivity
                                    type={type}
                                    show={showRecentActivity}
                                    onHide={() => setShowRecentActivity(false)}
                                />
                            </div>
                            <ListExpense
                                expenses={fieldVisitData?.visitExpenses}
                                handleEdit={handleEditExpense}
                                handleApproval={handleExpenseApproval}
                            />
                        </div>
                    </div>
                </div>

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
            </div>
        </>
    )
}

export default ViewFieldVisit