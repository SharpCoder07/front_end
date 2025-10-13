import React, { useEffect, useState, useMemo } from 'react';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import AppHeader from '../../components/AppHeader';
import Loader from '../../components/Loader';

import UsersService from '../../services/UsersService';
import useUserDashboardActions from './hooks/useUserDashboardActions';
import { useSidebar } from '../../contexts/SidebarContext';
import { hasModuleAccess } from '../../utils/UserAccess';
import DashboardFilterBar from './components/DashboardFilterBar';

const UserDashboard = () => {
    const { data, loading, fetchUserDashboardData } = useUserDashboardActions();
    const { showFullSidebar } = useSidebar();

    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const [user, setUser] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState('');


    const isSuperAdmin = user?.is_super_admin;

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
            id: selectedUserId ?? '',
            filter: {
                startDate: dateRange.startDate || '',
                endDate: dateRange.endDate || '',
            },
        };
        fetchUserDashboardData(params);
    }, [dateRange, fetchUserDashboardData, selectedUserId]);

    const handleUserData = (user) => {
        setUser(user);
    };

    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
    };

    const handleOnChange = (selectedOption) => {
        if (selectedOption) {
            setSelectedUserId(selectedOption.value);
        } else {
            setSelectedUserId('');
        }
    };

    const labelOptions = useMemo(() => [
        { label: 'won', value: 'text-success', badgeClass: 'badge bg-success' },
        { label: 'loss', value: 'text-danger', badgeClass: 'badge bg-danger' },
    ], []);

    const dashboardData = useMemo(() => [
        {
            title: 'Leads Created By You',
            value: data?.userDashboard?.leadsCreatedByYou || 0,
            icon: 'bi-briefcase',
            color: 'success',
            module: 'lead',
            status: {
                won: data?.userDashboard?.wonLeadsCreatedByUser,
                loss: data?.userDashboard?.lostLeadsCreatedByUser,
            },
        },
        {
            title: 'Leads Assigned To You',
            value: data?.userDashboard?.leadsAssignedToYou || 0,
            icon: 'bi-briefcase',
            color: 'success',
            module: 'lead',
            status: {
                won: data?.userDashboard?.wonLeadsAssignedToUser,
                loss: data?.userDashboard?.lostLeadsAssignedToUser,
            },
        },
        {
            title: 'Leads Assigned By You',
            value: data?.userDashboard?.leadsAssignedByYou || 0,
            icon: 'bi-graph-up',
            color: 'info',
            module: 'lead',
            status: {
                won: data?.userDashboard?.wonLeadsAssignedByUser,
                loss: data?.userDashboard?.lostLeadsAssignedByUser,
            },
        },
        {
            title: 'Leads FV Assigned To You',
            value: data?.userDashboard?.leadFVAssignedToYou || 0,
            icon: 'bi-graph-up',
            color: 'info',
            module: 'lead',
            status: {
                won: data?.userDashboard?.wonLeadsAssignedByUser,
                loss: data?.userDashboard?.lostLeadsAssignedByUser,
            },
        },
        {
            title: 'Leads FV Assigned By You',
            value: data?.userDashboard?.leadFVAssignedByYou || 0,
            icon: 'bi-graph-up',
            color: 'info',
            module: 'lead',
            status: {
                won: data?.userDashboard?.wonLeadsAssignedByUser,
                loss: data?.userDashboard?.lostLeadsAssignedByUser,
            },
        },
        {
            title: 'Total Customers',
            value: data?.userDashboard?.customersCreatedByYou || 0,
            icon: 'bi-clock',
            color: 'warning',
            module: 'customer',
        },
        {
            title: 'Total Orders',
            value: data?.userDashboard?.customerOrdersCreatedByYou || 0,
            icon: 'bi-clock',
            color: 'warning',
            module: 'customer',
        },
    ], [data]);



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
                                    dateRange={dateRange}
                                    setDateRange={setDateRange}
                                    fetchUsersList={fetchUsersList}
                                    handleUserChange={handleOnChange}
                                    showFilters={showFilters}
                                    setShowFilters={setShowFilters}
                                    handleResetDateRange={handleResetDateRange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="row mt-4">
                        {dashboardData
                            .filter(item => hasModuleAccess(user, item.module))
                            .map((item, index) => (
                                <div key={index} className="col-12 col-lg-6 col-xl-3">
                                    <div className="card">
                                        <div className="card-body">
                                            {/* Title and Value */}
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <div>
                                                    <h6 className="text-uppercase text-body-secondary mb-1">{item.title}</h6>
                                                    <h3 className="mb-0">{item.value}</h3>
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
                    {loading && (
                        <Loader />
                    )}
                </div>
            </div>
        </>
    )
}

export default UserDashboard