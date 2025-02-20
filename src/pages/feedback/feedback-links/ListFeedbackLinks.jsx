import React, { useEffect, useState } from 'react'
import AppSidebar from '../../../components/AppSidebar';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import { ToastContainer, toast } from 'react-toastify';
import  FeedbackLinkService  from '../../../services/FeedbackLinkService';
import { NavLink } from 'react-router-dom';
import  Pagination  from '../../../components/Pagination';
import { FaRegCopy } from "react-icons/fa";

const ListFeedbackLinks = () => {
    const [loading, setLoading] = useState(false);
    const [rows, setRows] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchFeedbacks = async () => {
        setLoading(true);
        try {
            const response = await FeedbackLinkService.getAll();
            if (response.status === 200) {
                setRows(response?.data?.data);
                setTotalPages(response?.data?.data?.meta?.totalPages);
                setCurrentPage(response?.data?.data?.meta?.currentPage);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetchFeedbacks();
    }, []);

    const handleCopyLink = async (link) => {
        if (!link) {
            toast.error("No link available to copy");
            return;
        }
        navigator.clipboard.writeText(link)
            .then(() => toast.success("Link copied to clipboard!"))
            .catch(() => toast.error("Failed to copy link"));
    };
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Feedbacks' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Feedbacks" className="btn btn-primary btn-sm" button_label="Add New" link_to="create" />
                            <div className="tab-content">
                                <div className="tab-pane fade show active" id="feedbackListPane" role="tabpanel" aria-labelledby="feedbackListTab">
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
                                                        <th scope="col">Customer Name</th>
                                                        <th scope="col">Product Name</th>
                                                        <th scope="col">Link</th>
                                                        <th scope="col">Status</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={row.id}>
                                                                <td>{index + 1}</td>
                                                                <td>{<NavLink to={`/feedbacks/${row.id}/view`}>{row?.customer?.company}</NavLink>}</td>
                                                                <td>{row?.product?.name || "N/A"}</td>
                                                                <td>{row?.link || "N/A"}</td>
                                                                <td>
                                                                    <span className={`badge bg-${row.status === 'active' ? 'success' : 'danger'}`}>{row.status}</span>
                                                                </td>
                                                                <td>
                                                                    <button className="btn btn-sm btn-primary btn-sm" title='Copy Link'  onClick={() => handleCopyLink(row.link)}><FaRegCopy /></button>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="7" className="text-center">No records found</td>
                                                        </tr>
                                                    )}

                                                </tbody>
                                            </table>
                                        </div>
                                            <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage}/>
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

export default ListFeedbackLinks