import AsyncSelect from 'react-select/async';
import { BsFunnel } from 'react-icons/bs';
import { MdClose } from 'react-icons/md';
import DateRange from '../../../components/DateRange';

const DashboardFilterBar = ({
    isSuperAdmin,
    filters,
    updateFilter,
    applyDateRange,
    fetchUsersList,
    fetchModuleOptions,
    setShowFilters,
    showFilters,
    loggedInUser,
}) => {
    const userInitial = loggedInUser?.name?.charAt(0)?.toUpperCase() || 'U';
    const userFirstName = loggedInUser?.name?.split(' ')[0] || 'User';

    const handleDateChange = (range) => {
        applyDateRange(range.startDate, range.endDate);
    };

    const handleResetDateRange = () => {
        applyDateRange(filters.dateRange.startDate = null, filters.dateRange.endDate = null);
    };

    const handleUserChange = (selectedOption) => {
        updateFilter("selectedUserId", selectedOption ? selectedOption.value : "");
    };

    const handleModuleChange = (selectedOption) => {
        updateFilter("selectedModule", selectedOption ? selectedOption.value : "");
    };

    return (
        <div className="py-2">
            {!isSuperAdmin && (
                <div className="d-flex align-items-center mb-4">
                    <div
                        className="rounded-circle bg-primary text-white fw-bold d-flex align-items-center justify-content-center me-3 shadow-sm"
                        style={{ width: 45, height: 45 }}
                    >
                        {userInitial}
                    </div>
                    <div>
                        <h2 className="mb-0 fw-semibold text-dark">Hi, {userFirstName}</h2>
                        <small className="text-muted">Welcome back to your dashboard 👋</small>
                    </div>
                </div>
            )}

            <div className="row align-items-center g-3">
                {/* Date Range */}
                <div className="col-12 col-md-3">
                    <div className="d-flex align-items-center">
                        <label className="me-2 mb-0 fw-bold text-secondary">Duration</label>
                        <DateRange value={{
                            startDate: filters.startDate,
                            endDate: filters.endDate
                        }} onDateChange={handleDateChange} />
                        {filters.startDate && filters.endDate && (
                            <MdClose
                                size={22}
                                className="text-danger ms-2 custom-cursor-pointer"
                                title="Reset Date Range"
                                onClick={handleResetDateRange}
                            />
                        )}
                    </div>
                </div>

                {/* User Select (only for Super Admin) */}
                {isSuperAdmin && (
                    <div className="col-12 col-md-3">
                        <AsyncSelect
                            cacheOptions
                            loadOptions={fetchUsersList}
                            defaultOptions
                            onChange={handleUserChange}
                            placeholder="Select User"
                            isClearable
                            isSearchable
                            styles={{
                                control: (base) => ({
                                    ...base,
                                    borderRadius: '8px',
                                    minHeight: '40px',
                                }),
                            }}
                        />
                    </div>
                )}

                {/* Module Select */}
                <div className="col-12 col-md-3">
                    <AsyncSelect
                        cacheOptions
                        loadOptions={fetchModuleOptions}
                        defaultOptions
                        onChange={handleModuleChange}
                        placeholder="Start Typing for Module"
                        isClearable
                        isSearchable
                        value={
                            filters.selectedModule
                                ? { value: filters.selectedModule, label: filters.selectedModule }
                                : null
                        }
                        styles={{
                            control: (base) => ({
                                ...base,
                                borderRadius: '8px',
                                minHeight: '40px',
                            }),
                        }}
                    />
                </div>

                {/* More Filters Button */}
                <div className="col-12 col-md-3 text-md-end">
                    <button
                        type="button"
                        className="btn btn-outline-primary w-100 w-md-auto"
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <BsFunnel className="me-1" /> More Filters
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardFilterBar;
