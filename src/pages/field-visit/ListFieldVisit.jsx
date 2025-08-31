import { useEffect, useState, useCallback } from 'react'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import { toast } from 'react-toastify'
import FieldVisitService from '../../services/FieldVisitService'
import Filters from '../../components/Filters'
import Pagination from '../../components/Pagination'
import { PageLimit } from '../../utils/ConstantUtils'
import CommonTable from '../../components/CommonTable'
import UseDebounce from '../../hooks/UseDebounce'
import { DebounceDelay } from '../../utils/ConstantUtils'
import Assign from '../../modals/Assign'
import { useForm } from 'react-hook-form'
import ChangeStatusModal from '../../modals/ChangeStatus'
import ConfirmModal from '../../modals/ConfirmModal'
import UsersService from '../../services/UsersService'
import { fieldVisitStatusOptions } from '../../utils/OptionUtils'
import usePreservedFilters from '../../hooks/usePreservedFilters';
import Kanban from '../../components/kanban';
import { PiSquaresFour } from "react-icons/pi";
import { MdFormatListBulleted, MdOutlineKeyboardDoubleArrowRight, MdClose } from "react-icons/md";
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import { Link } from 'react-router-dom';
import MaskedField from '../../components/MaskedField';
import { DateFormat } from '../../utils/DateFormat';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';

