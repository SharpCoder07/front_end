import React, { useState, useEffect } from 'react';
import { useParams,NavLink } from 'react-router-dom'; 
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import TasksService from '../../services/TasksService';
import { FaRegEdit } from "react-icons/fa";


function ViewTask() {
    const { id } = useParams(); 
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTask = async () => {
            try {
                const response = await TasksService.getTask(id); 
                console.log(response);
                if (response.status) {
                    setTask(response.data.data);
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
            fetchTask();
        }
    }, [id]); 

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader 
                            title='Task'
                            button_label="Call Logs" 
                            button_label2="Assign" 
                            buttonAttributes={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#exampleModal' }} 
                            buttonAttributes2={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#assignModal' }} 
                            className="btn btn-primary mx-1" 
                            className2="btn btn-info me-1" 
                            className3="btn btn-dark" 
                        />

                        <div className="container card p-5">
                        <div>
                        <NavLink className='float-end pb-4' to={`/tasks/${id}/edit`}>
                            <FaRegEdit size={20} />
                        </NavLink>
                        </div>
                            <div className="row">
                                <div className="col-12 col-md-12 col-lg-8 mb-4">
                                    <div className="card p-4">
                                        <form>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Subject:</label>
                                                        &nbsp;<label>{task.subject}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Start Date:</label>
                                                        &nbsp;<label>{task.start_date}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Due Date:</label>
                                                        &nbsp;<label>{task.due_date}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Priority:</label>
                                                        &nbsp;<label>{task.priority}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Tags:</label>
                                                        &nbsp;<label>{task.tags}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Description:</label>
                                                        &nbsp;<label>{task.description}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Type:</label>
                                                        &nbsp;<label>{task.type}</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group d-flex justify-content-between">
                                                        <label className="form-label">Attachment:</label>
                                                        &nbsp;<label>{task.attachment}</label>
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
                <div className="modal fade" id="exampleModal"  aria-labelledby="exampleModalLabel" aria-hidden="true">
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
                                            <option defaultValue={""}>-- Select Call Status --</option>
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
                <div className="modal fade" id="assignModal" aria-labelledby="assignModalLabel" aria-hidden="true">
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

                
            </div>
        </>
    );
}

export default ViewTask;
