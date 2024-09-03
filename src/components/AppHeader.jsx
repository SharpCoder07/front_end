import React from 'react'
import { Link } from 'react-router-dom'

export default function AppHeader() {
  return (
    <>
        <nav className="navbar navbar-expand-md navbar-light d-none d-md-flex" id="topbar">
            <div className="container-fluid">
                {/* <--Form --> */}
                <form className="form-inline me-4 d-none d-md-flex">
                    <div className="input-group input-group-flush input-group-merge input-group-reverse" data-list='{"valueNames": ["name"]}'>
                        {/* <--Input --> */}
                        <input type="search" className="form-control dropdown-toggle list-search" data-bs-toggle="dropdown" placeholder="Search" aria-label="Search" />
                        {/* <--Prepend --> */}
                        <div className="input-group-text">
                            <i className="fe fe-search"></i>
                        </div>
                        {/* <--Menu --> */}
                        <div className="dropdown-menu dropdown-menu-card">
                            <div className="card-body">
                                {/* <--List group --> */}
                                <div className="list-group list-group-flush list-group-focus list my-n3">
                                    <a className="list-group-item" href="team-overview.html">
                                        <div className="row align-items-center">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar">
                                                    <img src="/assets/img/avatars/teams/team-logo-1.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Title --> */}
                                                <h4 className="text-body text-focus mb-1 name">
                                                    Airbnb
                                                </h4>
                                                {/* <--Time --> */}
                                                <p className="small text-body-secondary mb-0">
                                                    <span className="fe fe-clock"></span>
                                                    <time dateTime="2018-05-24">Updated 2hr ago</time>
                                                </p>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item" href="team-overview.html">
                                        <div className="row align-items-center">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar">
                                                    <img src="/assets/img/avatars/teams/team-logo-2.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Title --> */}
                                                <h4 className="text-body text-focus mb-1 name">
                                                    Medium Corporation
                                                </h4>
                                                {/* <--Time --> */}
                                                <p className="small text-body-secondary mb-0">
                                                    <span className="fe fe-clock"></span>
                                                    <time dateTime="2018-05-24">Updated 2hr ago</time>
                                                </p>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item" href="project-overview.html">
                                        <div className="row align-items-center">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-4by3">
                                                    <img src="/assets/img/avatars/projects/project-1.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Title --> */}
                                                <h4 className="text-body text-focus mb-1 name">
                                                    Homepage Redesign
                                                </h4>
                                                {/* <--Time --> */}
                                                <p className="small text-body-secondary mb-0">
                                                    <span className="fe fe-clock"></span>
                                                    <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                </p>
                                            </div>
                                        </div>  
                                        {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item" href="project-overview.html">
                                        <div className="row align-items-center">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-4by3">
                                                    <img src="/assets/img/avatars/projects/project-2.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Title --> */}
                                                <h4 className="text-body text-focus mb-1 name">
                                                    Travels & Time
                                                </h4>
                                                {/* <--Time --> */}
                                                <p className="small text-body-secondary mb-0">
                                                    <span className="fe fe-clock"></span>
                                                    <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                </p>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item" href="project-overview.html">
                                        <div className="row align-items-center">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-4by3">
                                                    <img src="/assets/img/avatars/projects/project-3.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Title --> */}
                                                <h4 className="text-body text-focus mb-1 name">
                                                    Safari Exploration
                                                </h4>
                                                {/* <--Time --> */}
                                                <p className="small text-body-secondary mb-0">
                                                    <span className="fe fe-clock"></span>
                                                    <time dateTime="2018-05-24">Updated 4hr ago</time>
                                                </p>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item" href="profile-posts.html">
                                        <div className="row align-items-center">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar">
                                                    <img src="/assets/img/avatars/profiles/avatar-1.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Title --> */}
                                                <h4 className="text-body text-focus mb-1 name">
                                                    Dianna Smiley
                                                </h4>
                                                {/* <--Status --> */}
                                                <p className="text-body small mb-0"><span className="text-success">●</span> Online</p>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item" href="profile-posts.html">
                                        <div className="row align-items-center">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar">
                                                    <img src="/assets/img/avatars/profiles/avatar-2.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Title --> */}
                                                <h4 className="text-body text-focus mb-1 name">
                                                    Ab Hadley
                                                </h4>
                                                {/* <--Status --> */}
                                                <p className="text-body small mb-0"><span className="text-danger">●</span> Offline</p>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                </div>
                            </div>
                        </div>  {/* <--/ .dropdown-menu --> */}
                    </div>
                </form>
                {/* <--User --> */}
                <div className="navbar-user">
                    {/* <--Dropdown --> */}
                    <div className="dropdown me-4 d-none d-md-flex">
                        {/* <--Toggle --> */}
                        <button  className="navbar-user-link" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <span className="icon active">
                                <i className="fe fe-bell"></i>
                            </span>
                        </button >
                        {/* <--Menu --> */}
                        <div className="dropdown-menu dropdown-menu-end dropdown-menu-card">
                            <div className="card-header">
                                {/* <--Title --> */}
                                <h5 className="card-header-title">
                                    Notifications
                                </h5>
                                {/* <--Link --> */}
                                <a href="#!" className="small">
                                    View all
                                </a>
                            </div>  {/* <--/ .card-header --> */}
                            <div className="card-body">
                                {/* <--List group --> */}
                                <div className="list-group list-group-flush list-group-activity my-n3">
                                    <a className="list-group-item text-reset" href="#!">
                                        <div className="row">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-sm">
                                                    <img src="/assets/img/avatars/profiles/avatar-1.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Content --> */}
                                                <div className="small">
                                                    <strong>Dianna Smiley</strong> shared your post with Ab Hadley, Adolfo Hess,
                                                    and 3 others.
                                                </div>
                                                {/* <--Time --> */}
                                                <small className="text-body-secondary">
                                                    2m ago
                                                </small>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item text-reset" href="#!">
                                        <div className="row">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-sm">
                                                    <img src="/assets/img/avatars/profiles/avatar-2.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Content --> */}
                                                <div className="small">
                                                    <strong>Ab Hadley</strong> reacted to your post with a 😍
                                                </div>
                                                {/* <--Time --> */}
                                                <small className="text-body-secondary">
                                                    2m ago
                                                </small>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item text-reset" href="#!">
                                        <div className="row">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-sm">
                                                    <img src="/assets/img/avatars/profiles/avatar-3.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Content --> */}
                                                <div className="small">
                                                    <strong>Adolfo Hess</strong> commented
                                                    <blockquote className="mb-0">
                                                        “I don’t think this really makes sense to do without approval from Johnathan
                                                        since he’s the one...”
                                                    </blockquote>
                                                </div>
                                                {/* <--Time --> */}
                                                <small className="text-body-secondary">
                                                    2m ago
                                                </small>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item text-reset" href="#!">
                                        <div className="row">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-sm">
                                                    <img src="/assets/img/avatars/profiles/avatar-4.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Content --> */}
                                                <div className="small"><strong>Daniela Dewitt</strong> subscribed to you.</div>
                                                {/* <--Time --> */}
                                                <small className="text-body-secondary">
                                                    2m ago
                                                </small>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item text-reset" href="#!">
                                        <div className="row">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-sm">
                                                    <img src="/assets/img/avatars/profiles/avatar-5.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Content --> */}
                                                <div className="small">
                                                    <strong>Miyah Myles</strong> shared your post with Ryu Duke, Glen Rouse, and 3 others.
                                                </div>
                                                {/* <--Time --> */}
                                                <small className="text-body-secondary">
                                                    2m ago
                                                </small>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item text-reset" href="#!">
                                        <div className="row">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-sm">
                                                    <img src="/assets/img/avatars/profiles/avatar-6.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Content --> */}
                                                <div className="small">
                                                    <strong>Ryu Duke</strong> reacted to your post with a 😍
                                                </div>
                                                {/* <--Time --> */}
                                                <small className="text-body-secondary">
                                                    2m ago
                                                </small>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item text-reset" href="#!">
                                        <div className="row">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-sm">
                                                    <img src="/assets/img/avatars/profiles/avatar-7.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Content --> */}
                                                <div className="small">
                                                    <strong>Glen Rouse</strong> commented
                                                    <blockquote className="mb-0">
                                                        “I don’t think this really makes sense to do without approval from Johnathan
                                                        since he’s the one...”
                                                    </blockquote>
                                                </div>
                                                {/* <--Time --> */}
                                                <small className="text-body-secondary">
                                                    2m ago
                                                </small>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                    <a className="list-group-item text-reset" href="#!">
                                        <div className="row">
                                            <div className="col-auto">
                                                {/* <--Avatar --> */}
                                                <div className="avatar avatar-sm">
                                                    <img src="/assets/img/avatars/profiles/avatar-8.jpg" alt="..." className="avatar-img rounded" />
                                                </div>
                                            </div>
                                            <div className="col ms-n2">
                                                {/* <--Content --> */}
                                                <div className="small"><strong>Grace Gross</strong> subscribed to you.</div>
                                                {/* <--Time --> */}
                                                <small className="text-body-secondary">
                                                    2m ago
                                                </small>
                                            </div>
                                        </div>  {/* <--/ .row --> */}
                                    </a>
                                </div>
                            </div>
                        </div>  {/* <--/ .dropdown-menu --> */}
                    </div>
                    {/* <--Dropdown --> */}
                    <div className="dropdown">
                        {/* <--Toggle --> */}
                        <button  className="avatar avatar-sm avatar-online dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <img src="/assets/img/avatars/profiles/avatar-1.jpg" alt="..." className="avatar-img rounded" />
                        </button >
                        {/* <--Menu --> */}
                        <div className="dropdown-menu dropdown-menu-end">
                            <Link to="/" className="dropdown-item">Profile</Link>
                            <Link to="/" className="dropdown-item">Settings</Link>
                            <hr className="dropdown-divider" />
                            <Link to="/" className="dropdown-item">Logout</Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    </>
  )
}
