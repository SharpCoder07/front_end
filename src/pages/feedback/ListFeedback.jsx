import React, { useState} from 'react'
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { ToastContainer } from 'react-bootstrap';

const ListFeedback = () => {
    const [loading, setLoading] = useState(false);
  return (
    <>
    <AppSidebar />
    <div className="main-content">
        <AppHeader title='Feedbacks' />
        <div className="container-fluid">
            <div className="row justify-content-center">
                <div className="col-12 ">
                    <PageHeader title="Feedbacks" button_label="Add New" link_to="create" className="btn btn-primary" />
                    <div className="tab-content">
                        <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                            <div className="card">
                                <div className="card-header">
                                    <div className="row align-items-center">
                                        <div className="col">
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
                                    <table className="table table-sm table-nowrap">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">Name</th>
                                                <th scope="col">Label</th>
                                                <th scope="col">Price</th>
                                                <th scope="col">Duration</th>
                                                <th scope="col">Description</th>
                                                <th scope="col">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                           
                                        </tbody>
                                    </table>
                                </div>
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

export default ListFeedback