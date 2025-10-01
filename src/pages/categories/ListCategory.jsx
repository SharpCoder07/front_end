import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import { useEffect, useState, useCallback } from "react";
import CategoryService from "../../services/CategoryService";
import { toast } from "react-toastify";
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
import Filters from '../../components/Filters';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit, DebounceDelay } from '../../utils/ConstantUtils';
import ConfirmModal from "../../modals/ConfirmModal";
import { activeInactiveStatusOptions } from '../../utils/OptionUtils';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';
import { MdClose } from "react-icons/md";

const ListCategory = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const pageLimit = PageLimit;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const [appliedFilters, setAppliedFilters] = useState({});
    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
    const [superAdmin, setSuperAdmin] = useState(false);

    const columns = [
        { Header: '', accessor: '', sample: 'Sample Data' },
        { Header: '#', accessor: 'id', sample: 'Sample Data' },
        { Header: 'Name', accessor: 'name', sample: 'Sample Data', redirect: 'toEdit' },
        { Header: 'Description', accessor: 'description', sample: 'Sample Data' },
        { Header: 'Type', accessor: 'type', sample: 'Sample Data' },
        { Header: 'Status', accessor: 'status', sample: 'Sample Data' },
        { Header: 'Action', accessor: 'action', sample: 'Sample Data', buttons: ['delete'] }

    ];
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRows, setSelectedRows] = useState([]);
    const [user, setUser] = useState({});
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [customerId, setCustomerId] = useState('');
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const handleUserData = (user) => {
        setUser(user);
        setSuperAdmin(user?.is_super_admin || false);
    }

    const fetchCategories = useCallback(async () => {
        setLoading(true);
        try {
            const params = {
                limit: itemsPerPage,
                search: debouncedSearchTerm,
                offset: offset,
                filters: appliedFilters,
            }
            // If date range selected, merge it into filters
            if (dateRange.startDate && dateRange.endDate) {
                params.filters["filters[start_date]"] = dateRange.startDate;
                params.filters["filters[end_date]"] = dateRange.endDate;
            } else {
                delete params.filters["filters[start_date]"];
                delete params.filters["filters[end_date]"];
            }

            const response = await CategoryService.getAll(params);

            setRows(response?.data?.data?.categories);
            setTotalPages(response?.data?.data?.totalPages);
            setCurrentPage(response?.data?.data?.currentPage);
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || "Error in fetching categories");
            console.error("Error in fetching categories", error)
        } finally {
            setLoading(false);
        }
    }, [itemsPerPage, debouncedSearchTerm, offset, appliedFilters, setCurrentPage, dateRange.startDate, dateRange.endDate]);

    useEffect(() => {
        fetchCategories();
    }, [appliedFilters, fetchCategories, dateRange, setCurrentPage]);

    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleItemsPerPageChange = (e) => {
        setCurrentPage(1);
        setPageLimit(e.target.value);
    };

    const handleFilterSubmit = (newFilters) => {
        setAppliedFilters(newFilters);
    };


    const filterFields = [
        { name: 'name', placeholder: 'Name', Dropdown: "yes" },
        { name: 'status', placeholder: 'Status', Dropdown: "yes" },
        { name: 'type', placeholder: 'Type', Dropdown: "yes" },
        // { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
        // { name: 'end_date', placeholder: 'End Date', DateDropdown: "yes" },

    ];
    const handleDelete = (category) => {
        setCustomerId(category.id);
        setShowConfirmModal(true);
    }
    const onDelete = async () => {
        setLoading(true);
        try {
            const response = await CategoryService.delete(customerId);
            if (response?.status === 200) {
                toast.success(response?.data?.message || "Category deleted successfully");
                setShowConfirmModal(false);
                fetchCategories();
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || "Error in deleting category");
            console.error("Error in deleting category", error);
        } finally {
            setLoading(false);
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
                                title="Categories"
                                user={user}
                                module="category"
                                buttons={[
                                    {
                                        label: "Create",
                                        to: "/categories/create",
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
                                                            <option value="100">100 per page</option>
                                                        </select>
                                                    </form>
                                                </div>
                                                <div className="col-auto">
                                                    {/* Use the Filters component here */}
                                                    <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={CategoryService.getCategoryFilter} />
                                                </div>
                                            </div>
                                        </div>
                                        {/* Common Table component*/}
                                        <CommonTable
                                            loading={loading}
                                            rows={rows}
                                            columns={columns}
                                            selectedRows={selectedRows}
                                            setSelectedRows={setSelectedRows}
                                            basePath="categories"
                                            showLimitedOptions={true}
                                            offset={offset}
                                            showCheckboxes={false}
                                            handleDelete={handleDelete}
                                            superAdmin={superAdmin}
                                            statusOptions={activeInactiveStatusOptions}
                                        />
                                        {/* Pagination Component */}
                                        <Pagination
                                            currentPage={currentPage}
                                            totalPages={totalPages}
                                            setCurrentPage={setCurrentPage}
                                        />

                                        {/* Confirmation Modal */}
                                        {showConfirmModal && (
                                            <ConfirmModal
                                                heading="Delete Category"
                                                content="Are you sure you want to delete this category?"
                                                onConfirm={onDelete}
                                                onCancel={() => setShowConfirmModal(false)}
                                                id={customerId}
                                                show={showConfirmModal}
                                                type={"category"}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListCategory;