import AppSidebar from "../../components/AppSidebar";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import { BsFillTrashFill, BsPencil } from "react-icons/bs";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CategoryService from "../../services/CategoryService";
import { toast, ToastContainer } from "react-toastify";
import ConfirmModal from "../../modals/ConfirmModal";

const ListCategory = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [alert, setAlert] = useState(false);
    const [error, setError] = useState('');
    const [categoryId, setCategoryId] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [moduleType, setModuleType] = useState(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await CategoryService.getAll();
            setRows(response?.data?.data);
        } catch (error) {
            console.error("Error in fetching categories", error)
            setError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
       if (!id) return;
        try {
            const response = await CategoryService.delete(id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchCategories();
                setShowConfirmModal(false);
            } else {
                console.error("Error in deleting category", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            setError(error);
            toast.error(error.message);
            console.log("Error in deleting category", error);
        }
    };
    const handleDeleteClick = (row) => {
        setModuleType('category');
        setCategoryId(row.id);
        setShowConfirmModal(true);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setAlert(false);
        }, 3000);
        return () => clearTimeout(timer);
    })
    const handleCancel = () => {
        setShowConfirmModal(false);
    }
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Categories' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Categories" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
                            {alert && (
                                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                    <strong> {error}!</strong>
                                    <button type="button" onClick={() => setAlert(false)} className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                                </div>
                            )}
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
                                                        <th scope="col">Description</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Array.isArray(rows) && rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={row.id}>
                                                                <th scope="row">{index + 1}</th>
                                                                <td>{row.name}</td>
                                                                <td>{row.description}</td>
                                                                <td><Link to={`/categories/${row.id}/edit`}><BsPencil /></Link> | <Link to='' onClick={() => handleDeleteClick(row)}><BsFillTrashFill /></Link></td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="6" className="text-center">No data available</td>
                                                        </tr>
                                                    )}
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
            { showConfirmModal &&( 
                        <ConfirmModal show={showConfirmModal}
                        onCancel={handleCancel}
                        onConfirm={handleDelete}
                        id={categoryId}
                        heading="Delete Category"
                        content="Are you sure you want to delete this category?"
                        type={moduleType}/>
                    )
                }
            <ToastContainer />
        </>
    );
};

export default ListCategory;