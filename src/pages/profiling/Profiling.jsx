import React from 'react'
import PageHeader from '../../components/PageHeader'
import AppHeader from '../../components/AppHeader'
import { Outlet } from 'react-router-dom'
import AppSidebar from '../../components/AppSidebar'

export default function Profiling() {
  return (
    <>
        <AppSidebar />
        <div className="main-content">
            <AppHeader />
            <div className="container-fluid">
                <div className="row justify-content-center">
                    <div className="col-12">
                        <PageHeader title = 'Profiling' button_label = 'Create Profiling' link_to = 'create' />
                        {/* Tab content */}
                        <div className="tab-content">
                            <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                {/* Card */}
                                <div className="card" data-list="{&quot;valueNames&quot;: [&quot;item-name&quot;, &quot;item-title&quot;, &quot;item-email&quot;, &quot;item-phone&quot;, &quot;item-score&quot;, &quot;item-company&quot;], &quot;page&quot;: 10, &quot;pagination&quot;: {&quot;paginationClass&quot;: &quot;list-pagination&quot;}}" id="contactsList">
                                <div className="card-header">
                                    <div className="row align-items-center">
                                    <div className="col">
                                        {/* Form */}
                                        <form>
                                        <div className="input-group input-group-flush input-group-merge input-group-reverse">
                                            <input className="form-control list-search" type="search" placeholder="Search" />
                                            <span className="input-group-text">
                                            <i className="fe fe-search" />
                                            </span>
                                        </div>
                                        </form>
                                    </div>
                                    <div className="col-auto me-n3">
                                        {/* Select */}
                                        <form>
                                        <select className="form-select form-select-sm form-control-flush" data-choices="{&quot;searchEnabled&quot;: false}">
                                            <option>5 per page</option>
                                            <option defaultValue={''}>10 per page</option>
                                            <option>All</option>
                                        </select>
                                        </form>
                                    </div>
                                    <div className="col-auto">
                                        {/* Dropdown */}
                                        <div className="dropdown">
                                        {/* Toggle */}
                                        <button className="btn btn-sm btn-white" type="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-haspopup="true" aria-expanded="false">
                                            <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                                        </button>
                                        {/* Menu */}
                                        <form className="dropdown-menu dropdown-menu-end dropdown-menu-card">
                                            <div className="card-header">
                                            {/* Title */}
                                            <h4 className="card-header-title">
                                                Filters
                                            </h4>
                                            {/* Link */}
                                            <button className="btn btn-sm btn-link text-reset d-none" type="reset">
                                                <small>Clear filters</small>
                                            </button>
                                            </div>
                                            <div className="card-body">
                                            {/* List group */}
                                            <div className="list-group list-group-flush mt-n4 mb-4">
                                                <div className="list-group-item">
                                                <div className="row">
                                                    <div className="col">
                                                    {/* Text */}
                                                    <small>Title</small>
                                                    </div>
                                                    <div className="col-auto">
                                                    {/* Select */}
                                                    <select className="form-select form-select-sm" name="item-title" data-choices="{'searchEnabled': false}">
                                                        <option value="*" defaultValue={'*'}>Any</option>
                                                        <option value="Designer">Designer</option>
                                                        <option value="Developer">Developer</option>
                                                        <option value="Owner">Owner</option>
                                                        <option value="Founder">Founder</option>
                                                    </select>
                                                    </div>
                                                </div> {/* / .row */}
                                                </div>
                                                <div className="list-group-item">
                                                <div className="row">
                                                    <div className="col">
                                                    {/* Text */}
                                                    <small>Lead scrore</small>
                                                    </div>
                                                    <div className="col-auto">
                                                    {/* Select */}
                                                    <select className="form-select form-select-sm" name="item-score" data-choices="{&quot;searchEnabled&quot;: false}">
                                                        <option value="*" defaultValue={'*'}>Any</option>
                                                        <option value="1/10">1+</option>
                                                        <option value="2/10">2+</option>
                                                        <option value="3/10">3+</option>
                                                        <option value="4/10">4+</option>
                                                        <option value="5/10">5+</option>
                                                        <option value="6/10">6+</option>
                                                        <option value="7/10">7+</option>
                                                        <option value="8/10">8+</option>
                                                        <option value="9/10">9+</option>
                                                        <option value="10/10">10</option>
                                                    </select>
                                                    </div>
                                                </div> {/* / .row */}
                                                </div>
                                            </div>
                                            {/* Button */}
                                            <button className="btn w-100 btn-primary" type="submit">
                                                Apply filter
                                            </button>
                                            </div>
                                        </form>
                                        </div>
                                    </div>
                                    </div> {/* / .row */}
                                </div>
                                <div className="table-responsive">
                                    <table className="table table-sm table-hover table-nowrap card-table">
                                    <thead>
                                        <tr>
                                        <th>
                                            {/* Checkbox */}
                                            <div className="form-check mb-n2">
                                            <input className="form-check-input list-checkbox-all" id="listCheckboxAll" type="checkbox" />
                                            <label className="form-check-label" htmlFor="listCheckboxAll" />
                                            </div>
                                        </th>
                                        <th>
                                            <a href='#!' className="list-sort text-body-secondary" data-sort="item-name">Name</a>
                                        </th>
                                        <th>
                                            <a href='#!' className="list-sort text-body-secondary" data-sort="item-title">Job title</a>
                                        </th>
                                        <th>
                                            <a href='#!' className="list-sort text-body-secondary" data-sort="item-email">Email</a>
                                        </th>
                                        <th>
                                            <a href='#!' className="list-sort text-body-secondary" data-sort="item-phone">Phone</a>
                                        </th>
                                        <th>
                                            <a href='#!' className="list-sort text-body-secondary" data-sort="item-score">Lead score</a>
                                        </th>
                                        <th colSpan={2}>
                                            <a href='#!' className="list-sort text-body-secondary" data-sort="item-company">Company</a>
                                        </th>
                                        </tr>
                                    </thead>
                                    <tbody className="list fs-base">
                                        <tr>
                                        <td>
                                            {/* Checkbox */}
                                            <div className="form-check">
                                            <input className="form-check-input list-checkbox" id="listCheckboxOne" type="checkbox" />
                                            <label className="form-check-label" htmlFor="listCheckboxOne" />
                                            </div>
                                        </td>
                                        <td>
                                            {/* Avatar */}
                                            <div className="avatar avatar-xs align-middle me-2">
                                            <img className="avatar-img rounded-circle" src="assets/img/avatars/profiles/avatar-1.jpg" alt="..." />
                                            </div> <a className="item-name text-reset" href="profile-posts.html">Dianna Smiley</a>
                                        </td>
                                        <td>
                                            {/* Text */}
                                            <span className="item-title">Designer</span>
                                        </td>
                                        <td>
                                            {/* Email */}
                                            <a className="item-email text-reset" href="mailto:john.doe@company.com">diana.smiley@company.com</a>
                                        </td>
                                        <td>
                                            {/* Phone */}
                                            <a className="item-phone text-reset" href="tel:1-123-456-4890">(988) 568-3568</a>
                                        </td>
                                        <td>
                                            {/* Badge */}
                                            <span className="item-score badge text-bg-danger-subtle">1/10</span>
                                        </td>
                                        <td>
                                            {/* Link */}
                                            <a className="item-company text-reset" href="team-overview.html">Twitter</a>
                                        </td>
                                        <td className="text-end">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                            <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                            </a>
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
                                <div className="card-footer d-flex justify-content-between">
                                    {/* Pagination (prev) */}
                                    <ul className="list-pagination-prev pagination pagination-tabs card-pagination">
                                    <li className="page-item">
                                        <a href='#!' className="page-link ps-0 pe-4 border-end">
                                        <i className="fe fe-arrow-left me-1" /> Prev
                                        </a>
                                    </li>
                                    </ul>
                                    {/* Pagination */}
                                    <ul className="list-pagination pagination pagination-tabs card-pagination" />
                                    {/* Pagination (next) */}
                                    <ul className="list-pagination-next pagination pagination-tabs card-pagination">
                                    <li className="page-item">
                                        <a href='#!' className="page-link ps-4 pe-0 border-start">
                                        Next <i className="fe fe-arrow-right ms-1" />
                                        </a>
                                    </li>
                                    </ul>
                                    {/* Alert */}
                                    <div className="list-alert alert alert-dark alert-dismissible border fade" role="alert">
                                    {/* Content */}
                                    <div className="row align-items-center">
                                        <div className="col">
                                        {/* Checkbox */}
                                        <div className="form-check">
                                            <input className="form-check-input" id="listAlertCheckbox" type="checkbox" defaultChecked disabled />
                                            <label className="form-check-label text-white" htmlFor="listAlertCheckbox">
                                            <span className="list-alert-count">0</span> deal(s)
                                            </label>
                                        </div>
                                        </div>
                                        <div className="col-auto me-n3">
                                        {/* Button */}
                                        <button className="btn btn-sm bg-white text-white bg-opacity-20 bg-opacity-15-hover">
                                            Edit
                                        </button>
                                        {/* Button */}
                                        <button className="btn btn-sm bg-white text-white bg-opacity-20 bg-opacity-15-hover">
                                            Delete
                                        </button>
                                        </div>
                                    </div> {/* / .row */}
                                    {/* Close */}
                                    <button type="button" className="list-alert-close btn-close" aria-label="Close" />
                                    </div>
                                </div>
                                </div>
                            </div>
                            <div className="tab-pane fade" id="contactsCardsPane" role="tabpanel" aria-labelledby="contactsCardsTab">
                                {/* Cards */}
                                <div data-list="{&quot;valueNames&quot;: [&quot;item-name&quot;, &quot;item-title&quot;, &quot;item-email&quot;, &quot;item-phone&quot;, &quot;item-score&quot;, &quot;item-company&quot;], &quot;page&quot;: 9, &quot;pagination&quot;: {&quot;paginationClass&quot;: &quot;list-pagination&quot;}}" id="contactsCards">
                                {/* Header */}
                                <div className="row align-items-center mb-4">
                                    <div className="col">
                                    {/* Form */}
                                    <form>
                                        <div className="input-group input-group-lg input-group-merge input-group-reverse">
                                        <input className="form-control list-search" type="search" placeholder="Search" />
                                        <span className="input-group-text">
                                            <i className="fe fe-search" />
                                        </span>
                                        </div>
                                    </form>
                                    </div>
                                    <div className="col-auto me-n3">
                                    {/* Select */}
                                    <form>
                                        <select className="form-select form-select-sm form-control-flush" data-choices="{&quot;searchEnabled&quot;: false}">
                                        <option defaultValue={''}>9 per page</option>
                                        <option>All</option>
                                        </select>
                                    </form>
                                    </div>
                                    <div className="col-auto">
                                    {/* Dropdown */}
                                    <div className="dropdown">
                                        {/* Toggle */}
                                        <button className="btn btn-sm btn-white" type="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                                        </button>
                                        {/* Menu */}
                                        <form className="dropdown-menu dropdown-menu-end dropdown-menu-card">
                                        <div className="card-header">
                                            {/* Title */}
                                            <h4 className="card-header-title">
                                            Filters
                                            </h4>
                                            {/* Link */}
                                            <button className="btn btn-sm btn-link text-reset d-none" type="reset">
                                            <small>Clear filters</small>
                                            </button>
                                        </div>
                                        <div className="card-body">
                                            {/* List group */}
                                            <div className="list-group list-group-flush mt-n4 mb-4">
                                            <div className="list-group-item">
                                                <div className="row">
                                                <div className="col">
                                                    {/* Text */}
                                                    <small>Title</small>
                                                </div>
                                                <div className="col-auto">
                                                    {/* Select */}
                                                    <select className="form-select form-select-sm" name="item-title" data-choices="{&quot;searchEnabled&quot;: false}">
                                                    <option value="*" defaultValue={'*'}>Any</option>
                                                    <option value="Designer">Designer</option>
                                                    <option value="Developer">Developer</option>
                                                    <option value="Owner">Owner</option>
                                                    <option value="Founder">Founder</option>
                                                    </select>
                                                </div>
                                                </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                                <div className="row">
                                                <div className="col">
                                                    {/* Text */}
                                                    <small>Lead scrore</small>
                                                </div>
                                                <div className="col-auto">
                                                    {/* Select */}
                                                    <select className="form-select form-select-sm" name="item-score" data-choices="{&quot;searchEnabled&quot;: false}">
                                                    <option value="*" defaultValue={'*'}>Any</option>
                                                    <option value="1/10">1+</option>
                                                    <option value="2/10">2+</option>
                                                    <option value="3/10">3+</option>
                                                    <option value="4/10">4+</option>
                                                    <option value="5/10">5+</option>
                                                    <option value="6/10">6+</option>
                                                    <option value="7/10">7+</option>
                                                    <option value="8/10">8+</option>
                                                    <option value="9/10">9+</option>
                                                    <option value="10/10">10</option>
                                                    </select>
                                                </div>
                                                </div> {/* / .row */}
                                            </div>
                                            </div>
                                            {/* Button */}
                                            <button className="btn w-100 btn-primary" type="submit">
                                            Apply filter
                                            </button>
                                        </div>
                                        </form>
                                    </div>
                                    </div>
                                </div> {/* / .row */}
                                {/* Body */}
                                <div className="list row">
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxOne" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxOne" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Dianna Smiley</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Designer</span> at <span className="item-company">Twitter</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Twitter</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-danger-subtle">1/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxTwo" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxTwo" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-2.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Ab Hadley</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Developer</span> at <span className="item-company">Google</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Google</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-success-subtle">8/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckBoxThree" />
                                                <label className="form-check-label" htmlFor="cardsCheckBoxThree" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-3.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Adolfo Hess</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Owner</span> at <span className="item-company">Google</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Google</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-success-subtle">7/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxFour" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxFour" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-4.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Daniela Dewitt</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Designer</span> at <span className="item-position">Twitch</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Twitch</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-warning-subtle">4/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxFive" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxFive" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-5.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Miyah Myles</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Founder</span> at <span className="item-company">Facebook</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Facebook</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-danger-subtle">3/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckBoxSix" />
                                                <label className="form-check-label" htmlFor="cardsCheckBoxSix" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-6.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Ryu Duke</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Owner</span> at <span className="item-company">Netflix</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Netflix</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-warning-subtle">6/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxSeven" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxSeven" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-7.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Glen Rouse</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Designer</span> at <span className="item-position">Netflix</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Netflix</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-success-subtle">9/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxEight" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxEight" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Miyah Myles</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Designer</span> at <span className="item-company">Google</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Google</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-success-subtle">10/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxNine" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxNine" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-2.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Ryu Duke</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Developer</span> at <span className="item-company">Microsoft</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Microsoft</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-warning-subtle">6/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckBoxTen" />
                                                <label className="form-check-label" htmlFor="cardsCheckBoxTen" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-3.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Glen Rouse</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Owner</span> at <span className="item-company">Uber</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Uber</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-danger-subtle">2/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxEleven" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxEleven" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-4.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Dianna Smiley</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Designer</span> at <span className="item-position">Twitter</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Twitter</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-warning-subtle">6/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxTwelve" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxTwelve" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-5.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Daniela Dewitt</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Founder</span> at <span className="item-company">Netflix</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Netflix</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-success-subtle">8/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckBoxThirteen" />
                                                <label className="form-check-label" htmlFor="cardsCheckBoxThirteen" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-6.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Ab Hadley</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Owner</span> at <span className="item-company">Lyft</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Lyft</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-warning-subtle">4/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-12 col-md-6 col-xl-4">
                                    {/* Card */}
                                    <div className="card">
                                        <div className="card-body">
                                        {/* Header */}
                                        <div className="row align-items-center">
                                            <div className="col">
                                            {/* Checkbox */}
                                            <div className="form-check form-check-circle">
                                                <input className="form-check-input list-checkbox" type="checkbox" id="cardsCheckboxFourteen" />
                                                <label className="form-check-label" htmlFor="cardsCheckboxFourteen" />
                                            </div>
                                            </div>
                                            <div className="col-auto">
                                            {/* Dropdown */}
                                            <div className="dropdown">
                                                <a className="dropdown-ellipses dropdown-toggle" href="#!" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                <i className="fe fe-more-vertical" />
                                                </a>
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
                                        </div> {/* / .row */}
                                        {/* Image */}
                                        <a href="profile-posts.html" className="avatar avatar-xl card-avatar">
                                            <img src="assets/img/avatars/profiles/avatar-7.jpg" className="avatar-img rounded-circle" alt="..." />
                                        </a>
                                        {/* Body */}
                                        <div className="text-center mb-5">
                                            {/* Heading */}
                                            <h2 className="card-title">
                                            <a className="item-name" href="profile-posts.html">Adolfo Hess</a>
                                            </h2>
                                            {/* Text */}
                                            <p className="small text-body-secondary mb-3">
                                            <span className="item-title">Designer</span> at <span className="item-position">Google</span>
                                            </p>
                                            {/* Buttons */}
                                            <a className="btn btn-sm btn-white" href="tel:tel:1-123-456-7890">
                                            <i className="fe fe-phone me-1" /> Call
                                            </a>
                                            <a className="btn btn-sm btn-white" href="mailto:john.doe@company.com">
                                            <i className="fe fe-mail me-1" /> Email
                                            </a>
                                        </div>
                                        {/* Divider */}
                                        <hr className="card-divider mb-0" />
                                        {/* List group */}
                                        <div className="list-group list-group-flush mb-n3">
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Company</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Text */}
                                                <small>Google</small>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                            <div className="list-group-item">
                                            <div className="row">
                                                <div className="col">
                                                {/* Text */}
                                                <small>Lead Score</small>
                                                </div>
                                                <div className="col-auto">
                                                {/* Badge */}
                                                <span className="item-score badge text-bg-success-subtle">7/10</span>
                                                </div>
                                            </div> {/* / .row */}
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                                {/* Pagination */}
                                <div className="row g-0">
                                    {/* Pagination (prev) */}
                                    <ul className="col list-pagination-prev pagination pagination-tabs justify-content-start">
                                    <li className="page-item">
                                        <a href='#!' className="page-link">
                                        <i className="fe fe-arrow-left me-1" /> Prev
                                        </a>
                                    </li>
                                    </ul>
                                    {/* Pagination */}
                                    <ul className="col list-pagination pagination pagination-tabs justify-content-center" />
                                    {/* Pagination (next) */}
                                    <ul className="col list-pagination-next pagination pagination-tabs justify-content-end">
                                    <li className="page-item">
                                        <a href='#!' className="page-link">
                                        Next <i className="fe fe-arrow-right ms-1" />
                                        </a>
                                    </li>
                                    </ul>
                                </div>
                                {/* Alert */}
                                <div className="list-alert alert alert-dark alert-dismissible border fade" role="alert">
                                    {/* Content */}
                                    <div className="row align-items-center">
                                    <div className="col">
                                        {/* Checkbox */}
                                        <div className="form-check">
                                        <input className="form-check-input" id="cardAlertCheckbox" type="checkbox" defaultChecked disabled />
                                        <label className="form-check-label text-white" htmlFor="cardAlertCheckbox">
                                            <span className="list-alert-count">0</span> deal(s)
                                        </label>
                                        </div>
                                    </div>
                                    <div className="col-auto me-n3">
                                        {/* Button */}
                                        <button className="btn btn-sm bg-white text-white bg-opacity-20 bg-opacity-15-hover">
                                        Edit
                                        </button>
                                        {/* Button */}
                                        <button className="btn btn-sm bg-white text-white bg-opacity-20 bg-opacity-15-hover">
                                        Delete
                                        </button>
                                    </div>
                                    </div> {/* / .row */}
                                    {/* Close */}
                                    <button type="button" className="list-alert-close btn-close" aria-label="Close">
                                    </button>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>  
                </div>
            </div>
        </div>
        <Outlet />
    </>  
  )
}
