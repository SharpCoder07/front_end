import React from 'react'
import Sidebar from '../components/AppSidebar'
import Header from '../components/AppHeader'
import { useAuth } from '../contexts/AuthContext';
export default function Dashboard() {
    console.log('Dashboard component rendered'); // Debugging line
    const { user } = useAuth();

    return (
        <>
            <Sidebar />
            {/* <--MAIN CONTENT --> */}
            <div className="main-content">
                <Header />
                {/* <--CARDS --> */}
                <div className="container-fluid">
                    <div className="row mt-3">
                        <div className="col-12 col-lg-6 col-xl">
                            {/* <--Hours --> */}
                            {user?.name && (
                                <div className="card">
                                    <div className="card-body">
                                        <div className="row align-items-center">
                                            <div className="col">
                                                <h2 className='text-primary mb-0'>Welcome Back! {(user?.name).toUpperCase()}</h2>
                                            </div>
                                        </div>
                                    </div>
                                </div>)}
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12 col-lg-6 col-xl">
                            {/* <--Value  --> */}
                            <div className="card">
                                <div className="card-body">
                                    <div className="row align-items-center gx-0">
                                        <div className="col">
                                            {/* <--Title --> */}
                                            <h6 className="text-uppercase text-body-secondary mb-2">
                                                Value
                                            </h6>
                                            {/* <--Heading --> */}
                                            <span className="h2 mb-0">
                                                $24,500
                                            </span>
                                            {/* <--Badge --> */}
                                            <span className="badge text-bg-success-subtle mt-n1">
                                                +3.5%
                                            </span>
                                        </div>
                                        <div className="col-auto">
                                            {/* <--Icon --> */}
                                            <span className="h2 fe fe-dollar-sign text-body-secondary mb-0"></span>
                                        </div>
                                    </div>  {/* <--/ .row --> */}
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-lg-6 col-xl">
                            {/* <--Hours --> */}
                            <div className="card">
                                <div className="card-body">
                                    <div className="row align-items-center gx-0">
                                        <div className="col">
                                            {/* <--Title --> */}
                                            <h6 className="text-uppercase text-body-secondary mb-2">
                                                Total hours
                                            </h6>
                                            {/* <--Heading --> */}
                                            <span className="h2 mb-0">
                                                763.5
                                            </span>
                                        </div>
                                        <div className="col-auto">
                                            {/* <--Icon --> */}
                                            <span className="h2 fe fe-briefcase text-body-secondary mb-0"></span>
                                        </div>
                                    </div>  {/* <--/ .row --> */}
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-lg-6 col-xl">
                            {/* <--Exit --> */}
                            <div className="card">
                                <div className="card-body">
                                    <div className="row align-items-center gx-0">
                                        <div className="col">
                                            {/* <--Title --> */}
                                            <h6 className="text-uppercase text-body-secondary mb-2">
                                                Exit %
                                            </h6>
                                            {/* <--Heading --> */}
                                            <span className="h2 mb-0">
                                                35.5%
                                            </span>
                                        </div>
                                        <div className="col-auto">
                                            {/* <--Chart --> */}
                                            <div className="chart chart-sparkline">
                                                <canvas className="chart-canvas" id="sparklineChart"></canvas>
                                            </div>
                                        </div>
                                    </div>  {/* <--/ .row --> */}
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-lg-6 col-xl">
                            {/* <--Time --> */}
                            <div className="card">
                                <div className="card-body">
                                    <div className="row align-items-center gx-0">
                                        <div className="col">
                                            {/* <--Title --> */}
                                            <h6 className="text-uppercase text-body-secondary mb-2">
                                                Avg. Time
                                            </h6>
                                            {/* <--Heading --> */}
                                            <span className="h2 mb-0">
                                                2:37
                                            </span>
                                        </div>
                                        <div className="col-auto">
                                            {/* <--Icon --> */}
                                            <span className="h2 fe fe-clock text-body-secondary mb-0"></span>
                                        </div>
                                    </div>  {/* <--/ .row --> */}
                                </div>
                            </div>
                        </div>
                    </div>  {/* <--/ .row --> */}
                    <div className="row">
                        <div className="col-12 col-xl-8">
                            {/* <--Convertions --> */}
                            <div className="card">
                                <div className="card-header">
                                    {/* <--Title --> */}
                                    <h4 className="card-header-title">
                                        Conversions
                                    </h4>
                                    {/* <--Caption --> */}
                                    <span className="text-body-secondary me-3">
                                        Last year comparision:
                                    </span>
                                    {/* <--Switch --> */}
                                    <div className="form-check form-switch">
                                        <input className="form-check-input" type="checkbox" id="cardToggle" data-toggle="chart" data-target="#conversionsChart" data-trigger="change" data-action="add" data-dataset="1" />
                                        <label className="form-check-label" htmlFor="cardToggle"></label>
                                    </div>
                                </div>
                                <div className="card-body">
                                    {/* <--Chart --> */}
                                    <div className="chart">
                                        <canvas id="conversionsChart" className="chart-canvas"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-xl-4">
                            {/* <--Traffic --> */}
                            <div className="card">
                                <div className="card-header">
                                    {/* <--Title --> */}
                                    <h4 className="card-header-title">
                                        Traffic Channels
                                    </h4>
                                    {/* <--Tabs --> */}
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
                                    {/* <--Chart --> */}
                                    <div className="chart chart-appended">
                                        <canvas id="trafficChart" className="chart-canvas" data-toggle="legend" data-target="#trafficChartLegend"></canvas>
                                    </div>
                                    {/* <--Legend --> */}
                                    <div id="trafficChartLegend" className="chart-legend"></div>
                                </div>
                            </div>
                        </div>
                    </div>  {/* <--/ .row --> */}
                    <div className="row">
                        <div className="col-12 col-xl-4">
                            {/* <--Projects --> */}
                            <div className="card card-fill">
                                <div className="card-header">
                                    {/* <--Title --> */}
                                    <h4 className="card-header-title">
                                        Projects
                                    </h4>
                                    {/* <--Link --> */}
                                    <a href="project-overview.html" className="small">View all</a>
                                </div>
                                <div className="card-body">
                                    {/* <--List group --> */}
                                    <div className="list-group list-group-flush my-n3">
                                        <div className="list-group-item">
                                            <div className="row align-items-center">
                                                <div className="col-auto">
                                                    {/* <--Avatar --> */}
                                                    <a href="project-overview.html" className="avatar avatar-4by3">
                                                        <img src="assets/img/avatars/projects/project-1.jpg" alt="..." className="avatar-img rounded" />
                                                    </a>
                                                </div>
                                                <div className="col ms-n2">
                                                    {/* <--Title --> */}
                                                    <h4 className="mb-1">
                                                        <a href="project-overview.html">Homepage Redesign</a>
                                                    </h4>
                                                    {/* <--Time --> */}
                                                    <p className="card-text small text-body-secondary">
                                                        <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                    </p>
                                                </div>
                                                <div className="col-auto">
                                                    {/* <--Dropdown --> */}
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
                                            </div>  {/* <--/ .row --> */}
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row align-items-center">
                                                <div className="col-auto">
                                                    {/* <--Avatar --> */}
                                                    <a href="project-overview.html" className="avatar avatar-4by3">
                                                        <img src="assets/img/avatars/projects/project-2.jpg" alt="..." className="avatar-img rounded" />
                                                    </a>
                                                </div>
                                                <div className="col ms-n2">
                                                    {/* <--Title --> */}
                                                    <h4 className="mb-1">
                                                        <a href="project-overview.html">Travels & Time</a>
                                                    </h4>
                                                    {/* <--Time --> */}
                                                    <p className="card-text small text-body-secondary">
                                                        <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                    </p>
                                                </div>
                                                <div className="col-auto">
                                                    {/* <--Dropdown --> */}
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
                                            </div>  {/* <--/ .row --> */}
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row align-items-center">
                                                <div className="col-auto">
                                                    {/* <--Avatar --> */}
                                                    <a href="project-overview.html" className="avatar avatar-4by3">
                                                        <img src="assets/img/avatars/projects/project-3.jpg" alt="..." className="avatar-img rounded" />
                                                    </a>
                                                </div>
                                                <div className="col ms-n2">
                                                    {/* <--Title --> */}
                                                    <h4 className="mb-1">
                                                        <a href="project-overview.html">Safari Exploration</a>
                                                    </h4>
                                                    {/* <--Time --> */}
                                                    <p className="card-text small text-body-secondary">
                                                        <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                    </p>
                                                </div>
                                                <div className="col-auto">
                                                    {/* <--Dropdown --> */}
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
                                            </div>  {/* <--/ .row --> */}
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row align-items-center">
                                                <div className="col-auto">
                                                    {/* <--Avatar --> */}
                                                    <a href="project-overview.html" className="avatar avatar-4by3">
                                                        <img src="assets/img/avatars/projects/project-5.jpg" alt="..." className="avatar-img rounded" />
                                                    </a>
                                                </div>
                                                <div className="col ms-n2">
                                                    {/* <--Title --> */}
                                                    <h4 className="mb-1">
                                                        <a href="project-overview.html">Personal Site</a>
                                                    </h4>
                                                    {/* <--Time --> */}
                                                    <p className="card-text small text-body-secondary">
                                                        <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                    </p>
                                                </div>
                                                <div className="col-auto">
                                                    {/* <--Dropdown --> */}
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
                                            </div>  {/* <--/ .row --> */}
                                        </div>
                                    </div>
                                </div>  {/* <--/ .card-body --> */}
                            </div>  {/* <--/ .card --> */}
                        </div>
                        <div className="col-12 col-xl-8">
                            {/* <--Sales --> */}
                            <div className="card">
                                <div className="card-header">
                                    {/* <--Title --> */}
                                    <h4 className="card-header-title">
                                        Sales
                                    </h4>
                                    {/* <--Nav --> */}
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
                                    {/* <--Chart --> */}
                                    <div className="chart">
                                        <canvas id="salesChart" className="chart-canvas"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>  {/* <--/ .row --> */}
                    <div className="row">
                        <div className="col-12">
                            {/* <--Goals --> */}
                            <div className="card">
                                <div className="card-header">
                                    <div className="row align-items-center">
                                        <div className="col">
                                            {/* <--Title --> */}
                                            <h4 className="card-header-title">
                                                Goals
                                            </h4>
                                        </div>
                                        <div className="col-auto">
                                            {/* <--Button --> */}
                                            <a href="#!" className="btn btn-sm btn-white">
                                                Export
                                            </a>
                                        </div>
                                    </div>  {/* <--/ .row --> */}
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
                    </div>  {/* <--/ .row --> */}
                    <div className="row">
                        <div className="col-12 col-xl-5">
                            {/* <--Activity --> */}
                            <div className="card card-fill">
                                <div className="card-header">
                                    {/* <--Title --> */}
                                    <h4 className="card-header-title">
                                        Recent Activity
                                    </h4>
                                    {/* <--Button --> */}
                                    <a className="small" href="#!">View all</a>
                                </div>
                                <div className="card-body">
                                    {/* <--List group --> */}
                                    <div className="list-group list-group-flush list-group-activity my-n3">
                                        <div className="list-group-item">
                                            <div className="row">
                                                <div className="col-auto">
                                                    {/* <--Avatar --> */}
                                                    <div className="avatar avatar-sm avatar-online">
                                                        <img className="avatar-img rounded-circle" src="assets/img/avatars/profiles/avatar-1.jpg" alt="..." />
                                                    </div>
                                                </div>
                                                <div className="col ms-n2">
                                                    {/* <--Heading --> */}
                                                    <h5 className="mb-1">
                                                        Dianna Smiley
                                                    </h5>
                                                    {/* <--Text --> */}
                                                    <p className="small text-gray-700 mb-0">
                                                        Uploaded the files "Launchday Logo" and "New Design".
                                                    </p>
                                                    {/* <--Time --> */}
                                                    <small className="text-body-secondary">
                                                        2m ago
                                                    </small>
                                                </div>
                                            </div>  {/* <--/ .row --> */}
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row">
                                                <div className="col-auto">
                                                    {/* <--Avatar --> */}
                                                    <div className="avatar avatar-sm avatar-online">
                                                        <img className="avatar-img rounded-circle" src="assets/img/avatars/profiles/avatar-2.jpg" alt="..." />
                                                    </div>
                                                </div>
                                                <div className="col ms-n2">
                                                    {/* <--Heading --> */}
                                                    <h5 className="mb-1">
                                                        Ab Hadley
                                                    </h5>
                                                    {/* <--Text --> */}
                                                    <p className="small text-gray-700 mb-0">
                                                        Shared the "Why Dashkit?" post with 124 subscribers.
                                                    </p>
                                                    {/* <--Time --> */}
                                                    <small className="text-body-secondary">
                                                        1h ago
                                                    </small>
                                                </div>
                                            </div>  {/* <--/ .row --> */}
                                        </div>
                                        <div className="list-group-item">
                                            <div className="row">
                                                <div className="col-auto">
                                                    {/* <--Avatar --> */}
                                                    <div className="avatar avatar-sm avatar-offline">
                                                        <img className="avatar-img rounded-circle" src="assets/img/avatars/profiles/avatar-3.jpg" alt="..." />
                                                    </div>
                                                </div>
                                                <div className="col ms-n2">
                                                    {/* <--Heading --> */}
                                                    <h5 className="mb-1">
                                                        Adolfo Hess
                                                    </h5>
                                                    {/* <--Text --> */}
                                                    <p className="small text-gray-700 mb-0">
                                                        Exported sales data from Launchday's subscriber data.
                                                    </p>
                                                    {/* <--Time --> */}
                                                    <small className="text-body-secondary">
                                                        3h ago
                                                    </small>
                                                </div>
                                            </div>
                                            {/* <--/ .row --> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-xl-7">
                            {/* <--Checklist --> */}
                            <div className="card">
                                <div className="card-header">
                                    {/* <--Title --> */}
                                    <h4 className="card-header-title">
                                        Scratchpad Checklist
                                    </h4>
                                    {/* <--Badge --> */}
                                    <span className="badge text-bg-secondary-subtle">
                                        23 Archived
                                    </span>
                                </div>
                                <div className="card-body">
                                    {/* <--Checklist --> */}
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
                                            {/* <--Input --> */}
                                            <textarea className="form-control form-control-flush form-control-auto" data-autosize rows="1" placeholder="Create a task"></textarea>
                                        </div>
                                        <div className="col-auto">
                                            {/* <--Button --> */}
                                            <button className="btn btn-sm btn-primary">
                                                Add
                                            </button>
                                        </div>
                                    </div>  {/* <--/ .row --> */}
                                </div>
                            </div>
                        </div>
                    </div>  {/* <--/ .row --> */}
                </div>
            </div> {/* <--/ .main-content --> */}
        </>
    )
}
