import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from "./logo.png";
import { MdDashboard, MdOutlineLeaderboard, MdOutlineLanguage } from "react-icons/md";
import { CiViewTable } from "react-icons/ci";
import { AiOutlineProfile } from "react-icons/ai";
import { LiaSellsy } from "react-icons/lia";
import { FaUsers, FaRegUser } from "react-icons/fa";
import { GrDocumentConfig, GrCurrency } from "react-icons/gr";
import { IoNewspaperOutline, IoSettingsOutline } from "react-icons/io5";
import { FaAngleDown } from 'react-icons/fa'; 

const navItems = [
  {
    label: 'Dashboard',
    link: '/',
    icon: <MdDashboard size={20} style={{ marginRight: 10 }} />
  },
  {
    label: 'Profiling',
    link: '/profiling',
    icon: <AiOutlineProfile size={20} style={{ marginRight: 10 }} />
  },
  {
    label: 'Leads',
    icon: <MdOutlineLeaderboard size={20} style={{ marginRight: 10 }} />,
    subItems: [
      {
        label: 'Lead Overview',
        link: '/lead',
        icon: <CiViewTable size={20} style={{ marginRight: 10 }} />
      }
      
    ]
  },
  {
    label: 'Sales',
    link: '',
    icon: <LiaSellsy size={20} style={{ marginRight: 10 }} />
  },
  {
    label: 'Customers',
    link: '/customer',
    icon: <FaUsers size={20} style={{ marginRight: 10 }} />
  },
  {
    label: 'User',
    link: '',
    icon: <FaRegUser size={20} style={{ marginRight: 10 }} />
  },
  {
    label: 'Configuration',
    icon: <GrDocumentConfig size={20} style={{ marginRight: 10 }} />,
    subItems: [
      {
        label: 'Localization',
        link: '/localization',
        icon: <MdOutlineLanguage size={20} style={{ marginRight: 10 }} />
      },
      {
        label: 'Tax',
        link: '/tax',
        icon: <IoNewspaperOutline size={20} style={{ marginRight: 10 }} />
      },
      {
        label: 'Currency',
        link: '/currency',
        icon: <GrCurrency size={20} style={{ marginRight: 10 }} />
      },
      {
        label: 'General Settings',
        link: '/generalsettings',
        icon: <IoSettingsOutline size={20} style={{ marginRight: 10 }} />
      }
    ]
  }
];

export default function Dashboard() {
  const [collapsed, setCollapsed] = useState({});

  const toggleCollapse = (label) => {
    setCollapsed((prev) => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  return (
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

          {/* Collapse */}
          <div className="collapse navbar-collapse" id="sidebarCollapse">
            <ul className="navbar-nav">
              {navItems.map((item, index) => (
                <li className="nav-item" key={index}>
                  {item.subItems ? (
                    <>
                      <a
                        className="nav-link"
                        href="#"
                        onClick={() => toggleCollapse(item.label)}
                        role="button"
                        aria-expanded={collapsed[item.label] ? "true" : "false"}
                      >
                        {item.icon} {item.label} <FaAngleDown style={{ marginLeft: 'auto' }} />
                      </a>
                      <div className={`collapse ${collapsed[item.label] ? "show" : ""}`} id={`sidebar${item.label}`}>
                        <ul className="nav nav-sm flex-column">
                          {item.subItems.map((subItem, subIndex) => (
                            <li className="nav-item" key={subIndex}>
                              <NavLink className="nav-link" to={subItem.link}>
                                {subItem.icon} {subItem.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <NavLink className="nav-link" to={item.link}>
                      {item.icon} {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
