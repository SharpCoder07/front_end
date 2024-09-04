import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AppSidebar() {
    const [activeItem, setActiveItem] = useState(null);

    const nav_items = [
        {
            label: 'Dashboard', link: '/dashboard', icon_class: 'fe fe-home'
        },
        {
            label: 'Profiling', link: '/profiling', icon_class: 'fe fe-database'
        },
        {
            label: 'Lead', link: '/lead/overview', icon_class: 'fe fe-volume-1', sub_items: [
                { label: 'Lead Overview', link: '/lead/overview' },
                { label: 'Lead Analytics', link: '/lead/analytics' }
            ]
        },
        {
            label: 'Sale', link: '#', icon_class: 'fe fe-briefcase', sub_items: [
                { label: 'Sale Overview', link: '/sale/overview' },
                { label: 'Sale Reports', link: '/sale/reports' }
            ]
        },
        {
            label: 'Customer', link: '/customer', icon_class: 'fe fe-user-check'
        },
        {
            label: 'User', link: '/user', icon_class: 'fe fe-user'
        }
    ];

    return (
        <>
            {/* <--NAVIGATION --> */}
            <div data-bs-theme="">
                <nav className="navbar navbar-vertical fixed-start navbar-expand-md" id="sidebar">
                    <div className="container-fluid">
                        {/* <--Toggler --> */}
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#sidebarCollapse" aria-controls="sidebarCollapse" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        {/* <--Brand --> */}
                        <Link className="navbar-brand" to="/">
                            <img src="/assets/img/logo.png" className="navbar-brand-img mx-auto" alt="..." />
                        </Link> 
                        {/* <--User (xs) --> */}
                        <div className="navbar-user d-md-none">
                            {/* <--Dropdown --> */}
                            <div className="dropdown">
                                {/* <--Toggle --> */}
                                <button id="sidebarIcon" className="dropdown-toggle" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <div className="avatar avatar-sm avatar-online">
                                        <img src="/assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..." />
                                    </div>
                                </button>
                                {/* <--Menu --> */}
                                <div className="dropdown-menu dropdown-menu-end" aria-labelledby="sidebarIcon">
                                    <a href="profile-posts.html" className="dropdown-item">Profile</a>
                                    <a href="account-general.html" className="dropdown-item">Settings</a>
                                    <hr className="dropdown-divider" />
                                    <a href="sign-in.html" className="dropdown-item">Logout</a>
                                </div>
                            </div>
                        </div>
                        {/* <--Collapse --> */}
                        <div className="collapse navbar-collapse" id="sidebarCollapse">
                            {/* <--Form --> */}
                            <form className="mt-4 mb-3 d-md-none">
                                <div className="input-group input-group-rounded input-group-merge input-group-reverse">
                                    <input className="form-control" type="search" placeholder="Search" aria-label="Search" />
                                    <div className="input-group-text">
                                        <span className="fe fe-search"></span>
                                    </div>
                                </div>
                            </form>
                            {/* <--Navigation --> */}
                            <ul className="navbar-nav">
                                {nav_items.map((item, index) => (
                                    <li className="nav-item" key={index}>
                                        <Link 
                                            className={`nav-link${item.sub_items ? ' dropdown-toggle' : ''}`} 
                                            to={item.link === '#' ? '#' : item.link} 
                                            onClick={() => item.sub_items ? setActiveItem(item.label) : null}
                                            data-bs-toggle={item.sub_items ? 'collapse' : undefined}
                                            data-bs-target={`#${item.label.replace(/\s+/g, '')}`}
                                        >
                                            <i className={item.icon_class}></i> {item.label}
                                        </Link>

                                        {item.sub_items && (
                                            <ul className={`collapse${activeItem === item.label ? ' show' : ''}`} id={item.label.replace(/\s+/g, '')}>
                                                {item.sub_items.map((subItem, subIndex) => (
                                                    <li className="nav-item" key={subIndex}>
                                                        <Link className="nav-link" to={subItem.link}>
                                                            {subItem.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                            {/* <--Divider --> */}
                            <hr className="navbar-divider my-3" />
                            {/* <--Push content down --> */}
                            <div className="mt-auto"></div>
                            {/* <--Customize --> */}
                            <div className="mb-4" id="popoverDemo" title="Make Dashkit Your Own!" data-bs-content="Switch the demo to Dark Mode or adjust the navigation layout, icons, and colors!">
                                <a className="btn w-100 btn-primary" data-bs-toggle="offcanvas" href="#offcanvasDemo" aria-controls="offcanvasDemo">
                                    <i className="fe fe-sliders me-2"></i> Customize
                                </a>
                            </div>
                            <div id="popoverDemoContainer" data-bs-theme="dark"></div>
                        </div>  
                        {/* <--/ .navbar-collapse --> */}
                    </div>
                </nav>
            </div>
        </>
    );
}
