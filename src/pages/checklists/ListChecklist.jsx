import React, { useState, useEffect, useCallback } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from "../../components/AppHeader"
import PageHeader from '../../components/PageHeader'
import { BsFillTrashFill } from "react-icons/bs";
import { FaEye } from "react-icons/fa";
import { Link, NavLink } from 'react-router-dom';
import CheckListService from '../../services/CheckListService';
import ConfirmModal from "../../modals/ConfirmModal";
import { toast, ToastContainer } from "react-toastify";
import ViewCheckListModal from './ViewCheckListModal';
import Pagination from '../../components/Pagination';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils';
const ListCheckList = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [alert, setAlert] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [checkListId, setCheckListId] = useState(null);
    const [moduleType, setModuleType] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const pageLimit = PageLimit || 20;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const [filters, setFilters] = useState({});
    const [appliedFilters, setAppliedFilters] = useState(filters);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);


    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);

    const fetchCheckLists = useCallback(async () => {
        try {
            setLoading(true);

            const response = await CheckListService.getAll({
                page: currentPage,
                limit: itemsPerPage,
                search: debouncedSearchTerm,
                offset: offset,
                filters: appliedFilters,
            });

            if (response.status === 200) {
                setRows(response?.data?.data?.checklists);
                setTotalPages(response?.data?.data?.totalPages);
                setCurrentPage(response?.data?.data?.currentPage);
            }
        } catch (error) {
            setError(error.message);
            setAlert(true);
        } finally {
            setLoading(false);
        }
    }, [currentPage, itemsPerPage, debouncedSearchTerm, offset, appliedFilters]);

    useEffect(() => {
        fetchCheckLists();
    }, [appliedFilters, fetchCheckLists]);

    const handleCancel = () => setShowConfirmModal(false);
    const handleClose = () => setShowViewModal(false);

    const handleEditClick = (row) => {
        setSelectedGroup(row);
        setShowViewModal(true);
    };

    const handleDeleteClick = (row) => {
        setModuleType('checklist');
        setCheckListId(row.id);
        setShowConfirmModal(true);
    };

    const handleDelete = async (id) => {
        if (!id) return;
        try {
            const response = await CheckListService.delete(id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchCheckLists();
                setShowConfirmModal(false);
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            setError(error);
            toast.error(error.message);
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        setCurrentPage(1);
        setAppliedFilters(filters);
        fetchCheckLists();
        setIsDropdownOpen(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFilters((prevFilters) => ({
            ...prevFilters,
            [name]: value,
        }));
    };

    const handleItemsPerPageChange = (e) => {
        setCurrentPage(1);
        setPageLimit(e.target.value);
    };
    const toggleDropdown = () => {
        setIsDropdownOpen((prev) => !prev);
    };
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="CheckLists" button_label="Create" link_to="create" className="btn btn-sm btn-primary" />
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
                                                                type="text"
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
                                                            <option value="20">20 per page</option>
                                                            <option value="40">40 per page</option>
                                                            <option value="60">60 per page</option>
                                                            <option value="100">100 Records</option>
                                                        </select>
                                                    </form>
                                                </div>
                                                <div className="col-auto">
                                                    <div className="dropdown">
                                                        <button
                                                            className="btn btn-sm btn-white"
                                                            type="button"
                                                            data-bs-toggle="dropdown"
                                                            onClick={toggleDropdown}
                                                            data-bs-auto-close="outside"
                                                            aria-haspopup="true"
                                                            aria-expanded={isDropdownOpen}
                                                            >
                                                            <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                                                        </button>
                                                        <form className="dropdown-menu dropdown-menu-end dropdown-menu-card w-auto h-auto" onSubmit={handleFilterSubmit}>
                                                            <div className="card-header">
                                                                <h4 className="card-header-title">Filters</h4>
                                                            </div>
                                                            <div className="card-body">
                                                                <div className="list-group list-group-flush mt-n4 ">
                                                                    {/* First Row - Name and Label */}
                                                                    <div className="list-group-item">
                                                                        <div className="row">
                                                                            <div className="col-12 col-md-6 mb-3 mb-md-0">
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control"
                                                                                    name="name"
                                                                                    value={filters?.name || ''}
                                                                                    onChange={handleInputChange}
                                                                                    placeholder="Name"
                                                                                />
                                                                            </div>
                                                                            <div className="col-12 col-md-6">
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control"
                                                                                    name="label"
                                                                                    value={filters?.label || ''}
                                                                                    onChange={handleInputChange}
                                                                                    placeholder="Label"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                </div>
                                                            </div>
                                                            <div className="card-footer">
                                                                <button className="btn btn-sm btn-primary" type="submit">Apply</button>
                                                            </div>
                                                        </form>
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
                                                        <th scope="col">Group</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Array.isArray(rows) && rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={`checklist-` + row.id}>
                                                                <th scope="row">{offset + index + 1}</th>
                                                                <td> <NavLink to={`/checklists/${row.id}/edit`}>{row.name}</NavLink></td>
                                                                <td>{row?.label}</td>
                                                                <td>{row?.group?.name}</td>
                                                                <td><Link to='' onClick={() => handleEditClick(row)}><FaEye /></Link> | <Link to='' onClick={() => handleDeleteClick(row)}><BsFillTrashFill /></Link></td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="6" className="text-center">No data available</td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                            <Pagination {...{ currentPage, totalPages, setCurrentPage }} className="pagination justify-content-end" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ViewCheckListModal data={selectedGroup} show={showViewModal} handleClose={handleClose} />
            {showConfirmModal && (
                <ConfirmModal show={showConfirmModal} onCancel={handleCancel} onConfirm={handleDelete} id={checkListId} type={moduleType} heading='Delete Checklist'
                    content='Are you sure you want to delete this checklist?' />
            )
            }
            <ToastContainer />
        </>
    )
}

export default ListCheckList