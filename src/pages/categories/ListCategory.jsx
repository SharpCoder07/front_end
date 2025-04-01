import AppSidebar from "../../components/AppSidebar";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import { useEffect, useState, useMemo } from "react";
import CategoryService from "../../services/CategoryService";
import { toast, ToastContainer } from "react-toastify";
import ConfirmModal from "../../modals/ConfirmModal";
import Pagination from '../../components/Pagination';
import CommonTable from '../../components/CommonTable';

const ListCategory = () => {

    const [searchTerm, setSearchTerm] = useState('');
    const [itemsPerPage, setItemsPerPage] = useState('10');
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState({
        name: '',
    });
    const columns = [
        { Header: '', accessor: '', sample: 'Sample Data' },
        { Header: 'ID', accessor: 'id', sample: 'Sample Data' },
        { Header: 'Name', accessor: 'name', sample: 'Sample Data' },
        { Header: 'Description', accessor: 'description', sample: 'Sample Data' }
    ];
    const [appliedFilters, setAppliedFilters] = useState(filters);
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [alert, setAlert] = useState(false);
    const [error, setError] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [selectedRows, setSelectedRows] = useState([]);

    const fetchCategories = async () => {
        try {
            const response = await CategoryService.getAll();
            setRows(response?.data?.data);
        } catch (error) {
            console.error("Error in fetching categories", error)
            toast.error("Error in fetching categories")
            setError(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
        const timer = setTimeout(() => {
            setAlert(false);
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    const handleDelete = async (ids) => {
        try {

            for (const id of ids) {
                await CategoryService.delete(id);
            }
            setRows(prevRows => prevRows.filter(row => !ids.includes(row.id)));
            setShowConfirmModal(false);
            setSelectedRows([]);
        } catch (error) {
            console.error('Error deleting records:', error);
        }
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
        fetchCategories();
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        setAppliedFilters(filters);
    };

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

    const filteredRows = useMemo(() => {
        return rows.filter(row => {
            const matchesSearch = searchTerm === '' ||
                row?.name?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesName = !appliedFilters?.name || row?.name?.toLowerCase().includes(appliedFilters?.name?.toLowerCase());
            return matchesSearch && matchesName;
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
                                            basePath="categories"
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
                                                heading='Delete Category'
                                                content='Are you sure you want to delete this category?'
                                                type="categories"
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListCategory;