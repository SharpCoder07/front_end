import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from "./logo.png";
import { MdDashboard } from "react-icons/md";
import { MdOutlineLeaderboard } from "react-icons/md";
import { CiViewTable } from "react-icons/ci";
import { TbReportSearch } from "react-icons/tb";
import { AiOutlineProfile } from "react-icons/ai";
import { LiaSellsy } from "react-icons/lia";
import { FaUsers } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import { GrDocumentConfig } from "react-icons/gr";
import { MdOutlineLanguage } from "react-icons/md";
import { IoNewspaperOutline } from "react-icons/io5";
import { GrCurrency } from "react-icons/gr";
import { IoSettingsOutline } from "react-icons/io5";


export default function Dashboard() {
  return (
    <>
      <div data-bs-theme="">
        <nav className="navbar navbar-vertical fixed-start navbar-expand-md" id="sidebar">
          <div className="container-fluid">

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#sidebarCollapse"
              aria-controls="sidebarCollapse"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Brand */}
            <NavLink className="navbar-brand" to="/">
              <img src={logo} className="navbar-brand-img mx-auto" alt="Logo" />
            </NavLink>

            {/* User (xs) */}
            <div className="navbar-user d-md-none">
              {/* Dropdown */}
              <div className="dropdown">
                {/* Toggle */}
                <a
                  href="https://www.google.com/"
                  id="sidebarIcon"
                  className="dropdown-toggle"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  <div className="avatar avatar-sm avatar-online">
                    <img
                      src="assets/img/avatars/profiles/avatar-1.jpg"
                      className="avatar-img rounded-circle"
                      alt="User"
                    />
                  </div>
                </a>
                {/* Menu */}
                <div className="dropdown-menu dropdown-menu-end" aria-labelledby="sidebarIcon">
                  <NavLink to="profile-posts.html" className="dropdown-item">Profile</NavLink>
                  <NavLink to="account-general.html" className="dropdown-item">Settings</NavLink>
                  <hr className="dropdown-divider" />
                  <NavLink to="sign-in.html" className="dropdown-item">Logout</NavLink>
                </div>
              </div>
            </div>

            {/* Collapse */}
            <div className="collapse navbar-collapse" id="sidebarCollapse">
              {/* Form */}
              <form className="mt-4 mb-3 d-md-none">
                <div className="input-group input-group-rounded input-group-merge input-group-reverse">
                  <input className="form-control" type="search" placeholder="Search" aria-label="Search" />
                  <div className="input-group-text">
                    <span className="fe fe-search"></span>
                  </div>
                </div>
              </form>

              {/* Navigation */}
              <ul className="navbar-nav">


              <li className="nav-item">
                  <NavLink className="nav-link" to="/">
                  <MdDashboard size={18} style={{marginRight: 10}} /> Dashboard
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/profiling">
                  <AiOutlineProfile size={20} style={{marginRight: 10}} /> Profiling
                  </NavLink>
                </li>
             

                <li className="nav-item">
                  <a
                    className="nav-link"
                    href="#sidebarLeads"
                    data-bs-toggle="collapse"
                    role="button"
                    aria-expanded="true"
                    aria-controls="sidebarLeads"
                    
                  >
                    <MdOutlineLeaderboard size={20} style={{marginRight: 10}}/> Leads
                  </a>
                  <div className="collapse hide" id="sidebarLeads">
                    <ul className="nav nav-sm flex-column">
                      <li className="nav-item">
                        <NavLink className="nav-link active" to="/lead">
                        <CiViewTable size={20} style={{marginRight: 10}} />Lead Overview
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/lead">
                        <TbReportSearch size={20} style={{marginRight: 10}} />Lead Reports
                        </NavLink>
                      </li>
                    </ul>
                  </div>
                </li>


                <li className="nav-item">
                  <NavLink className="nav-link" to="">
                  <LiaSellsy size={20} style={{marginRight: 10}} /> Sales
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/customer">
                  <FaUsers size={20} style={{marginRight: 10}} /> Customers
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="">
                  <FaRegUser size={20} style={{marginRight: 10}} /> User
                  </NavLink>
                </li>

                <li className="nav-item">
                  <a
                    className="nav-link"
                    href="#sidebarConfiguration"
                    data-bs-toggle="collapse"
                    role="button"
                    aria-expanded="true"
                    aria-controls="sidebarConfiguration"
                    
                  >
                    <GrDocumentConfig size={20} style={{marginRight: 10}}/> Configuration
                  </a>
                  <div className="collapse hide" id="sidebarConfiguration">
                    <ul className="nav nav-sm flex-column">
                      <li className="nav-item">
                        <NavLink className="nav-link active" to="/localization">
                        <MdOutlineLanguage size={20} style={{marginRight: 10}} />Localization
                        </NavLink>
                      </li>
                      

                      <li className="nav-item">
                        <NavLink className="nav-link" to="/tax">
                        <IoNewspaperOutline size={20} style={{marginRight: 10}} />Tax
                        </NavLink>
                      </li>

                      <li className="nav-item">
                        <NavLink className="nav-link" to="/currency">
                        <GrCurrency size={20} style={{marginRight: 10}} />Currency
                        </NavLink>
                      </li>

                      <li className="nav-item">
                        <NavLink className="nav-link" to="/generalsettings">
                        <IoSettingsOutline size={20} style={{marginRight: 10}} />General Settings
                        </NavLink>
                      </li>
                    </ul>
                  </div>
                </li>


              </ul>

              {/* Divider */}
              <hr className="navbar-divider my-3" />

              {/* Heading */}
              <h6 className="navbar-heading">
                Documentation
              </h6>

              {/* Navigation */}
              <ul className="navbar-nav mb-md-4">
                <li className="nav-item">
                  <a
                    className="nav-link"
                    href="#sidebarAuth"
                    data-bs-toggle="collapse"
                    role="button"
                    aria-expanded="false"
                    aria-controls="sidebarAuth"
                  >
                    <i className="fe fe-user"></i> Authentication
                  </a>
                  <div className="collapse" id="sidebarAuth">
                    <ul className="nav nav-sm flex-column">
                      <li className="nav-item">
                        <a
                          href="#sidebarSignIn"
                          className="nav-link"
                          data-bs-toggle="collapse"
                          role="button"
                          aria-expanded="false"
                          aria-controls="sidebarSignIn"
                        >
                          Sign in
                        </a>
                        <div className="collapse" id="sidebarSignIn">
                          <ul className="nav nav-sm flex-column">
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Cover
                              </NavLink>
                            </li>
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Illustration
                              </NavLink>
                            </li>
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Basic
                              </NavLink>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li className="nav-item">
                        <a
                          href="#sidebarSignUp"
                          className="nav-link"
                          data-bs-toggle="collapse"
                          role="button"
                          aria-expanded="false"
                          aria-controls="sidebarSignUp"
                        >
                          Sign up
                        </a>
                        <div className="collapse" id="sidebarSignUp">
                          <ul className="nav nav-sm flex-column">
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Cover
                              </NavLink>
                            </li>
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Illustration
                              </NavLink>
                            </li>
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Basic
                              </NavLink>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li className="nav-item">
                        <a
                          href="#sidebarPassword"
                          className="nav-link"
                          data-bs-toggle="collapse"
                          role="button"
                          aria-expanded="false"
                          aria-controls="sidebarPassword"
                        >
                          Password reset
                        </a>
                        <div className="collapse" id="sidebarPassword">
                          <ul className="nav nav-sm flex-column">
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Cover
                              </NavLink>
                            </li>
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Illustration
                              </NavLink>
                            </li>
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Basic
                              </NavLink>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li className="nav-item">
                        <a
                          href="#sidebarError"
                          className="nav-link"
                          data-bs-toggle="collapse"
                          role="button"
                          aria-expanded="false"
                          aria-controls="sidebarError"
                        >
                          Error
                        </a>
                        <div className="collapse" id="sidebarError">
                          <ul className="nav nav-sm flex-column">
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Illustration
                              </NavLink>
                            </li>
                            <li className="nav-item">
                              <NavLink to="" className="nav-link">
                                Basic
                              </NavLink>
                            </li>
                          </ul>
                        </div>
                      </li>
                    </ul>
                  </div>
                </li>
              </ul>

              {/* Customize */}
              <div className="mb-4" id="popoverDemo" title="Make Dashkit Your Own!" data-bs-content="Switch the demo to Dark Mode or adjust the navigation layout, icons, and colors!">
                <NavLink className="btn w-100 btn-primary" to="" aria-controls="offcanvasDemo">
                  <i className="fe fe-sliders me-2"></i>Login
                </NavLink>
              </div>

            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
