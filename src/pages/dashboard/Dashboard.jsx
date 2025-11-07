import { useEffect, useState } from 'react';
import AppHeader from '../../components/AppHeader'
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import useDashboardActions from './hooks/useDashboardActions';
import DateRange from '../../components/DateRange';
import { MdClose } from 'react-icons/md';
import { BsFunnel } from "react-icons/bs";
import DashboardFilter from './components/DashboardFilters';
import ModulesService from '../../services/ModuleService';
import { toast } from 'react-toastify';
import { Pie } from 'react-chartjs-2';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import LeadStatusVsSourceChart from './components/charts/LeadSourceStatusChart';
import LeadVsCustomer from './components/charts/LeadVsCustomer';
import LeadLineChart from './components/charts/LeadLineChart';
import CustomerOrderPieChart from './components/charts/CustomerOrderPieChart';
import Loader from '../../components/Loader';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export default function Dashboard() {
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const { data, fetchDashboardData, onFilterSubmit, loading } = useDashboardActions();
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const [showFilters, setShowFilters] = useState(false);
    const [moduleOptions, setModuleOptions] = useState([]);
    const [weeklyLeadChartData, setWeeklyLeadChartData] = useState(null);
    const [weeklyCustomerChartData, setWeeklyCustomerChartData] = useState(null);

    useEffect(() => {
        fetchDashboardData();
    }, [fetchDashboardData]);

     useEffect(() => {
    if (data?.dashboard) {
      setWeeklyLeadChartData(data.dashboard.weeklyLeadChartData || []);
      setWeeklyCustomerChartData(data.dashboard.weeklyCustomerChartData || []);
    }
  }, [data?.dashboard]);

    const handleUserData = (user) => {
        setUser(user);
    }
    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
        onFilterSubmit({}); // Reset filters in the dashboard
        fetchDashboardData(); // Refetch data without date filters
    }

    const handleFilterChange = (filters) => {
        onFilterSubmit(filters);
    }

    const fetchAllModuleData = async () => {
        try {
            const response = await ModulesService.list();
            if (response.status === 200) {
                const modules = response?.data?.data.map(mod => ({ value: mod.label, label: mod.label }));
                setModuleOptions(modules);
            }
        } catch (error) {
            console.error("Error fetching module data:", error);
            toast.error(error?.response?.data?.message || "Failed to fetch modules");
        }
    }
    useEffect(() => {
        fetchAllModuleData();
    }, []);

    useEffect(() => {
        if (dateRange.startDate && dateRange.endDate) {
            onFilterSubmit({ startDate: dateRange.startDate, endDate: dateRange.endDate });
        }
    }, [dateRange, onFilterSubmit]);

    const leadSourcesData = {
        labels: ['Website', 'Referral', 'Social Media', 'Cold Call'],
        datasets: [
            {
                label: 'Lead Sources',
                data: [40, 25, 20, 15],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 1
            }
        ],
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

                                    {/* More Filters Button */}
                                    <div className="col-12 col-md-2 mb-2 text-md-end">
                                        <button className="btn btn-outline-primary w-100 w-md-auto btm-sm"
                                        // onClick={() => setShowFilters(!showFilters)}
                                        >
                                            <BsFunnel className="me-1" /> More Filters
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-12 col-lg-6 col-xl">
                            <div className="card">
                                <div className="card-body">
                                    {/* Total Verified Profilings */}
                                    <div className="row align-items-center gx-0 mb-3">
                                        <div className="col">
                                            <h6 className="text-uppercase text-body-secondary mb-2">
                                                Verified Profilings
                                            </h6>
                                            <span className="h2 mb-0">
                                                {data?.dashboard?.totalVerifiedData || 0}
                                            </span>
                                        </div>
                                        <div className="col-auto">
                                            <span className="h2 fe fe-dollar-sign text-body-secondary mb-0"></span>
                                        </div>
                                    </div>

                                    {/* Email and Phone Verified (or replace with your actual fields) */}
                                    <div className="row text-center">
                                        <div className="col">
                                            <h6 className="text-uppercase text-body-secondary mb-1">
                                                Email Verified
                                            </h6>
                                            <span className="h4 text-info">
                                                {data?.dashboard?.emailVerified || 0}
                                            </span>
                                        </div>
                                        <div className="col border-start">
                                            <h6 className="text-uppercase text-body-secondary mb-1">
                                                Phone Verified
                                            </h6>
                                            <span className="h4 text-warning">
                                                {data?.dashboard?.phoneVerified || 0}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-lg-6 col-xl">
                            <div className="card">
                                <div className="card-body">
                                    {/* Total Leads */}
                                    <div className="row align-items-center gx-0 mb-3">
                                        <div className="col">
                                            <h6 className="text-uppercase text-body-secondary mb-2">
                                                Total Leads
                                            </h6>
                                            <span className="h2 mb-0">
                                                {data?.dashboard?.totalLeads || 0}
                                            </span>
                                        </div>
                                        <div className="col-auto">
                                            <span className="h2 fe  fe-bar-chart text-body-secondary mb-0"></span>
                                        </div>
                                    </div>

                                    {/* Won and Loss - Side by Side */}
                                    <div className="row text-center">
                                        <div className="col">
                                            <h6 className="text-uppercase text-body-secondary mb-1">
                                                Won
                                            </h6>
                                            <span className="h4 text-success">
                                                {data?.dashboard?.leadsWon || 0}
                                            </span>
                                        </div>
                                        <div className="col border-start">
                                            <h6 className="text-uppercase text-body-secondary mb-1">
                                                Loss
                                            </h6>
                                            <span className="h4 text-danger">
                                                {data?.dashboard?.leadsLost || 0}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-lg-6 col-xl">
                            <div className="card">
                                <div className="card-body">
                                    {/* Total Vendors */}
                                    <div className="row align-items-center gx-0 mb-3">
                                        <div className="col">
                                            <h6 className="text-uppercase text-body-secondary mb-2">
                                                Total Vendors
                                            </h6>
                                            <span className="h2 mb-0">
                                                {data?.dashboard?.totalVendors || 0}
                                            </span>
                                        </div>
                                        {/* <div className="col-auto">
                                            <div className="chart chart-sparkline">
                                                <canvas className="chart-canvas" id="sparklineChart"></canvas>
                                            </div>
                                        </div> */}
                                        <div className="col-auto">
                                            <span className="h2 fe fe-users text-body-secondary mb-0"></span>
                                        </div>
                                    </div>

                                    {/* Active and Inactive Vendors */}
                                    <div className="row text-center">
                                        <div className="col">
                                            <h6 className="text-uppercase text-body-secondary mb-1">
                                                Active
                                            </h6>
                                            <span className="h4 text-success">
                                                {data?.dashboard?.activeVendors || 0}
                                            </span>
                                        </div>
                                        <div className="col border-start">
                                            <h6 className="text-uppercase text-body-secondary mb-1">
                                                Inactive
                                            </h6>
                                            <span className="h4 text-danger">
                                                {data?.dashboard?.inactiveVendors || 0}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-lg-6 col-xl">
                            <div className="card">
                                <div className="card-body">
                                    {/* Total Customers */}
                                    <div className="row align-items-center gx-0 mb-3">
                                        <div className="col">
                                            <h6 className="text-uppercase text-body-secondary mb-2">
                                                Total Customers
                                            </h6>
                                            <span className="h2 mb-0">
                                                {data?.dashboard?.totalCustomers || 0}
                                            </span>
                                        </div>
                                        <div className="col-auto">
                                            <span className="h2 fe fe-users text-body-secondary mb-0"></span>
                                        </div>
                                    </div>

                                    {/* New and Returning Customers */}
                                    <div className="row text-center">
                                        <div className="col">
                                            <h6 className="text-uppercase text-body-secondary mb-1">
                                                New
                                            </h6>
                                            <span className="h4 text-primary">
                                                {data?.dashboard?.newCustomers || 0}
                                            </span>
                                        </div>
                                        <div className="col border-start">
                                            <h6 className="text-uppercase text-body-secondary mb-1">
                                                Returning
                                            </h6>
                                            <span className="h4 text-warning">
                                                {data?.dashboard?.returningCustomers || 0}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Charts Row */}
                    <div className="row mb-2">
                        <div className="col-xl-6 mb-2">
                            <div className="card shadow-sm">
                                <div className="card-header">Leads Overview</div>
                                <div className="card-body">
                                    <LeadLineChart weeklyLeadChartData={weeklyLeadChartData} />
                                </div>
                            </div>
                        </div>


                        <div className="col-xl-6 mb-4">
                            <div className="card shadow-sm">
                                <div className="card-header">Lead v/s Customer</div>
                                <div className="card-body">
                                   <LeadVsCustomer
                                        weeklyLeadChartData={weeklyLeadChartData}
                                        weeklyCustomerChartData={weeklyCustomerChartData}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Pie Chart for Lead Sources */}
                        <div className="col-xl-6 mb-2">
                            <div className="card">
                                <div className="card-header">Customer Orders</div>
                                <div className="card-body">
                                    <CustomerOrderPieChart data={data?.dashboard?.customerPieChartData} />
                                </div>
                            </div>
                        </div>

                        <div className="col-xl-6 mb-2">
                            <div className="card">
                                <div className="card-header">Lead Status</div>
                                <div className="card-body">
                                    <Pie data={leadSourcesData} height={200} />
                                </div>
                            </div>
                        </div>

                        {/* <div className="col-xl-6 mb-2">
                            <div className="card shadow-sm">
                                <div className="card-header">Sales Overview</div>
                                <div className="card-body">
                                    <Bar data={salesData} height={200} />
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-12 mb-2">
                            <div className="card shadow-sm">
                                <div className="card-header">Sales vs Target</div>
                                <div className="card-body">
                                    <Line data={salesVsTargetData} height={150} />
                                </div>
                            </div>
                        </div> */}
                    </div>

                    <div className="row mb-2">
                        <div className="col-12 mb-2">
                            <div className="card shadow-sm">
                                <div className="card-header">Leads Overview</div>
                                <div className="card-body">
                                    <LeadStatusVsSourceChart
                                        leadStatuses={data?.dashboard?.leadStatuses}
                                        leadCounts={data?.dashboard?.leadCounts}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                   

                    {/* <div className="row">
                        <div className="col-12 col-xl-8">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-header-title">
                                        Conversions
                                    </h4>
                                    <span className="text-body-secondary me-3">
                                        Last year comparision:
                                    </span>
                                    <div className="form-check form-switch">
                                        <input className="form-check-input" type="checkbox" id="cardToggle" data-toggle="chart" data-target="#conversionsChart" data-trigger="change" data-action="add" data-dataset="1" />
                                        <label className="form-check-label" htmlFor="cardToggle"></label>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="chart">
                                        <canvas id="conversionsChart" className="chart-canvas"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-xl-4">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-header-title">
                                        Traffic Channels
                                    </h4>
                                    <ul className="nav nav-tabs nav-tabs-sm card-header-tabs">
                                        <li className="nav-item" data-toggle="chart" data-target="#trafficChart" data-trigger="click" data-action="toggle" data-dataset="0">
                                            <button className="nav-link active" data-bs-toggle="tab">
                                                All
                                            </button >
                                        </li>
                                        <li className="nav-item" data-toggle="chart" data-target="#trafficChart" data-trigger="click" data-action="toggle" data-dataset="1">
                                            <button className="nav-link" data-bs-toggle="tab">
                                                Direct
                                            </button >
                                        </li>
                                    </ul>
                                </div>
                                <div className="card-body">
                                    <div className="chart chart-appended">
                                        <canvas id="trafficChart" className="chart-canvas" data-toggle="legend" data-target="#trafficChartLegend"></canvas>
                                    </div>
                                    <div id="trafficChartLegend" className="chart-legend"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12 col-xl-4">
                            <div className="card card-fill">
                                <div className="card-header">
                                    <h4 className="card-header-title">
                                        Projects
                                    </h4>
                                    <a href="project-overview.html" className="small">View all</a>
                                </div>
                                <div className="card-body">
                                    <div className="list-group list-group-flush my-n3">
                                        <div className="list-group-item">
                                            <div className="row align-items-center">
                                                <div className="col-auto">
                                                    <a href="project-overview.html" className="avatar avatar-4by3">
                                                        <img src="assets/img/avatars/projects/project-1.jpg" alt="..." className="avatar-img rounded" />
                                                    </a>
                                                </div>
                                                <div className="col ms-n2">
                                                    <h4 className="mb-1">
                                                        <a href="project-overview.html">Homepage Redesign</a>
                                                    </h4>
                                                    <p className="card-text small text-body-secondary">
                                                        <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                    </p>
                                                </div>
                                                <div className="col-auto">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <i className="fe fe-more-vertical"></i>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row align-items-center">
                                                <div className="col-auto">
                                                    <a href="project-overview.html" className="avatar avatar-4by3">
                                                        <img src="assets/img/avatars/projects/project-2.jpg" alt="..." className="avatar-img rounded" />
                                                    </a>
                                                </div>
                                                <div className="col ms-n2">
                                                    <h4 className="mb-1">
                                                        <a href="project-overview.html">Travels & Time</a>
                                                    </h4>
                                                    <p className="card-text small text-body-secondary">
                                                        <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                    </p>
                                                </div>
                                                <div className="col-auto">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <i className="fe fe-more-vertical"></i>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row align-items-center">
                                                <div className="col-auto">
                                                    <a href="project-overview.html" className="avatar avatar-4by3">
                                                        <img src="assets/img/avatars/projects/project-3.jpg" alt="..." className="avatar-img rounded" />
                                                    </a>
                                                </div>
                                                <div className="col ms-n2">
                                                    <h4 className="mb-1">
                                                        <a href="project-overview.html">Safari Exploration</a>
                                                    </h4>
                                                    <p className="card-text small text-body-secondary">
                                                        <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                    </p>
                                                </div>
                                                <div className="col-auto">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <i className="fe fe-more-vertical"></i>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row align-items-center">
                                                <div className="col-auto">
                                                    <a href="project-overview.html" className="avatar avatar-4by3">
                                                        <img src="assets/img/avatars/projects/project-5.jpg" alt="..." className="avatar-img rounded" />
                                                    </a>
                                                </div>
                                                <div className="col ms-n2">
                                                    <h4 className="mb-1">
                                                        <a href="project-overview.html">Personal Site</a>
                                                    </h4>
                                                    <p className="card-text small text-body-secondary">
                                                        <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                    </p>
                                                </div>
                                                <div className="col-auto">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <i className="fe fe-more-vertical"></i>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-xl-8">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-header-title">
                                        Sales
                                    </h4>
                                    <ul className="nav nav-tabs nav-tabs-sm card-header-tabs">
                                        <li className="nav-item" data-toggle="chart" data-target="#salesChart" data-trigger="click" data-action="toggle" data-dataset="0">
                                            <button className="nav-link active" data-bs-toggle="tab">
                                                All
                                            </button>
                                        </li>
                                        <li className="nav-item" data-toggle="chart" data-target="#salesChart" data-trigger="click" data-action="toggle" data-dataset="1">
                                            <button className="nav-link" data-bs-toggle="tab">
                                                Direct
                                            </button>
                                        </li>
                                        <li className="nav-item" data-toggle="chart" data-target="#salesChart" data-trigger="click" data-action="toggle" data-dataset="2">
                                            <button className="nav-link" data-bs-toggle="tab">
                                                Organic
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                                <div className="card-body">
                                    <div className="chart">
                                        <canvas id="salesChart" className="chart-canvas"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-header">
                                    <div className="row align-items-center">
                                        <div className="col">
                                            <h4 className="card-header-title">
                                                Goals
                                            </h4>
                                        </div>
                                        <div className="col-auto">
                                            <a href="#!" className="btn btn-sm btn-white">
                                                Export
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="table-responsive mb-0" data-list="{&quot;valueNames&quot;: [&quot;goal-project&quot;, &quot;goal-status&quot;, &quot;goal-progress&quot;, &quot;goal-date&quot;]}">
                                    <table className="table table-sm table-nowrap card-table">
                                        <thead>
                                            <tr>
                                                <th>
                                                    <button className="text-body-secondary list-sort" data-sort="goal-project">
                                                        Goal
                                                    </button >
                                                </th>
                                                <th>
                                                    <button className="text-body-secondary list-sort" data-sort="goal-status">
                                                        Status
                                                    </button >
                                                </th>
                                                <th>
                                                    <button className="text-body-secondary list-sort" data-sort="goal-progress">
                                                        Progress
                                                    </button >
                                                </th>
                                                <th>
                                                    <button className="text-body-secondary list-sort" data-sort="goal-date">
                                                        Due date
                                                    </button >
                                                </th>
                                                <th className="text-end">
                                                    Team
                                                </th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody className="list">
                                            <tr>
                                                <td className="goal-project">
                                                    Update the API
                                                </td>
                                                <td className="goal-status">
                                                    <span className="text-warning">●</span> In progress
                                                </td>
                                                <td className="goal-progress">
                                                    55%
                                                </td>
                                                <td className="goal-date">
                                                    <time dateTime="2018-10-24">07/24/18</time>
                                                </td>
                                                <td className="text-end">
                                                    <div className="avatar-group">
                                                        <a href="profile-posts.html" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                                                            <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="profile-posts.html" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                                                            <img src="assets/img/avatars/profiles/avatar-2.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="profile-posts.html" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Adolfo Hess">
                                                            <img src="assets/img/avatars/profiles/avatar-3.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="profile-posts.html" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Daniela Dewitt">
                                                            <img src="assets/img/avatars/profiles/avatar-4.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                    </div>
                                                </td>
                                                <td className="text-end">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <i className="fe fe-more-vertical"></i>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="goal-project">
                                                    Release v1.2-Beta
                                                </td>
                                                <td className="goal-status">
                                                    <span className="text-warning">●</span> In progress
                                                </td>
                                                <td className="goal-progress">
                                                    25%
                                                </td>
                                                <td className="goal-date">
                                                    <time dateTime="2018-10-24">08/26/18</time>
                                                </td>
                                                <td className="text-end">
                                                    <div className="avatar-group justify-content-end">
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                                                            <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                                                            <img src="assets/img/avatars/profiles/avatar-2.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Adolfo Hess">
                                                            <img src="assets/img/avatars/profiles/avatar-3.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                    </div>
                                                </td>
                                                <td className="text-end">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <i className="fe fe-more-vertical"></i>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="goal-project">
                                                    GDPR Compliance
                                                </td>
                                                <td className="goal-status">
                                                    <span className="text-success">●</span> Completed
                                                </td>
                                                <td className="goal-progress">
                                                    100%
                                                </td>
                                                <td className="goal-date">
                                                    <time dateTime="2018-10-24">06/19/18</time>
                                                </td>
                                                <td className="text-end">
                                                    <div className="avatar-group justify-content-end">
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                                                            <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                                                            <img src="assets/img/avatars/profiles/avatar-2.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Adolfo Hess">
                                                            <img src="assets/img/avatars/profiles/avatar-3.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                    </div>
                                                </td>
                                                <td className="text-end">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <i className="fe fe-more-vertical"></i>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="goal-project">
                                                    v1.2 Documentation
                                                </td>
                                                <td className="goal-status">
                                                    <span className="text-danger">●</span> Cancelled
                                                </td>
                                                <td className="goal-progress">
                                                    0%
                                                </td>
                                                <td className="goal-date">
                                                    <time dateTime="2018-10-24">06/25/18</time>
                                                </td>
                                                <td className="text-end">
                                                    <div className="avatar-group justify-content-end">
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                                                            <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                                                            <img src="assets/img/avatars/profiles/avatar-2.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                    </div>
                                                </td>
                                                <td className="text-end">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <span className="fe fe-more-vertical"></span>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td className="goal-project">
                                                    Plan design offsite
                                                </td>
                                                <td className="goal-status">
                                                    <span className="text-success">●</span> Completed
                                                </td>
                                                <td className="goal-progress">
                                                    100%
                                                </td>
                                                <td className="goal-date">
                                                    <time dateTime="2018-10-24">06/30/18</time>
                                                </td>
                                                <td className="text-end">
                                                    <div className="avatar-group justify-content-end">
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                                                            <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                                                            <img src="assets/img/avatars/profiles/avatar-2.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Adolfo Hess">
                                                            <img src="assets/img/avatars/profiles/avatar-3.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                        <a href="#!" className="avatar avatar-xs" data-bs-toggle="tooltip" title="Daniela Dewitt">
                                                            <img src="assets/img/avatars/profiles/avatar-4.jpg" className="avatar-img rounded-circle" alt="..." />
                                                        </a>
                                                    </div>
                                                </td>
                                                <td className="text-end">
                                                    <div className="dropdown">
                                                        <button className="dropdown-ellipses dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                            <i className="fe fe-more-vertical"></i>
                                                        </button >
                                                        <div className="dropdown-menu dropdown-menu-end">
                                                            <a href="#!" className="dropdown-item">
                                                                Action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Another action
                                                            </a>
                                                            <a href="#!" className="dropdown-item">
                                                                Something else here
                                                            </a>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12 col-xl-5">
                            <div className="card card-fill">
                                <div className="card-header">
                                    <h4 className="card-header-title">
                                        Recent Activity
                                    </h4>
                                    <a className="small" href="#!">View all</a>
                                </div>
                                <div className="card-body">
                                    <div className="list-group list-group-flush list-group-activity my-n3">
                                        <div className="list-group-item">
                                            <div className="row">
                                                <div className="col-auto">
                                                    <div className="avatar avatar-sm avatar-online">
                                                        <img className="avatar-img rounded-circle" src="assets/img/avatars/profiles/avatar-1.jpg" alt="..." />
                                                    </div>
                                                </div>
                                                <div className="col ms-n2">
                                                    <h5 className="mb-1">
                                                        Dianna Smiley
                                                    </h5>
                                                    <p className="small text-gray-700 mb-0">
                                                        Uploaded the files "Launchday Logo" and "New Design".
                                                    </p>
                                                    <small className="text-body-secondary">
                                                        2m ago
                                                    </small>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row">
                                                <div className="col-auto">
                                                    <div className="avatar avatar-sm avatar-online">
                                                        <img className="avatar-img rounded-circle" src="assets/img/avatars/profiles/avatar-2.jpg" alt="..." />
                                                    </div>
                                                </div>
                                                <div className="col ms-n2">
                                                    <h5 className="mb-1">
                                                        Ab Hadley
                                                    </h5>
                                                    <p className="small text-gray-700 mb-0">
                                                        Shared the "Why Dashkit?" post with 124 subscribers.
                                                    </p>
                                                    <small className="text-body-secondary">
                                                        1h ago
                                                    </small>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row">
                                                <div className="col-auto">
                                                    <div className="avatar avatar-sm avatar-offline">
                                                        <img className="avatar-img rounded-circle" src="assets/img/avatars/profiles/avatar-3.jpg" alt="..." />
                                                    </div>
                                                </div>
                                                <div className="col ms-n2">
                                                    <h5 className="mb-1">
                                                        Adolfo Hess
                                                    </h5>
                                                    <p className="small text-gray-700 mb-0">
                                                        Exported sales data from Launchday's subscriber data.
                                                    </p>
                                                    <small className="text-body-secondary">
                                                        3h ago
                                                    </small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-xl-7">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-header-title">
                                        Scratchpad Checklist
                                    </h4>
                                    <span className="badge text-bg-secondary-subtle">
                                        23 Archived
                                    </span>
                                </div>
                                <div className="card-body">
                                    <div className="checklist">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="checklistOne" />
                                            <label className="form-check-label">Delete the old mess in functions files.</label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="checklistTwo" />
                                            <label className="form-check-label">Refactor the core social sharing modules.</label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="checklistThree" />
                                            <label className="form-check-label">Create the release notes for the new pages so customers get psyched.</label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="checklistFour" />
                                            <label className="form-check-label">Send Dianna those meeting notes.</label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="checklistFive" />
                                            <label className="form-check-label">Share the documentation for the new unified API.</label>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" id="checklistSix" defaultChecked={true} />
                                            <label className="form-check-label">Clean up the Figma file with all of the avatars, buttons, and other
                                                components.</label>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-footer">
                                    <div className="row align-items-center">
                                        <div className="col">
                                            <textarea className="form-control form-control-flush form-control-auto" data-autosize rows="1" placeholder="Create a task"></textarea>
                                        </div>
                                        <div className="col-auto">
                                            <button className="btn btn-sm btn-primary">
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
            {loading && (
                <Loader />
            )}
            {showFilters &&
                <DashboardFilter
                    onFilterChange={handleFilterChange}
                    show={showFilters}
                    handleClose={() => setShowFilters(false)}
                    moduleOptions={moduleOptions}
                />
            }
        </>
    )
}
