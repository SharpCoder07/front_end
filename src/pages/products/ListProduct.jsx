import AppSidebar from "../../components/AppSidebar"
import AppHeader from "../../components/AppHeader"
import PageHeader from "../../components/PageHeader"
import ProductService from "../../services/ProductService"
import { useEffect, useState, useMemo } from "react"
import { ToastContainer, toast } from "react-toastify"
import ViewProductModal from "./ViewProductModal"
import ConfirmModal from "../../modals/ConfirmModal";
import ImportFile from "../../modals/ImportFile"
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';
const ListProduct = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [itemsPerPage, setItemsPerPage] = useState('10');
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        name: '',
        type: '',
        sku: '',
        status: '',
    });
    const columns = [
        { Header: '', accessor: '', sample: 'Sample Data' },
        { Header: 'ID', accessor: 'id', sample: 'Sample Data' },
        { Header: 'Name', accessor: 'name', sample: 'Sample Data' },
        { Header: 'Category', accessor: 'category.name', sample: 'Sample Data' },
        { Header: 'Type', accessor: 'type', sample: 'Sample Data' },
        { Header: 'ID Code', accessor: 'identification_code', sample: 'Sample Data' },
        { Header: 'SKU', accessor: 'sku', sample: 'Sample Data' },
        { Header: 'Status', accessor: 'status', sample: 'Sample Data' },
        { Header: 'Action', accessor: 'action', sample: 'Sample Data' },

    ];
    const [appliedFilters, setAppliedFilters] = useState(filters);
    const [selectedRows, setSelectedRows] = useState([]);
    const [rows, setRows] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState({});
    const [showEditModal, setShowEditModal] = useState(false);
    const [alert, setAlert] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);

    const fetchProducts = async () => {
        try {
            const products = await ProductService.getAll();
            console.log(products.data.data)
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

    const handleSelectAllChange = (e) => {
        const isChecked = e.target.checked;
        if (isChecked && filteredRows.length > 0) {
            setSelectedRows(filteredRows.map(row => row.id));
            setShowConfirmModal(true);
        } else {
            setSelectedRows([]);
            setShowConfirmModal(false);
        }
    };

    const handleCheckboxChange = (rowId) => {
        setSelectedRows(prevSelectedRows =>
            prevSelectedRows.includes(rowId)
                ? prevSelectedRows.filter(id => id !== rowId)
                : [...prevSelectedRows, rowId]
        );

        if (!selectedRows.includes(rowId)) {
            setShowConfirmModal(true);
        } else if (selectedRows.length === 1) {
            setShowConfirmModal(false);
        }
    };

    const handleDelete = async (ids) => {
        try {

            for (const id of ids) {
                await ProductService.delete(id);
            }
            setRows(prevRows => prevRows.filter(row => !ids.includes(row.id)));
            setShowConfirmModal(false);
            setSelectedRows([]);
        } catch (error) {
            console.error('Error deleting records:', error);
        }
    };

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

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(e.target.value);
        setCurrentPage(1);
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prevFilters => ({
            ...prevFilters,
            [name]: value,
        }));
    };

    const handleReset = () => {
        setFilters();
        setAppliedFilters();
        fetchProducts();
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        setAppliedFilters(filters);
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

    const filteredRows = useMemo(() => {
        return rows.filter(row => {
            const matchesSearch = searchTerm === '' ||
                row?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.category?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                row?.identification_code?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesName = !appliedFilters?.name || row?.name?.toLowerCase().includes(appliedFilters?.name?.toLowerCase());
            const matchesCategory = !appliedFilters?.category || row?.category?.name?.toLowerCase().includes(appliedFilters?.category?.toLowerCase());
            const matchesType = !appliedFilters?.type || row?.type?.toLowerCase().includes(appliedFilters?.type?.toLowerCase());
            const matchesSku = !appliedFilters?.sku || row?.sku?.toLowerCase().includes(appliedFilters?.sku?.toLowerCase());
            const matchesStatus = !appliedFilters?.status || row?.status?.includes(appliedFilters?.status);
            const matchesIdcode = !appliedFilters?.identification_code || row?.identification_code?.toString().includes(appliedFilters?.identification_code);

            return matchesSearch && matchesName && matchesCategory && matchesType && matchesSku && matchesStatus && matchesIdcode;
        });
    }, [searchTerm, appliedFilters, rows]);

    const paginatedRows = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = itemsPerPage === 'All' ? filteredRows.length : startIndex + parseInt(itemsPerPage, 10);
        return filteredRows.slice(startIndex, endIndex);
    }, [filteredRows, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredRows.length / (itemsPerPage === 'All' ? filteredRows.length : parseInt(itemsPerPage, 10)));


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
                                buttonAttributes1={{ onClick: handleButtonClick }}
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
                                                    <form>
                                                        <div className="input-group input-group-flush input-group-merge input-group-reverse">
                                                            <input
                                                                className="form-control list-search"
                                                                type="search"
                                                                placeholder="Search"
                                                                value={searchTerm}
                                                                onChange={handleSearchChange}
                                                            />
                                                            <span className="input-group-text">
                                                                <i className="fe fe-search" />
                                                            </span>
                                                        </div>
                                                    </form>
                                                </div>
                                                <div className="col-auto me-n3">
                                                    <form>
                                                        <select
                                                            className="form-select form-select-sm form-control-flush"
                                                            value={itemsPerPage}
                                                            onChange={handleItemsPerPageChange}
                                                        >
                                                            <option value="5">5 per page</option>
                                                            <option value="10">10 per page</option>
                                                            <option value="All">All Records</option>
                                                        </select>
                                                    </form>
                                                </div>
                                                <div className="col-auto">
                                                    <div className="dropdown">
                                                        <button
                                                            className="btn btn-sm btn-white"
                                                            type="button"
                                                            data-bs-toggle="dropdown"
                                                            data-bs-auto-close="true"
                                                            aria-haspopup="true"
                                                            aria-expanded="false"
                                                        >
                                                            <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                                                        </button>
                                                        <form className="dropdown-menu dropdown-menu-end dropdown-menu-card" style={{ width: '550px' }} onSubmit={handleFilterSubmit}>
                                                            <div className="card-header">
                                                                <h4 className="card-header-title">Filters</h4>
                                                            </div>
                                                            <div className="card-body">
                                                                <div className="list-group list-group-flush mt-n4">
                                                                    {/* First Row - Name and Category */}
                                                                    <div className="list-group-item">
                                                                        <div className="row">
                                                                            <div className="col-12 col-md-6 mb-3 mb-md-0">
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control"
                                                                                    name="name"
                                                                                    value={filters?.name || ''}
                                                                                    onChange={handleFilterChange}
                                                                                    placeholder="Enter name"
                                                                                />
                                                                            </div>
                                                                            <div className="col-12 col-md-6 mb-3 mb-md-0">
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control"
                                                                                    name="category"
                                                                                    value={filters?.category || ''}
                                                                                    onChange={handleFilterChange}
                                                                                    placeholder="Enter Category"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                 {/* Second Row - Type and Id code */}
                                                                    <div className="list-group-item">
                                                                        <div className="row">
                                                                            <div className="col-12 col-md-6 mb-3 mb-md-0">
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control"
                                                                                    name="type"
                                                                                    value={filters?.type || ''}
                                                                                    onChange={handleFilterChange}
                                                                                    placeholder="Enter Type"
                                                                                />
                                                                            </div>
                                                                            <div className="col-12 col-md-6">
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control"
                                                                                    name="id code"
                                                                                    value={filters?.identification_code || ''}
                                                                                    onChange={handleFilterChange}
                                                                                    placeholder="Enter ID Code"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    {/* Third Row - Sku and Status */}
                                                                    <div className="list-group-item">
                                                                        <div className="row">
                                                                            <div className="col-12 col-md-6 mb-3 mb-md-0">
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control"
                                                                                    name="sku"
                                                                                    value={filters?.sku || ''}
                                                                                    onChange={handleFilterChange}
                                                                                    placeholder="Enter SKU"
                                                                                />
                                                                            </div>
                                                                            <div className="col-12 col-md-6">
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control"
                                                                                    name="status"
                                                                                    value={filters?.status || ''}
                                                                                    onChange={handleFilterChange}
                                                                                    placeholder="Enter Status"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                </div>
                                                            </div>

                                                            <div className="card-footer">
                                                                <button className="btn btn-sm btn-primary" type="submit">Apply</button>
                                                                <button className="btn btn-sm btn-secondary ms-2" type="button" onClick={handleReset}>Reset
                                                                </button>
                                                            </div>
                                                        </form>

                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Common Table component*/}
                                        <CommonTable
                                            loading={loading}
                                            paginatedRows={paginatedRows}
                                            rows={rows}
                                            columns={columns}
                                            onSelectAllChange={handleSelectAllChange}
                                            selectedRows={selectedRows}
                                            onCheckboxChange={handleCheckboxChange}
                                            setSelectedRows={setSelectedRows}
                                            setShowConfirmModal={setShowConfirmModal}
                                            handleEditClick={handleEditClick}
                                            basePath="products"
                                            showLimitedOptions={true}
                                        />
                                        <ToastContainer />

                                        {/* Pagination Component */}
                                        <Pagination
                                            currentPage={currentPage}
                                            totalPages={totalPages}
                                            setCurrentPage={setCurrentPage}
                                        />

                                        {/* Confirm Modal */}
                                        {showConfirmModal && (
                                            <ConfirmModal
                                                show={showConfirmModal}
                                                onCancel={() => {
                                                    setShowConfirmModal(false);
                                                    setSelectedRows([]);
                                                }}
                                                onConfirm={() => handleDelete(selectedRows)}
                                                id={selectedRows}
                                                heading='Delete Product'
                                                content='Are you sure you want to delete this product?'
                                                type="products"
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ViewProductModal data={selectedProduct} show={showEditModal} handleClose={handleClose} handleSave={handleSave} />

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