const ListFieldVisit = () => {
    const { appliedFilters, currentPage, setCurrentPage, searchTerm, setSearchTerm, handleFilterSubmit } = usePreservedFilters("/field-visits");
    const { handleSubmit, formState: { errors }, control } = useForm();
    const { control: statusControl, handleSubmit: handleStatusSubmit } = useForm();
    const [loading, setLoading] = useState(false)
    const [rows, setRows] = useState([])
    const pageLimit = PageLimit;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const [totalPages, setTotalPages] = useState(1)
    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
    const [superAdmin, setSuperAdmin] = useState(false);
    const [selectedRows, setSelectedRows] = useState([]);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [assigneeList, setAssigneeList] = useState([]);
    const [selectedFieldVisitId, setSelectedFieldVisitId] = useState(null);
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [user, setUser] = useState({});
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [fieldVisitIds, setFieldVisitIds] = useState([]);
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'kanban'
    const [kanbanData, setKanbanData] = useState({});
    const [showCoworkerModal, setShowCoworkerModal] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const statusColumn = [
        'in-progress', 'cancelled', 'not-available', 'meeting-done', 'lead-generated'
    ];
    const [visibleField, setVisibleField] = useState({
        type: null,   // 'email' or 'phone'
        id: null      // item id
    });

    const fetchAllFieldVisits = useCallback(async () => {
        setLoading(true)
        try {
            const params = {
                page: currentPage,
                limit: itemsPerPage,
                offset: offset,
                search: debouncedSearchTerm,
                filters: appliedFilters
            };

            // If date range selected, merge it into filters
            if (dateRange.startDate && dateRange.endDate) {
                params.filters["filters[start_date]"] = dateRange.startDate;
                params.filters["filters[end_date]"] = dateRange.endDate;
            } else {
                delete params.filters["filters[start_date]"];
                delete params.filters["filters[end_date]"];
            }

            // For Kanban view
            if (viewMode === 'kanban') {
                params.groupBy = 'status';
            }
            const response = await FieldVisitService.getAll(params)
            if (response.status === 200) {
                if (viewMode === 'table') {
                    setRows(response?.data?.data?.visits);
                    setTotalPages(response?.data?.data?.totalPages);
                    if (currentPage !== response?.data?.data?.currentPage) {
                        setCurrentPage(response?.data?.data?.currentPage);
                    }
                } else {
                    setKanbanData(response.data.data.visits || {});
                }
                setLoading(false)
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || "Error in fetching field visits")
            setLoading(false)
        }
    }, [currentPage, itemsPerPage, offset, debouncedSearchTerm, appliedFilters, viewMode, setCurrentPage, dateRange.startDate, dateRange.endDate]);

    useEffect(() => {
        fetchAllFieldVisits();
    }, [appliedFilters, fetchAllFieldVisits, dateRange, setCurrentPage]);

    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
    };

    const toggleVisibility = (id, field) => {
        setVisibleField((prev) => {
            // If the same item/field is already visible, hide it
            if (prev.id === id && prev.type === field) {
                return { id: null, type: null };
            }
            // Otherwise, show the new one and hide others
            return { id, type: field };
        });
    };

    const renderCard = (item) => {
        return (
            <div className="card-body pt-3 pb-2 px-3">
                <div className="d-flex justify-content-between align-items-center">
                    <h4 className="mb-1 fs-5">Visit Date :</h4>
                    <h5 className="mb-1 text-secondary fw-normal">{DateFormat(item.visit_date) || 'N/A'}</h5>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                    <h4 className="mb-1 fs-5">Purpose :</h4>
                    <h5 className="mb-1 text-secondary fw-normal">{item.purpose || 'N/A'}</h5>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                    <h4 className="mb-1 fs-5">Contact Name :</h4>
                    <h5 className="mb-1 text-secondary fw-normal">{item.contact_person_name || 'N/A'}</h5>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                    <h4 className="my-0 fs-5">Phone:</h4>
                    <h5 className="my-0 text-secondary fw-normal">
                        <MaskedField
                            value={item.contact_person_number || item.mobile_no || 'N/A'}
                            isUnmasked={visibleField.id === item.id && visibleField.type === 'phone'}
                            onToggle={() => toggleVisibility(item.id, 'phone')}
                            maskFn={maskPhone}
                        />
                    </h5>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                    <h4 className="my-0 fs-5">Email :</h4>
                    <h5 className="my-0 text-secondary fw-normal">
                        <MaskedField
                            value={item.contact_person_email || 'N/A'}
                            isUnmasked={visibleField.id === item.id && visibleField.type === 'email'}
                            onToggle={() => toggleVisibility(item.id, 'email')}
                            maskFn={maskEmail}
                        />
                    </h5>
                </div>
                <div className="text-end py-2">
                    <Link to={`/field-visits/${item.id}`} className="btn btn-sm btn-outline-primary rounded-pill border-0 fs-6">
                        View More <MdOutlineKeyboardDoubleArrowRight />
                    </Link>
                </div>
            </div>
        );
    };

    const handleStatusChange = async (fieldVisit, fromStatus, toStatus) => {
        try {
            await FieldVisitService.changeStatus(fieldVisit.id, {
                data: { status: toStatus }
            });

            // Update UI after success
            setKanbanData(prev => {
                const updated = { ...prev };
                updated[fromStatus] = (updated[fromStatus] || []).filter(item => item.id !== fieldVisit.id);
                updated[toStatus] = [fieldVisit, ...(updated[toStatus] || [])];
                return updated;
            });
        } catch (err) {
            console.error('Failed to update status', err);
        }
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value)
        setCurrentPage(1)
    }

    const handleItemsPerPageChange = (event) => {
        setPageLimit(event.target.value)
        setCurrentPage(1)
    }
    const handleDeleteClick = (row) => {
        setSelectedFieldVisitId(row.id);
        setShowConfirmModal(true);
    }

    const onDelete = async () => {
        try {
            const response = await FieldVisitService.delete(selectedFieldVisitId);
            if (response.status === 200) {
                toast.success(response?.data?.message || 'Field visit deleted successfully.');
                fetchAllFieldVisits();
                setShowConfirmModal(false);
            }
        } catch (error) {
            console.error('Error deleting field visit:', error);
            toast.error(error?.response?.data?.message || error?.message || 'Failed to delete field visit. Please try again later.');
        }
    }
    const handleUserData = (user) => {
        setUser(user);
        setSuperAdmin(user?.is_super_admin || false);

    }

    const fetchUserList = async () => {
        try {
            const response = await UsersService.list();
            if (response.status === 200) {
                const formattedAssigneeList = response?.data?.data.map(assignee => ({
                    value: assignee.id,
                    label: assignee.name + ' - ' + assignee.email,
                }));
                setAssigneeList(formattedAssigneeList);
            }
        } catch (error) {
            console.error(error?.response?.data?.message || error?.message);
            toast.error(error?.response?.data?.message || error?.message || 'Failed to load assignees');
        }
    }

    const handleShowAssignModal = async (fieldVisitIds) => {
        setFieldVisitIds(fieldVisitIds);
        await fetchUserList();
        setShowAssignModal(true);
    }

    const handleShowStatusModal = (fieldVisitId) => {
        setSelectedFieldVisitId(fieldVisitId);
        setShowStatusModal(true);
    }
    const handleClose = () => {
        setShowAssignModal(false);
        setSelectedRows([]);
        setShowStatusModal(false);
        setSelectedFieldVisitId(null);
        setShowCoworkerModal(false);
    }
    const handleSelectAllChange = (e) => {
        const isChecked = e.target.checked;
        if (isChecked && rows.length > 0) {
            setSelectedRows(rows.map(row => row.id));
        } else {
            setSelectedRows([]);

        }
    };
    const handleCheckboxChange = (rowId) => {
        setSelectedRows(prevSelectedRows =>
            prevSelectedRows.includes(rowId)
                ? prevSelectedRows.filter(id => id !== rowId)
                : [...prevSelectedRows, rowId]
        );

        if (!selectedRows.includes(rowId)) {

        } else if (selectedRows.length === 1) {

        }
    };
    const onStatusSubmit = async (data) => {
        try {
            const response = await FieldVisitService.changeStatus(selectedFieldVisitId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message || 'Status updated successfully.');
                fetchAllFieldVisits();
                setShowStatusModal(false);
            }
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error(error?.response?.data?.message || error?.message || 'Failed to update status. Please try again later.');
        }
    }
    const onAssigneeSubmit = async (data) => {
        try {
            const assigneeId = data?.assignee?.value;
            data.field_visit_ids = fieldVisitIds;
            delete data.assignee;
            const response = await FieldVisitService.assign(assigneeId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message || 'Assignees updated successfully.');
                fetchAllFieldVisits();
                setShowAssignModal(false);
                setSelectedRows([]);
            }
        } catch (error) {
            console.error('Error updating assignees:', error);
            toast.error(error?.response?.data?.message || error?.message || 'Failed to update assignees. Please try again later.');
        }
    }

    const filterFields = [
        { name: 'customer_id', placeholder: 'Company', Dropdown: "yes" },
        { name: 'status', placeholder: 'Status', Dropdown: "yes" },
        { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
        { name: 'assigned_to', placeholder: 'Assigned To', Dropdown: "yes" },
        { name: 'assigned_by', placeholder: 'Assigned By', Dropdown: "yes" },
        { name: 'origin', placeholder: 'Origin', Dropdown: "yes" },
        { name: 'destination', placeholder: 'Destination', Dropdown: "yes" },
        { name: 'purpose', placeholder: 'Purpose', Dropdown: "yes" },
        { name: 'contact_person_name', placeholder: 'Contact Person Name', Dropdown: "yes" },
        { name: 'contact_person_number', placeholder: 'Contact Person Number', Dropdown: "yes" },
        { name: 'contact_person_email', placeholder: 'Contact Person Email', Dropdown: "yes" },
        { name: 'visit_date_from', placeholder: 'Visit From', DateDropdown: "yes" },
        { name: 'visit_date_to', placeholder: 'Visit To', DateDropdown: "yes" },
        { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
        { name: 'end_date', placeholder: 'End Date', DateDropdown: "yes" },
    ]
    const columns = [
        { Header: '', accessor: '', sample: 'Sample Data' },
        { Header: '#', accessor: 'id', sample: 'Sample Data' },
        { Header: 'Customer', accessor: 'customer', sample: 'Sample Data', freeze: true },
        { Header: 'Contact Person Name', accessor: 'contact_person_name', sample: 'Sample Data' },
        { Header: 'Contact Person Email', accessor: 'contact_person_email', sample: 'Sample Data' },
        { Header: 'Contact Person Number', accessor: 'contact_person_number', sample: 'Sample Data' },
        { Header: 'Origin', accessor: 'origin', sample: 'Sample Data' },
        { Header: 'Destination', accessor: 'destination', sample: 'Sample Data' },
        { Header: 'Status', accessor: 'status', sample: 'Sample Data' },
        { Header: 'Purpose', accessor: 'purpose', sample: 'Sample Data' },
        { Header: 'Assigned To', accessor: 'assignedTo', sample: 'Sample Data' },
        { Header: 'Co-Worker', accessor: 'coworker', sample: 'Sample Data' },
        { Header: 'Assigned By', accessor: 'assignedBy', sample: 'Sample Data' },
        { Header: 'Created By', accessor: 'createdBy', sample: 'Sample Data' },
        { Header: 'Action', accessor: 'action', sample: 'Sample Data', buttons: ['delete'] },
    ];

    const handleShowCoworkerModal = async (fieldVisitIds) => {
        await fetchUserList();
        setShowCoworkerModal(true);
        setSelectedFieldVisitId(fieldVisitIds);
    };
    const onCoworkerSubmit = async (data) => {
        try {
            data.coworker_id = data.coworker?.value;
            delete data.coworker;
            const response = await FieldVisitService.addCoworkers(selectedFieldVisitId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message || 'Coworkers updated successfully.');
                fetchAllFieldVisits();
                setShowCoworkerModal(false);
                setSelectedRows([]);
            }
        } catch (error) {
            console.error('Error updating coworkers:', error);
            toast.error(error?.response?.data?.message || error?.message || 'Failed to update coworkers. Please try again later.');
        }
    }

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader
                                title="Field Visits"
                                user={user}
                                module="field_visit"
                                buttons={[
                                    {
                                        label: "Create",
                                        to: "create",
                                        className: "btn btn-sm btn-primary"
                                    }
                                ]}
                                extraButtons={
                                    Array.isArray(selectedRows) &&
                                    selectedRows.length >= 1 &&
                                    selectedRows.length <= rows.length && (
                                        <button
                                            className="btn btn-sm btn-danger me-2"
                                            onClick={() => {
                                                if (handleShowAssignModal) {
                                                    handleShowAssignModal(selectedRows);
                                                }
                                            }}
                                        >
                                            Assign Selected
                                        </button>
                                    )
                                }
                                viewToggleButton={
                                    <div className="d-flex align-items-center">
                                        <button
                                            className={`btn btn-sm me-1 ${viewMode === "table" ? "btn-outline-primary active" : "btn-outline-secondary"
                                                }`}
                                            onClick={() => setViewMode("table")}
                                            title="Table View"
                                        >
                                            <MdFormatListBulleted size={20} />
                                        </button>
                                        <button
                                            className={`btn btn-sm ${viewMode === "kanban" ? "btn-outline-primary active" : "btn-outline-secondary"
                                                }`}
                                            onClick={() => setViewMode("kanban")}
                                            title="Kanban View"
                                        >
                                            <PiSquaresFour size={20} />
                                        </button>
                                    </div>
                                }
                            />
                            <div className="tab-content">
                                <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                    <div className="card">
                                        <div className="d-md-none mb-3 d-flex">
                                            <DateRange value={dateRange} onDateChange={setDateRange} />
                                            {dateRange?.startDate && dateRange?.endDate && (
                                                <MdClose
                                                    size={30}
                                                    className="text-danger custom-cursor-pointer"
                                                    title="Reset Date Range"
                                                    onClick={handleResetDateRange}
                                                />
                                            )}
                                        </div>
                                        <div className="card-header">
                                            <div className="row align-items-center">
                                                <div className="col-12 col-md-4 d-none d-md-block">
                                                    <div className="d-flex align-items-center">
                                                        <label className="me-2 mb-0 fw-bold text-secondary">Duration </label>
                                                        <DateRange value={dateRange} onDateChange={setDateRange} />
                                                        {dateRange?.startDate && dateRange?.endDate && (
                                                            <MdClose
                                                                size={30}
                                                                className="text-danger custom-cursor-pointer"
                                                                title="Reset Date Range"
                                                                onClick={handleResetDateRange}
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col">
                                                    <div className="input-group input-group-flush input-group-merge input-group-reverse">
                                                        <input
                                                            className="form-control list-search border border-light ps-2"
                                                            type="search"
                                                            placeholder="Start typing to search"
                                                            value={searchTerm}
                                                            onChange={handleSearchChange}
                                                        />
                                                        <span className="input-group-text bg-light">
                                                            <i className="fe fe-search ps-3" />
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="col-auto me-n3">
                                                    <form>
                                                        <select
                                                            className="form-select form-select-sm form-control-flush"
                                                            value={itemsPerPage}
                                                            onChange={handleItemsPerPageChange}
                                                        >
                                                            <option value="20">20 per page</option>
                                                            <option value="40">40 per page</option>
                                                            <option value="60">60 per page</option>
                                                            <option value="100">100 Records</option>
                                                        </select>
                                                    </form>
                                                </div>
                                                <div className="col-auto">
                                                    <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={FieldVisitService.getFieldVisitFilter} />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Common Table component*/}
                                        {viewMode === 'table' ? (
                                            <CommonTable
                                                loading={loading}
                                                rows={rows}
                                                columns={columns}
                                                onSelectAllChange={handleSelectAllChange}
                                                onCheckboxChange={handleCheckboxChange}
                                                selectedRows={selectedRows}
                                                handleShowAssignModal={handleShowAssignModal}
                                                setSelectedRows={setSelectedRows}
                                                basePath="field-visits"
                                                showLimitedOptions={false}
                                                handleShowStatusModal={handleShowStatusModal}
                                                offset={offset}
                                                handleDelete={handleDeleteClick}
                                                superAdmin={superAdmin}
                                                appliedFilters={appliedFilters}
                                                currentPage={currentPage}
                                                searchTerm={debouncedSearchTerm}
                                                handleShowCoworkerModal={handleShowCoworkerModal}
                                                statusOptions={fieldVisitStatusOptions}
                                            />
                                        ) : (
                                            <Kanban
                                                columnsOrder={statusColumn}
                                                groupedItems={kanbanData}
                                                loading={loading}
                                                onStatusChange={handleStatusChange}
                                                maskEmail={maskEmail}
                                                maskPhone={maskPhone}
                                                renderCard={renderCard}
                                            />
                                        )}
                                        {/* Pagination Component */}
                                        {viewMode === 'table' && (
                                            <Pagination
                                                currentPage={currentPage}
                                                totalPages={totalPages}
                                                setCurrentPage={setCurrentPage}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {showAssignModal && (
                <Assign
                    show={showAssignModal}
                    handleClose={handleClose}
                    handleSubmit={handleSubmit}
                    control={control}
                    assigneeList={assigneeList}
                    onSubmit={onAssigneeSubmit}
                    errors={errors}
                    isMulti={false}
                />
            )}
            {showCoworkerModal && (
                <Assign
                    show={showCoworkerModal}
                    handleClose={handleClose}
                    handleSubmit={handleSubmit}
                    control={control}
                    assigneeList={assigneeList}
                    onSubmit={onCoworkerSubmit}
                    errors={errors}
                    isMulti={false}
                    title="Assign Co-Worker"
                    fieldName="coworker"
                />
            )}

            {showStatusModal && (
                <ChangeStatusModal
                    show={showStatusModal}
                    handleClose={handleClose}
                    handleSubmit={handleStatusSubmit}
                    control={statusControl}
                    onSubmit={onStatusSubmit}
                    errors={errors}
                    status={fieldVisitStatusOptions}
                />
            )}

            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={() => setShowConfirmModal(false)}
                    onConfirm={async () => {
                        const success = await onDelete(selectedFieldVisitId);
                        if (success) {
                            setShowConfirmModal(false);
                            setSelectedFieldVisitId(null);
                        }
                    }}
                    id={selectedFieldVisitId}
                    heading="Delete Field Visit"
                    content="Are you sure you want to delete this field visit?"
                />
            )}
        </>
    )
}

export default ListFieldVisit