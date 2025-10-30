import React, { useEffect, useState, useMemo, useCallback } from 'react';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import AppHeader from '../../components/AppHeader';
import Loader from '../../components/Loader';
import { Link } from 'react-router-dom';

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

const UserDashboard = () => {
    const { data, loading, fetchUserDashboardData } = useUserDashboardActions();
    const { showFullSidebar } = useSidebar();
    const { filters, setFilters, setShowFilters, showFilters, updateFilter, applyDateRange, resetFilters } = useUserFilters();
    const [user, setUser] = useState(null);
    const [selectedModule, setSelectedModule] = useState('');

    const isSuperAdmin = user?.is_super_admin;
    const dashboardData = useMemo(() => DASHBOARD_CARDS(data?.userDashboard, filters.selectedUserId), [data?.userDashboard, filters.selectedUserId]);

    const fetchUsersList = async (inputValue) => {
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
    };
    useEffect(() => {
        const params = {
            id: filters?.selectedUserId ?? '',
            filter: {
                startDate: filters?.dateRange?.startDate || '',
                endDate: filters?.dateRange?.endDate || '',
                assignedTo: filters?.actionRole === "assignedTo" ? "assignedTo" : "",
                assignedBy: filters?.actionRole === "assignedBy" ? "assignedBy" : "",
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

    const fetchAllModuleData = useCallback(async (inputValue) => {
        try {
            const response = await ModulesService.list(inputValue);
            if (response.status === 200) {
                return response.data.data.filter((res) => hasModuleAccess(user, res.name)).map((res) => ({
                    value: res.name,
                    label: res.label,
                }));
            }
        } catch (error) {
            console.error('Error fetching module list:', error);
            return [];
        }
    }, [user]);

    useEffect(() => {
        fetchAllModuleData();
    }, [fetchAllModuleData]);

    const handleModuleChange = (value) => {
        const selectedValue = value?.value || '';
        setSelectedModule(selectedValue);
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
                                    handleModuleChange={handleModuleChange}
                                    showFilters={showFilters}
                                    setShowFilters={setShowFilters}
                                    handleResetDateRange={handleReset}
                                    setFilters={setFilters}
                                    resetFilters={resetFilters}
                                    loggedInUser={user}
                                    fetchModuleOptions={fetchAllModuleData}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="row mt-4">
                        {dashboardData
                            .filter(item => hasModuleAccess(user, item.module))
                            .filter(item => !selectedModule || item.module === selectedModule)
                            .map((item, index) => (
                                <div key={index} className="col-12 col-lg-6 col-xl-3" >
                                    <div className="card">
                                        <div className="card-body">
                                            {/* Title and Value */}
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <div>
                                                    <h6 className="text-uppercase text-body-secondary mb-1">{item.title}</h6>
                                                    <Link to={item.link} className="text-decoration-none"><h3 className="mb-0">{item.value}</h3></Link>
                                                </div>
                                                <i className={`bi ${item.icon} text-${item.color} fs-1`}></i>
                                            </div>

                                            {/* Optional status */}
                                            {item.status && (
                                                <div className="row text-center pt-2">
                                                    {Object.entries(item.status).map(([label, count], i) => (
                                                        <div key={i} className={`col ${i > 0 ? 'border-start' : ''}`}>
                                                            <h6 className="text-uppercase text-body-secondary mb-1">{label}</h6>
                                                            <div className={`${labelOptions.find(option => option.label === label)?.value} fw-bold`} data-count={item.status[label]}>{count}</div>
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
                                <div key={index} className="col-12 col-lg-6 col-xl-6 mb-4">
                                    <div className="p-3 rounded bg-white shadow-sm">
                                         <CommonChart chartType={item.charts?.weekWise?.type} chartData={item.charts?.weekWise} title={item.title} />
                                    </div>
                                </div>
                            ))}
                     </div>

                     <div className="row mt-1">
                        {dashboardData
                            .filter(item => hasModuleAccess(user, item.module))
                            .filter(item => !selectedModule || item.module === selectedModule)
                            .map((item, index) => (
                                <div key={index} className="col-12 col-lg-6 col-xl-6 mb-4">
                                    <div className="p-3 rounded bg-white shadow-sm">
                                         <CommonChart chartType={item.charts?.monthWise?.type} chartData={item.charts?.monthWise} title={item.title} />
                                    </div>
                                </div>
                            ))}
                     </div>


                    {showFilters &&
                        <DashboardFilter
                            onFilterChange={handleApplyFilters}
                            handleReset={handleReset}
                            show={showFilters}
                            setFilters={setFilters}
                            handleClose={() => setShowFilters(false)}
                        />
                    }
                    {loading && (
                        <Loader />
                    )}
                </div>
            </div>
        </>
    )
}

export default UserDashboard