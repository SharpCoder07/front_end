import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'; 
import Sidebar from '../../components/AppSidebar';
import Header from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import profilingService from '../../services/ProfilingService';

function ViewProfile() {
    const { id } = useParams(); 
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await profilingService.getProfiling(id); 
                if (response.status) {
                    setProfile(response.data.data);
                } else {
                    setError(response.data.message);
                }
            } catch (error) {
                setError('Something went wrong');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProfile();
        }
    }, [id]); 

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <>
            <Sidebar />
            <div className="main-content">
                <Header />
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader 
                            title='Customer Profiling'
                            button_label="Call Logs" 
                            button_label1="Edit" 
                            button_label2="Assign" 
                            button_label3="Re-assign" 
                            link_to1={`/profiling/${id}/edit`} 
                            buttonAttributes={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#exampleModal' }} 
                            buttonAttributes2={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#assignModal' }} 
                            buttonAttributes3={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#reassignModal' }} 
                            className="btn btn-primary mx-1" 
                            className1="btn btn-secondary me-1" 
                            className2="btn btn-success me-1" 
                            className3="btn btn-dark" 
                        />

                        <div className="container">
                            <div className="row">
                                <div className="col-12 col-md-12 col-lg-8 mb-4">
                                    <div className="card p-4">
                                        <form>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Name:</label>
                                                        &nbsp;<label>{profile.name}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Email:</label>
                                                        &nbsp;<label>{profile.email}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Landline:</label>
                                                        &nbsp;<label>{profile.phone_no}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Mobile:</label>
                                                        &nbsp;<label>{profile.mobile_no}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Address:</label>
                                                        &nbsp;<label>{profile.address}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">City:</label>
                                                        &nbsp;<label>{profile.city}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">State:</label>
                                                        &nbsp;<label>{profile.state}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Country:</label>
                                                        &nbsp;<label>{profile.country}</label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Company:</label>
                                                        &nbsp;<label>{profile.company}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Department:</label>
                                                        &nbsp;<label>{profile.department}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Designation:</label>
                                                        &nbsp;<label>{profile.designation}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Source:</label>
                                                        &nbsp;<label>{profile.source}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Description:</label>
                                                        &nbsp;<label>{profile.description || 'No description available'}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>

                                <div className="col-12 col-md-12 col-lg-4 mb-4">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="card-header-title">Recent Activity</h4>
                                            <a className="small" href="#!">View all</a>
                                        </div>
                                        <div className="card-body">
                                            <div className="list-group list-group-flush list-group-activity my-n3">
                                                {/* Example static content */}
                                                <div className="list-group-item">
                                                    <div className="row">
                                                        <div className="col-auto">
                                                            <div className="avatar avatar-sm">
                                                                <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                    <i className="fe fe-mail"></i>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col ms-n2">
                                                            <h5 className="mb-1">Launchday 1.4.0 update email sent</h5>
                                                            <p className="small text-gray-700 mb-0">Sent to all 1,851 subscribers over a 24 hour period</p>
                                                            <small className="text-body-secondary">2m ago</small>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* Add more list-group items as needed */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <hr className="my-5" />
                        </div>
                    </div>
                </div>

                {/* Modals */}
                {/* Call Logs Modal */}
                <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-3" id="exampleModalLabel">Call Logs</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <select className="form-select" aria-label="Default select example">
                                            <option selected>-- Select Call Status --</option>
                                            <option value="1">Connected</option>
                                            <option value="2">Disconnected</option>
                                            <option value="3">Not Reachable</option>
                                            <option value="4">Invalid No</option>
                                        </select>
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-primary">Save</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Assign Modal */}
                <div className="modal fade" id="assignModal" tabindex="-1" aria-labelledby="assignModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-3" id="assignModalLabel">Assign</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <label htmlFor="searchInput" className="form-label">Search:</label>
                                        <input type="text" className="form-control" id="searchInput" placeholder="Search..."/>
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-primary">Assign</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Re-assign Modal */}
                <div className="modal fade" id="reassignModal" tabindex="-1" aria-labelledby="reassignModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-3" id="reassignModalLabel">Re-assign</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <label htmlFor="reassignInput" className="form-label">Search:</label>
                                        <input type="text" className="form-control" id="reassignInput" placeholder="Search..."/>
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-primary">Re-assign</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ViewProfile;
