import { useEffect, useState } from "react";
import useVendorFilters from "./hooks/useVendorFilters";
import useVendorActions from "./hooks/useVendorActions";
import UseDebounce from "../../../hooks/UseDebounce";
import SidebarContainer from "../../../components/Sidebars/SidebarContainer";
import { useSidebar } from "../../../contexts/SidebarContext";
import AppHeader from "../../../components/AppHeader";
import PageHeader from "../../../components/PageHeader";
import Pagination from "../../../components/Pagination";
import Filters from "../../../components/Filters";
import { customerStatusOptions } from "../../../utils/OptionUtils";
import DateRange from "../../../components/DateRange";
import { MdClose } from "react-icons/md";
import VendorTable from "./components/VendorTable";
import { type } from "jquery";

const VendorList = () => {

    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const { vendors, currentPage, filtered, pages, vendorsLoading, fetchVendors } = useVendorActions();
    const {
        search,
        setSearch,
        filter,
        setFilter,
        sortBy,
        setSortBy,
        limit,
        setLimit,
        offset,
        setPage,
    } = useVendorFilters(filtered);
    const debouncedSearch = UseDebounce(search, 300);
    const handleUserData = (user) => {
        setUser(user);
    }
    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
    }
    // 🔹 Fetch vendors when filters change
    useEffect(() => {
        fetchVendors({
            search,
            filter,
            sortBy: sortBy.field,
            sortOrder: sortBy.order,
            limit,
            offset,
        });
        const params = {
            limit: limit,
            search: debouncedSearch,
            offset: offset,
            filters: { ...filter },
            sortBy: sortBy.field,
            sortOrder: sortBy.order,
        }        
        if (dateRange.startDate && dateRange.endDate) {
            params.filters["filters[start_date]"] = dateRange.startDate;
            params.filters["filters[end_date]"] = dateRange.endDate;
        } else {
            delete params.filters["filters[start_date]"];
            delete params.filters["filters[end_date]"];
        }
    }, [debouncedSearch, search, filter, sortBy, limit, offset, fetchVendors, dateRange]);
    const columns = [
        { Header: 'Company Id', accessor: 'id', anchor: { type: 'link', basePath: `${window.location.pathname}` }, sortable: true },
        { Header: 'Company', accessor: 'company', freeze: true, anchor: { type: 'link', basePath: `${window.location.pathname}` },  sortable: true },
        { Header: 'Company Type', accessor: 'company_type' },
        { Header: 'Business Type', accessor: 'business_type' },
        { Header: 'Official Phone', accessor: 'official_phone' },
        { Header: 'Official Email', accessor: 'official_email' },
        { Header: 'City', accessor: 'city' },
        { Header: 'State', accessor: 'state' },
        { Header: 'Country', accessor: 'country' },
        { Header: 'Status', accessor: 'status' },
        { Header: 'Created By', accessor: 'createdBy' },
        { Header: 'Created At', accessor: 'createdAt', sortBy: 'createdAt', sortable: true, },
        { Header: 'Action', accessor: 'action', actions : [{ type: 'delete' }, { type: 'edit', path: 'edit' }] },

    ];
    const filterFields = [
        { name: 'company', placeholder: 'Company Name', Dropdown: "yes" },
        { name: 'company_type', placeholder: 'Company Type', Dropdown: "yes" },
        { name: 'gst_no', placeholder: 'GST No', Dropdown: "yes" },
        { name: 'official_phone', placeholder: 'Official Phone No', Dropdown: "yes" },
        { name: 'official_email', placeholder: 'Official Email', Dropdown: "yes" },
        { name: 'website', placeholder: 'Website', Dropdown: "no" },
        { name: 'currency', placeholder: 'Currency', Dropdown: "yes" },
        { name: 'city', placeholder: 'City', Dropdown: "yes" },
        { name: 'industry_type', placeholder: 'Industry Type', Dropdown: "yes" },
        { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
        { name: 'status', placeholder: 'Status', Dropdown: "yes", options: customerStatusOptions },
    ];


    return (
        <>
        <SidebarContainer />
        <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
            <AppHeader userData={handleUserData} />
            <div className="container-fluid">
                <div className="row justify-content-center">
                    <div className="col-12 ">
                        <PageHeader
                            title="Vendors"
                            user={user}
                            module="vendor"
                            buttons={
                                [
                                    {
                                        label: "Create",
                                        to: "create",
                                        className: "btn btn-sm btn-primary me-2"
                                    },
                                ]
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
                                                <label className="me-2 mb-0 fw-bold text-secondary">Range </label>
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
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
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
                                                    value={limit}
                                                    onChange={(e) => setLimit(Number(e.target.value))}
                                                >
                                                    <option value="20">20 per page</option>
                                                    <option value="40">40 per page</option>
                                                    <option value="60">60 per page</option>
                                                    <option value="100">100 per page</option>
                                                </select>
                                            </form>
                                            </div>
                                            <div className="col-auto">
                                            <Filters filterFields={filterFields} onApplyFilters={setFilter} getFilterService={vendors} />
                                            </div>
                                            <div className="col-auto me-n3 position-relative">
                                            {/* <ColumnSelector
                                                visibleColumns={visibleColumns}
                                                setVisibleColumns={setVisibleColumns}
                                            /> */}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="table-responsive">
                                    {
                                        vendorsLoading ? (
                                            <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                                                <div className="spinner-border text-primary" role="status">
                                                    <span className="visually-hidden">Loading...</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <VendorTable data={vendors} columns={columns} onSort={(field) => setSortBy((prev) => ({
                                                field,
                                                order: prev.order === 'ASC' ? 'DESC' : 'ASC'
                                            }))} />
                                        )
                                    }
                                    </div>  
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={pages}
                                        setCurrentPage={setPage}
                                    />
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

export default VendorList;
