import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext';

export default function AppHeader() {
    const dropdownRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const {logout, user} = useAuth();
    
    useEffect(() => {
        if(dropdownRef.current){
            const menu = dropdownRef.current;
            if(isOpen){
                menu.classList.add('show');
            }else{
                menu.classList.remove('show');
            }
        }
        document.getElementsByTagName('body')[0].className = '';
    }, [isOpen]);

    const toggleDropDown = () => {
        setIsOpen((prevState) => !prevState);
    }

  return (
    <>
        <nav className="navbar navbar-expand-md navbar-light d-none d-md-flex" id="topbar">
            <div className="container-fluid">
                {/* <--Form --> */}
                <form className="form-inline me-4 d-none d-md-flex">
                    <div className="input-group input-group-flush input-group-merge input-group-reverse" data-list='{"valueNames": ["name"]}'>
                        {/* <--Input --> */}
                        {/* <input type="search" className="form-control dropdown-toggle list-search" data-bs-toggle="dropdown" placeholder="Search" aria-label="Search" /> */}
                        {/* <--Prepend --> */}
                        <div className="input-group-text">
                            <i className="fe fe-search"></i>
                        </div>
                    </div>
                </form>
                {/* <--User --> */}
                <div className="navbar-user">
                    {/* <--Dropdown --> */}
                    <div className="dropdown me-4 d-none d-md-flex">
                        {/* <--Toggle --> */}
                        <button  className="navbar-user-link" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <span className="icon active">
                                <i className="fe fe-bell fs-4"></i>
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
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <--Dropdown --> */}
                    <div className="dropdown">
                        {/* <--Toggle --> */}
                        <button type='button' className="avatar avatar-sm avatar-online dropdown-toggle show" onClick={toggleDropDown} aria-haspopup="true" aria-expanded={isOpen ? "true" : "false"}>
                            <img src="/assets/img/avatars/profiles/avatar-1.jpg" alt="..." className="avatar-img rounded" />
                        </button >
                        { isOpen && (
                            <div className="dropdown-menu dropdown-menu-end" ref={dropdownRef} data-bs-popper="static">
                            {user?.name && <h6 className="dropdown-header">Welcome {user?.name.toUpperCase()}</h6>}
                                <Link to="/" className="dropdown-item">Profile</Link>
                                <Link to="/" className="dropdown-item">Settings</Link>
                                <Link to="/account" className="dropdown-item">Account</Link>
                                <hr className="dropdown-divider" />
                                <Link to="/" onClick={logout} className="dropdown-item">Logout</Link>
                            </div>
                            )
                        }
                    </div>
                </div>
            </div>
        </nav>
    </>
  )
}
