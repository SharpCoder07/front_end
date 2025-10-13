import AsyncSelect from 'react-select/async';
import { BsFunnel } from 'react-icons/bs';
import { MdClose } from 'react-icons/md';
import DateRange from '../../../components/DateRange'; // adjust path as needed

const DashboardFilterBar = ({
    isSuperAdmin,
    dateRange,
    setDateRange,
    fetchUsersList,
    handleUserChange,
    showFilters,
    setShowFilters,
    handleResetDateRange,
}) => {
    return (
        <div className="row align-items-center justify-content-between">
            {/* Date Range Picker */}
            <div className="col-12 col-md-4 mb-2">
                <div className="d-flex align-items-center">
                    <label className="me-2 mb-0 fw-bold text-secondary">Duration</label>
                    <DateRange value={dateRange} onDateChange={setDateRange} />
                    {dateRange?.startDate && dateRange?.endDate && (
                        <MdClose
                            size={22}
                            className="text-danger ms-2 custom-cursor-pointer"
                            title="Reset Date Range"
                            onClick={handleResetDateRange}
                        />
                    )}
                </div>
            </div>

            {/* User Select - show only if SuperAdmin */}
            {isSuperAdmin && (
                <div className="col-12 col-md-3 mb-2">
                    <AsyncSelect
                        cacheOptions
                        loadOptions={fetchUsersList}
                        defaultOptions
                        onChange={handleUserChange}
                        placeholder="Select a user"
                    />
                </div>
            )}

            {/* Empty space or other filters */}
            <div className="col-12 col-md-3 mb-2"></div>

            {/* More Filters Button */}
            <div className="col-12 col-md-2 mb-2 text-md-end">
                <button
                    type="button"
                    className="btn btn-outline-primary w-100 w-md-auto btm-sm"
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <BsFunnel className="me-1" /> More Filters
                </button>
            </div>
        </div>
    );
};

export default DashboardFilterBar;
