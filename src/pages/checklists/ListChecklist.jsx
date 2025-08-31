import { useState, useEffect, useCallback } from 'react'
import AppHeader from "../../components/AppHeader"
import PageHeader from '../../components/PageHeader'
import { FaEye } from "react-icons/fa";
import { Link, NavLink } from 'react-router-dom';
import CheckListService from '../../services/CheckListService';
import ConfirmModal from "../../modals/ConfirmModal";
import { toast } from "react-toastify";
import ViewCheckListModal from './ViewCheckListModal';
import Pagination from '../../components/Pagination';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils';
import Filters from '../../components/Filters';
import { TbTrash } from "react-icons/tb";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';
import { MdClose } from "react-icons/md";

const ListCheckList = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [checkListId, setCheckListId] = useState(null);
    const [moduleType, setModuleType] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const pageLimit = PageLimit;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const [appliedFilters, setAppliedFilters] = useState({});
    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
    const [user, setUser] = useState({});
    const [superAdmin, setSuperAdmin] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const handleUserData = (user) => {
        setUser(user);
        setSuperAdmin(user?.is_super_admin || false);
    }

    const fetchCheckLists = useCallback(async () => {
        setLoading(true);
        try {
            const params = {
                limit: itemsPerPage,
                search: debouncedSearchTerm,
                offset: offset,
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
            const response = await CheckListService.getAll(params);

            if (response.status === 200) {
                setRows(response?.data?.data?.checklists);
                setTotalPages(response?.data?.data?.totalPages);
                setCurrentPage(response?.data?.data?.currentPage);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching checklists');
            console.error('Error fetching checklists', error);

        } finally {
            setLoading(false);
        }
    }, [itemsPerPage, debouncedSearchTerm, offset, appliedFilters, setCurrentPage, dateRange.startDate, dateRange.endDate]);

    useEffect(() => {
        fetchCheckLists();
    }, [appliedFilters, fetchCheckLists, dateRange, setCurrentPage]);

    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
    };

    const handleCancel = () => setShowConfirmModal(false);
    const handleClose = () => setShowViewModal(false);

    const handleEditClick = (row) => {
        setSelectedGroup(row);
        setShowViewModal(true);
    };

    const handleDeleteClick = (row) => {
        setModuleType('checklist');
        setCheckListId(row.id);
        setShowConfirmModal(true);
    };

    const handleDelete = async (id) => {
        if (!id) return;
        try {
            const response = await CheckListService.delete(id);
            if (response.status === 200) {
                toast.success(response?.data?.message || "Checklist deleted successfully");
                fetchCheckLists();
                setShowConfirmModal(false);
            } else {
                toast.error(response?.data?.message || "An error occurred deleting checklist");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error deleting checklist');
            console.error('Error deleting checklist', error);
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleItemsPerPageChange = (e) => {
        setCurrentPage(1);
        setPageLimit(e.target.value);
    };
    const filterFields = [
        { name: "name", placeholder: "Name", Dropdown: "yes" },
        { name: "label", placeholder: "Label", Dropdown: "yes" },
        { name: 'group_id', placeholder: 'Group', Dropdown: "yes" },
        { name: 'status', placeholder: 'Status', Dropdown: "yes" },
        // { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
        // { name: 'end_date', placeholder: 'End Date', DateDropdown: "yes" },

    ];
    const handleApplyFilters = (filters) => {
        setAppliedFilters(filters);
        console.log("Applied Filters:", filters);
    };
    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader
                                title="CheckLists"
                                user={user}
                                module="checklists"
                                buttons={[
                                    {
                                        label: "Create",
                                        to: "/checklists/create",
                                        className: "btn btn-sm btn-primary"
                                    }
                                ]}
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
                                                    <Filters filterFields={filterFields} onApplyFilters={handleApplyFilters} getFilterService={CheckListService.getCheckListFilter} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="table-responsive">
                                            {loading && (
                                                <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                                                    <div className="spinner-border text-primary" role="status">
                                                        <span className="visually-hidden">Loading...</span>
                                                    </div>
                                                </div>
                                            )}
                                            <table className="table table-sm table-nowrap">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">#</th>
                                                        <th scope="col">Name</th>
                                                        <th scope="col">Label</th>
                                                        <th scope="col">Group</th>
                                                        <th scope="col">Status</th>
                                                        <th scope="col">Description</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Array.isArray(rows) && rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={`checklist-` + row.id}>
                                                                <th scope="row">{index + offset + 1}</th>
                                                                <td> <NavLink to={`/checklists/${row.id}/edit`}>{row.name}</NavLink></td>
                                                                <td>{row?.label}</td>
                                                                <td>{row?.group?.name}</td>
                                                                <td><span className={`badge bg-${row.status === 'active' ? 'success' : 'danger'}`}>{row.status}</span></td>
                                                                <td>{row?.description}</td>
                                                                <td><Link to='' onClick={() => handleEditClick(row)}><FaEye /></Link>
                                                                    {superAdmin && (
                                                                        <Link to='' className="ms-2 text-danger" onClick={() => handleDeleteClick(row)}><TbTrash /></Link>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="6" className="text-center">No data available</td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                            <Pagination {...{ currentPage, totalPages, setCurrentPage }} className="pagination justify-content-end" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ViewCheckListModal data={selectedGroup} show={showViewModal} handleClose={handleClose} />
            {showConfirmModal && (
                <ConfirmModal show={showConfirmModal} onCancel={handleCancel} onConfirm={handleDelete} id={checkListId} type={moduleType} heading='Delete Checklist'
                    content='Are you sure you want to delete this checklist?' />
            )
            }
        </>
    )
}

export default ListCheckList