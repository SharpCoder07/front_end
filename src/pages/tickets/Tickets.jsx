import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom';
import TicketService from '../../services/TicketService';
import { toast, ToastContainer } from "react-toastify";
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';
import PageHeader from '../../components/PageHeader';
import ListSupportTicket from './ListSupportTicket';
import ListSubscriptionPlanTicket from './ListSubscriptionPlanTicket';

const Tickets = () => {
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('support');

    const statusClasses = {
        open: 'bg-danger',
        disputed: 'bg-warning',
        reopened: 'bg-primary',
        closed: 'bg-success',
    };

    const priorityClasses = {
        high: 'bg-danger',
        medium: 'bg-warning',
        low: 'bg-primary',
        urgent: 'bg-danger',
    };
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Tickets' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Tickets" button_label="Add New" link_to="create" className="btn btn-primary" />
                        </div>
                        <div className="tab-content">
                            <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                <div className="card">
                                    <div className="card-header">
                                        <div className="row align-items-center">
                                            <div className="col">
                                                <ul className="nav nav-tabs nav-tabs-sm">
                                                    <li className="nav-item">
                                                    <button
                                                        className={`nav-link ${activeTab === 'support' ? 'active' : ''}`}
                                                        onClick={() => setActiveTab('support')}
                                                    >
                                                        Support Tickets
                                                    </button>
                                                    </li>
                                                    <li className="nav-item">
                                                    <button
                                                        className={`nav-link ${activeTab === 'subscription' ? 'active' : ''}`}
                                                        onClick={() => setActiveTab('subscription')}
                                                    >
                                                        Subscription Tickets
                                                    </button>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="col-auto">
                                                <div className="dropdown">
                                                    <button
                                                        className="btn btn-sm btn-white"
                                                        type="button"
                                                        data-bs-toggle="dropdown"
                                                        data-bs-auto-close="outside"
                                                        aria-haspopup="true"
                                                        aria-expanded="false"
                                                    >
                                                        <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                                                    </button>
                                                    <ul className="dropdown-menu">
                                                        <li>
                                                            <a className="dropdown-item" href="/page1">Option 1</a>
                                                        </li>
                                                        <li>
                                                            <a className="dropdown-item" href="/page2">Option 2</a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="table-responsive">
                                        {loading && (
                                            <div className="text-center">Loading...</div>
                                        )}
                                        {activeTab === 'support' && 
                                        <ListSupportTicket
                                        statusClasses={statusClasses}
                                        priorityClasses={priorityClasses}
                                         />
                                        }
                                        {activeTab === 'subscription' && 
                                        <ListSubscriptionPlanTicket
                                        statusClasses={statusClasses}
                                        priorityClasses={priorityClasses} 
                                        />}
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default Tickets
