import { useEffect, useState } from "react";
import useVendorFilters from "./hooks/useVendorFilters";
import useVendorActions from "./hooks/useVendorActions";
import UseDebounce from "../../../hooks/UseDebounce";
import SidebarContainer from "../../../components/Sidebars/SidebarContainer";
import { useSidebar } from "../../../contexts/SidebarContext";
import AppHeader from "../../../components/AppHeader";
import PageHeader from "../../../components/PageHeader";
import Pagination from "../../../components/Pagination";
import DateRange from "../../../components/DateRange";
import { MdClose } from "react-icons/md";
import VendorTable from "./components/VendorTable";
import { columns, filterFields } from "./utils/FieldsUtility";
import VendorFilter from "./components/VendorFilter";

const VendorList = () => {

    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const { vendors, currentPage, filtered, pages, vendorsLoading, fetchVendors, fetchVendorFieldValues } = useVendorActions();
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
        const params = {
            limit: limit,
            search: debouncedSearch,
            offset: offset,
            filter: { ...filter },
            sortBy: sortBy.field,
            sortOrder: sortBy.order,
        } 
       
        if (dateRange.startDate && dateRange.endDate) {
            params.filter["filters[start_date]"] = dateRange.startDate;
            params.filter["filters[end_date]"] = dateRange.endDate;
        } else {
            delete params.filter["filters[start_date]"];
            delete params.filter["filters[end_date]"];
        }
        fetchVendors(params);
        console.log(filter);

    }, [debouncedSearch, search, filter, sortBy, limit, offset, fetchVendors, dateRange]);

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
                                                <VendorFilter
                                                    setFilters={setFilter}
                                                    fields={filterFields}
                                                    fetchVendorFieldValues={fetchVendorFieldValues}
                                                />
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
