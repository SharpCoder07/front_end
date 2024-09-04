import React from 'react'
import Sidebar from '../../components/AppSidebar'
import Header from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'

function ViewProfile() {
    return (

        <>
            <Sidebar />
            <div className="main-content">
                <Header />
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader title='Customer Profiling' button_label="Call Logs" button_label1="Edit" button_label2="Assign" button_label3 ="Re-assign" link_to3 ="" link_to2="" link_to1="/profiling/edit" className ="btn btn-primary mx-1" className1 ="btn btn-secondary me-1" className2 ="btn btn-success me-1" className3 ="btn btn-dark" buttonAttributes={{ 'data-bs-toggle': 'modal','data-bs-target': '#exampleModal' }} buttonAttributes2={{ 'data-bs-toggle': 'modal','data-bs-target': '#assignModal' }} buttonAttributes3={{ 'data-bs-toggle': 'modal','data-bs-target': '#reassignModal' }}  />

                        <div className="container">
                            <div className="row">
                                <div className="col-12 col-md-12 col-lg-8 mb-4">
                                    <div className="card p-4">
                                        <form>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Name:</label>
                                                        &nbsp;<label>Rajeev Saxena</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Email:</label>
                                                        &nbsp;<label>rajeeve@company.com</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Landline:</label>
                                                        &nbsp;<label>(011)-8767-8904</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Mobile:</label>
                                                        &nbsp;<label>(+91)-8767-8904</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Address:</label>
                                                        &nbsp;<label>Building No.7. Second Floor, Sector 14, Gurgaon</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">City:</label>
                                                        &nbsp;<label>Gurgaon</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">State:</label>
                                                        &nbsp;<label>Haryana</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Country:</label>
                                                        &nbsp;<label>India</label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Company:</label>
                                                        &nbsp;<label>Caritor Solutions India Pvt Ltd</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Department:</label>
                                                        &nbsp;<label>IT Services & Delivery</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Designation:</label>
                                                        &nbsp;<label>Assistant Project Manager</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Source:</label>
                                                        &nbsp;<label>Indiamart</label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-group">
                                                        <label className="form-label">Description:</label>
                                                        &nbsp;<label>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium ex sequi cupiditate impedit dignissimos. Ipsa id explicabo possimus tempora cupiditate.</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>

                                <div className="col-12 col-md-12 col-lg-4 mb-4">

                                <div class="card">
                                    <div class="card-header">

                                        {/* <!-- Title --> */}
                                        <h4 class="card-header-title">
                                            Recent Activity
                                        </h4>

                                        {/* <!-- Button --> */}
                                        <a class="small" href="#!">View all</a>

                                    </div>
                                    <div class="card-body">

                                        {/* <!-- List group --> */}
                                        <div class="list-group list-group-flush list-group-activity my-n3">
                                            <div class="list-group-item">
                                                <div class="row">
                                                    <div class="col-auto">

                                                        {/* <!-- Avatar --> */}
                                                        <div class="avatar avatar-sm">
                                                            <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                <i class="fe fe-mail"></i>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    <div class="col ms-n2">

                                                        {/* <!-- Heading --> */}
                                                        <h5 class="mb-1">
                                                            Launchday 1.4.0 update email sent
                                                        </h5>

                                                        {/* <!-- Text --> */}
                                                        <p class="small text-gray-700 mb-0">
                                                            Sent to all 1,851 subscribers over a 24 hour period
                                                        </p>

                                                        {/* <!-- Time --> */}
                                                        <small class="text-body-secondary">
                                                            2m ago
                                                        </small>

                                                    </div>
                                                </div>
                                            </div>
                                            <div class="list-group-item">
                                                <div class="row">
                                                    <div class="col-auto">

                                                        {/* <!-- Avatar --> */}
                                                        <div class="avatar avatar-sm">
                                                            <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                <i class="fe fe-archive"></i>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    <div class="col ms-n2">

                                                        {/* <!-- Heading --> */}
                                                        <h5 class="mb-1">
                                                            New project "Goodkit" created
                                                        </h5>

                                                        {/* <!-- Text --> */}
                                                        <p class="small text-gray-700 mb-0">
                                                            Looks like there might be a new theme soon.
                                                        </p>

                                                        {/* <!-- Time --> */}
                                                        <small class="text-body-secondary">
                                                            2h ago
                                                        </small>

                                                    </div>
                                                </div>
                                            </div>
                                            <div class="list-group-item">
                                                <div class="row">
                                                    <div class="col-auto">

                                                        {/* <!-- Avatar --> */}
                                                        <div class="avatar avatar-sm">
                                                            <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                <i class="fe fe-code"></i>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    <div class="col ms-n2">

                                                        {/* <!-- Heading --> */}
                                                        <h5 class="mb-1">
                                                            Dashkit 1.5.0 was deployed.
                                                        </h5>

                                                        {/* <!-- Text --> */}
                                                        <p class="small text-gray-700 mb-0">
                                                            A successful to deploy to production was executed.
                                                        </p>

                                                        {/* <!-- Time --> */}
                                                        <small class="text-body-secondary">
                                                            2m ago
                                                        </small>

                                                    </div>
                                                </div>
                                            </div>
                                            <div class="list-group-item">
                                                <div class="row">
                                                    <div class="col-auto">

                                                        {/* <!-- Avatar --> */}
                                                        <div class="avatar avatar-sm">
                                                            <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                <i class="fe fe-git-branch"></i>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    <div class="col ms-n2">

                                                        {/* <!-- Heading --> */}
                                                        <h5 class="mb-1">
                                                            "Update Dependencies" branch was created.
                                                        </h5>

                                                        {/* <!-- Text --> */}
                                                        <p class="small text-gray-700 mb-0">
                                                            This branch was created off of the "master" branch.
                                                        </p>

                                                        {/* <!-- Time --> */}
                                                        <small class="text-body-secondary">
                                                            2m ago
                                                        </small>

                                                    </div>
                                                </div>
                                            </div>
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

                <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h1 class="modal-title fs-3" id="exampleModalLabel">Call Logs</h1>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <form>
                                    <div class="mb-3">
                                        
                                    <select class="form-select" aria-label="Default select example">
                                        <option selected>-- Select Call Status --</option>
                                        <option value="1">Connected</option>
                                        <option value="2">Disconnected</option>
                                        <option value="3">Not Reachable</option>
                                        <option value="3">Invalid No</option>

                                     </select> 

                                     </div>

                                </form>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-primary">Save</button>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Modal assign*/}

                <div class="modal fade" id="assignModal" tabindex="-1" aria-labelledby="assignModalLabel" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h1 class="modal-title fs-3" id="assignModalLabel">Assign</h1>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <form>
                                <div class="mb-3">
                                <label for="searchInput" class="form-label">Search:</label>
                                <input type="text" class="form-control" id="searchInput" placeholder="Type to search..."/>
                                <ul id="results" class="list-group mt-2"></ul> 
                                </div>

                                </form>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-primary">Assign</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Modal Re-assign*/}

                <div class="modal fade" id="reassignModal" tabindex="-1" aria-labelledby="reassignModalLabel" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h1 class="modal-title fs-3" id="reassignModalLabel">Re-ssign</h1>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <form>
                                <div class="mb-3">
                                <label for="searchInput" class="form-label">Search:</label>
                                <input type="text" class="form-control" id="searchInput" placeholder="Type to search..."/>
                                <ul id="results" class="list-group mt-2"></ul> 
                                </div>

                                </form>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-primary">Re-assign</button>
                            </div>
                        </div>
                    </div>
                </div>





            </div>

        </>


    )
}

export default ViewProfile