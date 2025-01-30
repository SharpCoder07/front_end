import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import logo from "./logo.png";
import { AiOutlineProfile, AiFillLock } from "react-icons/ai";
import { LiaSellsy } from "react-icons/lia";
import { FaUsers, FaRegUser, FaAngleDown } from "react-icons/fa";
import { GrDocumentConfig, GrCurrency } from "react-icons/gr";
import { IoNewspaperOutline, IoSettingsOutline } from "react-icons/io5";
import { VscFileSubmodule } from "react-icons/vsc";
import { navigation } from '../utils/navigation';
import { RiShieldUserFill } from 'react-icons/ri';
import { VscChecklist } from "react-icons/vsc";
import { IoPaperPlaneOutline } from "react-icons/io5";
import { MdDashboard, MdOutlineLeaderboard, MdOutlineLanguage , MdTaskAlt, MdOutlineShoppingBag, MdCategory, MdOutlineInventory, MdSupportAgent, MdGroupWork,MdOutlinePendingActions, MdOutlineVerifiedUser, MdHistory} from "react-icons/md";
import { IoNewspaperOutline, IoSettingsOutline, IoPaperPlaneOutline } from "react-icons/io5";
import { FaUsers, FaRegUser } from "react-icons/fa";
import { GrDocumentConfig, GrCurrency } from "react-icons/gr";
import { RiShieldUserFill , RiOrganizationChart,RiUserStarLine } from 'react-icons/ri';
import { VscFileSubmodule,VscChecklist  } from "react-icons/vsc";
import { GoUnverified } from "react-icons/go";
import { BsClipboard2 } from "react-icons/bs";
import { AiOutlineProfile } from "react-icons/ai";
import { LiaSellsy } from "react-icons/lia";
import { navigation } from '../navigation';

const iconMap = {
  MdDashboard: MdDashboard,
  AiOutlineProfile: AiOutlineProfile,
  AiFillLock: AiFillLock,
  MdOutlinePendingActions : MdOutlinePendingActions,
  MdOutlineVerifiedUser : MdOutlineVerifiedUser,
  GoUnverified :GoUnverified,
  MdOutlineLeaderboard: MdOutlineLeaderboard,
  LiaSellsy: LiaSellsy,
  FaUsers: FaUsers,
  FaRegUser: FaRegUser,
  RiShieldUserFill: RiShieldUserFill,
  GrDocumentConfig: GrDocumentConfig,
  MdOutlineLanguage: MdOutlineLanguage,
  IoNewspaperOutline: IoNewspaperOutline,
  GrCurrency: GrCurrency,
  IoSettingsOutline: IoSettingsOutline,
  VscFileSubmodule: VscFileSubmodule,
  MdTaskAlt : MdTaskAlt,
  MdOutlineShoppingBag: MdOutlineShoppingBag,
  MdCategory: MdCategory,
  MdOutlineInventory: MdOutlineInventory,
  MdSupportAgent: MdSupportAgent,
  MdGroupWork: MdGroupWork,
  VscChecklist: VscChecklist,
  IoPaperPlaneOutline: IoPaperPlaneOutline,
  BsClipboard2: BsClipboard2,
  RiOrganizationChart : RiOrganizationChart,
  RiUserStarLine : RiUserStarLine,
  MdHistory : MdHistory
};

export default function AppSidebar() {
  const location = useLocation();
  const [navItems, setNavItems] = useState([]);
  const [collapsed, setCollapsed] = useState({});

  useEffect(() => {
    const fetchNavItems = async () => {
      try {
        setNavItems(navigation);
      } catch (error) {
        console.error("Error fetching navigation items:", error);
      }
    };

    fetchNavItems();
  }, []);

  // Toggle submenu open/close
  const toggleCollapse = (label) => {
    setCollapsed(prev => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const isActive = (item) => {
    if (item.link && (location.pathname === item.link || location.pathname.startsWith(item.link))) {
      return true;
    }

    if (item.subItems) {
      return item.subItems.some(subItem =>
        location.pathname === subItem.link || location.pathname.startsWith(subItem.link)
      );
    }

    return false;
  };


  return (
    <div data-bs-theme="">
      <nav className="navbar navbar-vertical fixed-start navbar-expand-md" id="sidebar">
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

          <NavLink className="navbar-brand" to="/dashboard">
            <img src={logo} className="navbar-brand-img mx-auto" alt="Logo" />
          </NavLink>

          <div className="collapse navbar-collapse" id="sidebarCollapse">
            <ul className="navbar-nav">
              {navItems.map((item, index) => (
                <li className="nav-item" key={index}>
                  {item.subItems ? (
                    <>
                      <NavLink
                        className={`nav-link ${isActive(item) ? 'active' : ''}`}
                        to="#"
                        data-bs-toggle="collapse"
                        role="button"
                        aria-expanded={collapsed[item.label] ? "true" : "false"}
                        aria-controls={`sidebar${item.label.replace(/\s+/g, '-')}`}
                        onClick={() => toggleCollapse(item.label)}
                      >
                        {React.createElement(iconMap[item.icon], { style: { fontSize: '20px', marginRight: '10px' } })}
                        {item.label}
                      </NavLink>
                      <div className={`collapse ${collapsed[item.label] || isActive(item) ? 'show' : ''}`}
                        id={`sidebar${item.label.replace(/\s+/g, '-')}`}
                      >
                        <ul className="nav nav-sm flex-column">
                          {item.subItems.map((subItem, subIndex) => (
                            <li className="nav-item" key={subIndex}>
                              <NavLink
                                className={`nav-link ${location.pathname === subItem.link ? 'active' : ''}`}
                                to={subItem.link}
                              >
                                {React.createElement(iconMap[subItem.icon], { style: { fontSize: '20px', marginRight: '10px' } })}
                                {subItem.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <NavLink
                      className={`nav-link ${location.pathname === item.link ? 'active' : ''}`}
                      to={item.link}
                    >
                      {React.createElement(iconMap[item.icon], { style: { fontSize: '20px', marginRight: '10px' } })}
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </div>
      </nav>
    </div>
  );
}
