import AppSidebar from "../../components/AppSidebar"
import AppHeader from "../../components/AppHeader"
import PageHeader from "../../components/PageHeader"
import ProductService from "../../services/ProductService"
import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { BsFillTrashFill } from "react-icons/bs";
import { FaEye } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify"
import ViewProductModal from "./ViewProductModal"
import ConfirmModal from "../../modals/ConfirmModal";
import ImportFile from "../../modals/ImportFile"

const ListProduct = () => {
    const [rows, setRows] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState({});
    const [showEditModal, setShowEditModal] = useState(false);
    const [alert, setAlert] = useState(false);
    const [moduleType, setModuleType] = useState(false);
    const [productId, setProductId] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);


    const fetchProducts = async () => {
        try {
            const products = await ProductService.getAll();
            setRows(products?.data?.data?.data);
        } catch (error) {
            console.error("Error in fetching products", error)
            toast.error(error?.response?.data?.message || error?.message);
            setError(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    const handleEditClick = (products) => {
        setShowEditModal(true);
        setSelectedProduct(products)
    }
    const handleCancel = () => {
        setShowConfirmModal(false);
    }
    const handleDeleteClick = async (product) => {
        try {
            const response = await ProductService.delete(product.id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchProducts();
                setShowConfirmModal(false);
            } else {
                console.error("Error in deleting product", response);
                toast.error(response?.message);
            }

        } catch (error) {
            console.error("Error in deleting product", error)
            toast.error(error?.response?.data?.message || error?.message);
            setError(error);
        }
    }
    const handleDelete = async (id) => {
        if (!id) return;
        setModuleType('product');
        setProductId(id);
        setShowConfirmModal(true);
    }

    const handleClose = () => {
        setShowEditModal(false);
    }
    const handleSave = async (data) => {
        try {
            const response = await ProductService.update(selectedProduct.id, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchProducts();
            }
            setShowEditModal(false);
        } catch (error) {
            console.error("Error in updating product", error)
            toast.error(error?.response?.data?.message || error?.message);
            setError(error);
        }
    }
    const handleButtonClick = () => {
        setShowImportModal(true);
        // Add functionality for showing import popup or navigating to import page
    };
    const handleImport = (file) => {
        setShowImportModal(false);
        // Add functionality for importing file
    };
    const onSubmitImport = async (data) => {
        try {
            const response = await ProductService.import(data);
            if (response.status === 201) {
                toast.success(response?.data?.message);
                fetchProducts();
            }
            setShowImportModal(false);
        } catch (error) {
            console.error("Error in updating product", error)
            setError(error);
            toast.error(error?.response?.data?.message || error?.message);
        }
    }

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Product' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader
                                title="Product"
                                button_label="Create"
                                link_to="/products/create"
                                className="btn btn-sm btn-primary me-2"
                                button_label1="Import"
                                buttonAttributes1={{ onClick: handleButtonClick}}
                                 className1="btn btn-sm btn-secondary"
                                />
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
                                                        <th scope="col">Category</th>
                                                        <th scope="col">Type</th>
                                                        <th scope="col">ID Code</th>
                                                        <th scope="col">SKU</th>
                                                        <th scope="col">Status</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Array.isArray(rows) && rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={row.id}>
                                                                <th scope="row">{index + 1}</th>
                                                                <td> <NavLink to={`/products/${row.id}/edit`}>{row.name}</NavLink></td>
                                                                <td>{row.category?.name}</td>
                                                                <td>{row.type}</td>
                                                                <td>{row.identification_code}</td>
                                                                <td>{row.sku}</td>
                                                                <td>{row.status}</td>
                                                                <td><Link to='' onClick={() => handleEditClick(row)}><FaEye /></Link> | <Link to='' onClick={() => handleDelete(row)}><BsFillTrashFill /></Link></td>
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
            <ViewProductModal data={selectedProduct} show={showEditModal} handleClose={handleClose} handleSave={handleSave} />
            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={handleCancel}
                    onConfirm={handleDeleteClick}
                    id={productId}
                    heading='Delete Product'
                    content='Are you sure you want to delete this product?'
                    type={moduleType} />
            )
            }
            {showImportModal && (
                <ImportFile
                    show={showImportModal}
                    handleClose={() => setShowImportModal(false)}
                    handleImport={handleImport}
                    onSubmitImport={onSubmitImport}
                />
            )}
            <ToastContainer />
        </>
    )
}

export default ListProduct