import React, { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import AppHeader from '../../components/AppHeader';
import Loader from '../../components/Loader';
import { Link } from 'react-router-dom';
import { CHART_TIMEFRAME_OPTIONS, CHART_TYPES_OPTIONS, MONTHS } from '../../utils/OptionUtils';
import { FaCloudDownloadAlt } from "react-icons/fa";

import UsersService from '../../services/UsersService';
import useUserDashboardActions from './hooks/useUserDashboardActions';
import { useSidebar } from '../../contexts/SidebarContext';
import { hasModuleAccess } from '../../utils/UserAccess';
import DashboardFilterBar from './components/DashboardFilterBar';
import DashboardFilter from './components/DashboardFilters';
import ModulesService from '../../services/ModuleService';
import { DASHBOARD_CARDS } from './constant/DashboardCardsConstant';
import { useUserFilters } from './hooks/useUserFilters';
import CommonChart from './components/charts/CommonChart';
import Dropdown from '../../components/Dropdown';

const UserDashboard = () => {
    const { data, loading, fetchUserDashboardData } = useUserDashboardActions();
    const chartRef = useRef(null);
    const { showFullSidebar } = useSidebar();
    const { filters, setFilters, setShowFilters, showFilters, updateFilter, applyDateRange, resetFilters } = useUserFilters();
    const [user, setUser] = useState(null);
    const [selectedModule, setSelectedModule] = useState('');
    const [moduleOptions, setModuleOptions] = useState([]);

    const isSuperAdmin = user?.is_super_admin;

    const currentYear = new Date().getFullYear();
    const minYear = 2020;
    const maxYear = currentYear;
    const YEARS = Array.from(
        { length: maxYear - minYear + 1 },
        (_, i) => minYear + i
    ).reverse();

    const dashboardData = useMemo(() => DASHBOARD_CARDS(data?.userDashboard, filters), [data?.userDashboard, filters]);

    const fetchUsersList = useCallback(async (inputValue) => {
        if (!isSuperAdmin) return [];
        try {
            const response = await UsersService.list(inputValue);
            if (response.status === 200) {
                return response.data.data.map((res) => ({
                    value: res.id,
                    label: res.name,
                }));
            }
        } catch (error) {
            console.error('Error fetching user list:', error);
            return [];
        }
    }, [isSuperAdmin]);

    const fetchModuleOptions = useCallback(async (inputValue) => {
        try {
            const response = await ModulesService.list(inputValue);
            if (response.status === 200) {
                const modules = response?.data?.data.filter((res) => hasModuleAccess(user, res.name)).map((res) => ({
                    value: res.name,
                    label: res.label,
                }));
                if (modules.length > 0) {
                    setModuleOptions(modules);

                    setSelectedModule((prev) => {
                        // ✅ Super Admin → Prefer 'lead', fallback to first available
                        if (isSuperAdmin) {
                            const leadExists = modules.some((m) => m.value === 'lead');
                            return 'lead' && leadExists ? 'lead' : modules[0].value;
                        }
                        // ✅ Normal user → pick first module if not already selected
                        return prev || modules[0].value;
                    });
                } else {
                    setModuleOptions([]);
                    setSelectedModule('');
                }
                return modules;
            }
        } catch (error) {
            console.error('Error fetching module list:', error);
            return [];
        }
    }, [isSuperAdmin, user]);

    useEffect(() => {
        fetchModuleOptions('');
    }, [fetchModuleOptions]);

    useEffect(() => {
        const params = {
            id: filters?.selectedUserId ?? '',
            filter: {
                startDate: filters?.dateRange?.startDate || '',
                endDate: filters?.dateRange?.endDate || '',
                assignedTo: filters?.actionRole === "assignedTo" ? "assignedTo" : "",
                assignedBy: filters?.actionRole === "assignedBy" ? "assignedBy" : "",
                module: filters?.selectedModule || '',
                year: filters?.year || '',
                month: filters?.month || '',
                chartFrame: filters?.chartFrame || '',
            },
        };
        const timer = setTimeout(() => {
            fetchUserDashboardData(params);
        }, 300);

        return () => clearTimeout(timer);
    }, [fetchUserDashboardData, filters]);

    const handleUserData = (user) => {
        setUser(user);
    };

    const handleReset = () => {
        resetFilters();
    };

    const handleApplyFilters = (data) => {
        updateFilter("selectedUserId", data?.userId);
        updateFilter("actionRole", data?.actionRole);
    };

    const labelOptions = useMemo(() => [
        { label: 'won', value: 'text-success', badgeClass: 'badge bg-success' },
        { label: 'loss', value: 'text-danger', badgeClass: 'badge bg-danger' },
        { label: 'active', value: 'text-success', badgeClass: 'badge bg-success' },
        { label: 'open', value: 'text-danger', badgeClass: 'badge bg-danger' },
        { label: 'closed', value: 'text-success', badgeClass: 'badge bg-success' },
    ], []);


    const handleModuleChange = (value) => {
        const selectedValue = value?.value || value || '';
        if (!selectedValue) {
            if (isSuperAdmin) {
                const leadExists = moduleOptions.some((m) => m.value === 'lead');
                setSelectedModule(leadExists ? 'lead' : moduleOptions[0]?.value || '');
                // setFilters((prev) => ({ ...prev, selectedModule: leadExists ? 'lead' : moduleOptions[0]?.value || '' }));
            } else {
                setSelectedModule(moduleOptions[0]?.value || '');
                // setFilters((prev) => ({ ...prev, selectedModule: moduleOptions[0]?.value || '' }) );
            }
        } else {
            setSelectedModule(selectedValue);
            // setFilters((prev) => ({ ...prev, selectedModule: selectedValue }) );
        }
    };

    const handleDownload = () => {
        const chart = chartRef.current;
        const timestamp = new Date().toISOString().replace(/[-:.]/g, ''); // Creates a timestamp without dashes, colons, or periods
        if (!chart) return;
        const base64Image = chart.toBase64Image();
        const link = document.createElement('a');
        link.href = base64Image;
        link.download = `${dashboardData?.title || 'chart'}_${timestamp}.png`;
        link.click();
    };


    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row mt-4">
                        <div className="col-12">
                            <div className="p-3 rounded bg-white shadow-sm">
                                <DashboardFilterBar
                                    isSuperAdmin={isSuperAdmin}
                                    applyDateRange={applyDateRange}
                                    updateFilter={updateFilter}
                                    filters={filters}
                                    fetchUsersList={fetchUsersList}
                                    fetchModuleOptions={fetchModuleOptions}
                                    moduleOptions={moduleOptions}
                                    handleModuleChange={handleModuleChange}
                                    showFilters={showFilters}
                                    setShowFilters={setShowFilters}
                                    handleResetDateRange={handleReset}
                                    setFilters={setFilters}
                                    resetFilters={resetFilters}
                                    loggedInUser={user}
                                />
                            </div>
                        </div>
                    </div>
                    {loading ? (
                        <Loader />
                    ) : (
                        <>
                            <div className="row mt-4">
                                {dashboardData
                                    .filter(item => hasModuleAccess(user, item.module))
                                    // .filter(item => !selectedModule || item.module === selectedModule)
                                    .map((item, index) => (
                                        <div key={index} className="col-12 col-lg-6 col-xl-3">
                                            <div className="card">
                                                <div className="card-body">
                                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                                        <div>
                                                            <h6 className="text-uppercase text-body-secondary mb-1">{item.title}</h6>
                                                            <Link to={item.link} className="text-decoration-none">
                                                                <h3 className="mb-0">{item.value}</h3>
                                                            </Link>
                                                        </div>
                                                        <i className={`bi ${item.icon} text-${item.color} fs-1`}></i>
                                                    </div>

                                                    {item.status && (
                                                        <div className="row text-center pt-2">
                                                            {Object.entries(item.status).map(([label, count], i) => (
                                                                <div key={i} className={`col ${i > 0 ? 'border-start' : ''}`}>
                                                                    <h6 className="text-uppercase text-body-secondary mb-1">{label}</h6>
                                                                    <div className={`${labelOptions.find(option => option.label === label)?.value} fw-bold`} data-count={item.status[label]}>
                                                                        {count}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>

                            <div className="row mt-1">
                                {dashboardData
                                    .filter(item => hasModuleAccess(user, item.module))
                                    .filter(item => !selectedModule || item.module === selectedModule)
                                    .map((item, index) => (
                                        <div key={index} className="col-12 col-lg-12 col-xl-12 mb-4">
                                            <div
                                                className="p-4 rounded-4 bg-white shadow-lg border-0 position-relative hover-card"
                                                style={{
                                                    transition: "all 0.3s ease",
                                                    minHeight: "420px",
                                                }}
                                            >
                                                <div className="mb-3">
                                                    {/* Title Row */}
                                                    <div className="mb-2">
                                                        <h5 className="fw-bold text-secondary m-0">{item.title}</h5>
                                                    </div>

                                                    {/* Dropdowns Row */}
                                                    <div className="d-flex flex-wrap justify-content-end align-items-center gap-2">
                                                        <div>
                                                            <button className="btn btn-sm btn-outline-secondary me-2 rounded" onClick={handleDownload} title="Download Chart">
                                                                <FaCloudDownloadAlt size={20} />
                                                            </button>
                                                        </div>
                                                        <Dropdown
                                                            name="year"
                                                            value={filters.year}
                                                            options={YEARS.map((year) => ({ label: year, value: year }))}
                                                            width="100px"
                                                            onChange={(val) => updateFilter("year", parseInt(val, 10))}
                                                        />

                                                        <Dropdown
                                                            name="chartFrame"
                                                            value={filters?.chartFrame}
                                                            options={CHART_TIMEFRAME_OPTIONS.map((m) => ({ label: m.label, value: m.value }))}
                                                            width="140px"
                                                            onChange={(val) => updateFilter("chartFrame", val)}
                                                        />
                                                        {filters.chartFrame === 'weekly' && (
                                                            <Dropdown
                                                                name="month"
                                                                value={filters.month}
                                                                options={MONTHS.map((m) => ({ label: m.label, value: m.value }))}
                                                                width="100px"
                                                                onChange={(val) => updateFilter("month", parseInt(val, 10))}
                                                            />
                                                        )}
                                                        <Dropdown
                                                            name="chartType"
                                                            value={filters.chartType}
                                                            options={CHART_TYPES_OPTIONS.map((m) => ({ label: m.label, value: m.value }))}
                                                            width="140px"
                                                            onChange={(val) => updateFilter("chartType", val)}
                                                        />
                                                    </div>
                                                </div>

                                                {/* Chart */}
                                                <div className="p-2">
                                                    <CommonChart
                                                        chartType={item.charts?.monthWise?.type}
                                                        chartData={item.charts?.monthWise}
                                                        title={`${item.title} - ${filters.year} ${filters.chartFrame === "weekly" && filters.month
                                                            ? `(${MONTHS.find(m => m.value === Number(filters.month))?.label || ""})`
                                                            : ""
                                                            }`}

                                                        chartRef={chartRef}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>

                            <div className="row mt-1">
                                {dashboardData
                                    .filter(item => hasModuleAccess(user, item.module))
                                    .filter(item => !selectedModule || item.module === selectedModule)
                                    .map((item, index) => (
                                        <div key={index} className="col-12 col-lg-12 col-xl-12 mb-4">
                                            <div
                                                className="p-4 rounded-4 bg-white shadow-lg border-0 position-relative hover-card"
                                                style={{
                                                    transition: "all 0.3s ease",
                                                    minHeight: "420px",
                                                }}
                                            >
                                                <div className="mb-3">
                                                    {/* Title Row */}
                                                    <div className="mb-2">
                                                        <h5 className="fw-bold text-secondary m-0">{item.title}</h5>
                                                    </div>
                                                    <div className="d-flex justify-content-center align-items-center flex-grow-1 p-2">
                                                         <div className="w-100" style={{ maxWidth: "500px", aspectRatio: "1 / 1" }}>
                                                            <CommonChart
                                                                chartType={item.charts?.pieChart?.type}
                                                                chartData={item.charts?.pieChart}
                                                                title={`${item.title} - ${filters.year} ${filters.chartFrame === "weekly" && filters.month
                                                                    ? `(${MONTHS.find(m => m.value === Number(filters.month))?.label || ""})`
                                                                    : ""
                                                                    }`}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </>
                    )}

                    {showFilters &&
                        <DashboardFilter
                            onFilterChange={handleApplyFilters}
                            handleReset={handleReset}
                            show={showFilters}
                            setFilters={setFilters}
                            handleClose={() => setShowFilters(false)}
                        />
                    }

                </div>
            </div>
        </>
    )
}

export default UserDashboard