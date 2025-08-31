import { useEffect, useState, useCallback } from 'react'
import AppHeader from '../../../components/AppHeader'
import PageHeader from '../../../components/PageHeader'
import ConfigurationService from '../../../services/ConfigurationsServices';
import { BsPencil } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import {toast} from 'react-toastify';
import ConfirmModal from '../../../modals/ConfirmModal';
import UpdateFeedbackSettings from './UpdateFeedbackSettings';
import Pagination from '../../../components/Pagination';
import UseDebounce from '../../../hooks/UseDebounce';
import { PageLimit } from '../../../utils/ConstantUtils';
import { DebounceDelay } from '../../../utils/ConstantUtils';
import Filters from '../../../components/Filters';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';
import DateRange from '../../../components/DateRange';
import { MdClose } from "react-icons/md";

const FeedbackSettings = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [feedbackId, setFeedbackId] = useState(null);
    const moduleType = "feedback-settings";
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [feedbackData, setFeedbackData] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const pageLimit = PageLimit || 20;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const [appliedFilters, setAppliedFilters] = useState({});
    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
    const { showFullSidebar } = useSidebar();
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
    const fetchFeedbackSettings = useCallback(async () => {
        setLoading(true);
        try {
            const params = {
                limit: itemsPerPage,
                search: debouncedSearchTerm,
                offset: offset,
                filters: appliedFilters
            };

            // If date range selected, merge it into filters
            if (dateRange.startDate && dateRange.endDate) {
                params.filters["filters[start_date]"] = dateRange.startDate;
                params.filters["filters[end_date]"] = dateRange.endDate;
            } else {
                delete params.filters["filters[start_date]"];
                delete params.filters["filters[end_date]"];
            }

            const response = await ConfigurationService.getAllConfiguration(params);
            if (response.status === 200) {
                setRows(response?.data?.data?.configuration);
                setTotalPages(response?.data?.data?.totalPages);
                setCurrentPage(response?.data?.data?.currentPage);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while getting configurations.');
            console.error('Error in getting configurations.', error);
        }
         finally {
            setLoading(false);
        }
    }, [currentPage, itemsPerPage, debouncedSearchTerm, offset, appliedFilters,setCurrentPage, dateRange.startDate, dateRange.endDate]);

    useEffect(() => {
        fetchFeedbackSettings();
    }, [appliedFilters, fetchFeedbackSettings, dateRange, setCurrentPage]);

    const handleResetDateRange = () => {
        setDateRange({ startDate: null, endDate: null });
    };

    const handleEditClick = async (row) => {
        if (!row.id) return;
        try {
            const response = await ConfigurationService.getConfiguration(row.id);
            if (response.status === 200) {
                setFeedbackData(response?.data?.data);
                setShowUpdateModal(true);
                setFeedbackId(row.id);
            }
        } catch (error) {
             toast.error(error?.response?.data?.message || error?.message || 'Error while getting configuration.');
            console.error('Error in getting configuration.', error);
        }
    }
    const handleDeleteClick = async (row) => {
        setFeedbackId(row.id);
        setShowConfirmModal(true);
    }
    const handleDelete = async (id) => {
        try {
            const response = await ConfigurationService.deleteConfiguration(id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchFeedbackSettings();
                setShowConfirmModal(false);

            }
        } catch (error) {
             toast.error(error?.response?.data?.message || error?.message || 'Error while deleting configuration.');
             console.error('Error in deleting configuration.', error);
        }
    }
    const handleCancel = () => {
        setShowConfirmModal(false);
        setShowUpdateModal(false);
    }
    const onSubmit = async (data) => {
        try {
            data.type = moduleType;
            data.value = [data.value];
            const response = await ConfigurationService.updateConfiguration(feedbackId, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                fetchFeedbackSettings();
                setShowUpdateModal(false);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while updating configurations.');
            console.error('Error in updating configurations.', error);
        }
    }

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleItemsPerPageChange = (e) => {
        setCurrentPage(1);
        setPageLimit(e.target.value);
    };
    const filterFields = [
        { name: "name", placeholder: "Name" },
        { name: "type", placeholder: "Type" },
        { name: "status", placeholder: "Status" },
        { name: "value", placeholder: "Value" },
    ];
    const handleApplyFilters = (filters) => {
        setAppliedFilters(filters);
        console.log("Applied Filters:", filters);
    };

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
            <AppHeader userData={handleUserData}/>
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Feedback Settings" button_label="Create" link_to="create" className="btn btn-primary btn-sm"  user={user}
                            module="feedback" />
                            <div className="tab-content">
                                <div className="tab-pane fade show active" id="contactsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                    <div className="card">
                                        <div className="d-md-none mb-3 d-flex">
                                            <DateRange value={dateRange} onDateChange={setDateRange} />
                                            {dateRange?.startDate && dateRange?.endDate && (
                                                <MdClose
                                                    size={30}
                                                    className="text-danger custom-cursor-pointer"
                                                    title="Reset Date Range"
                                                    onClick={handleResetDateRange}
                                                />
                                            )}
                                        </div>
                                        <div className="card-header">
                                            <div className="row align-items-center">
                                                <div className="col-12 col-md-4 d-none d-md-block">
                                                    <div className="d-flex align-items-center">
                                                        <label className="me-2 mb-0 fw-bold text-secondary">Duration </label>
                                                        <DateRange value={dateRange} onDateChange={setDateRange} />
                                                        {dateRange?.startDate && dateRange?.endDate && (
                                                            <MdClose
                                                                size={30}
                                                                className="text-danger custom-cursor-pointer"
                                                                title="Reset Date Range"
                                                                onClick={handleResetDateRange}
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col">
                                                    <div className="input-group input-group-flush input-group-merge input-group-reverse">
                                                        <input
                                                            className="form-control list-search border border-light ps-2"
                                                            type="search"
                                                            placeholder="Start typing to search"
                                                            value={searchTerm}
                                                            onChange={handleSearchChange}
                                                        />
                                                        <span className="input-group-text bg-light">
                                                            <i className="fe fe-search ps-3" />
                                                        </span>
                                                    </div>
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
                                                    <Filters filterFields={filterFields} onApplyFilters={handleApplyFilters} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="table-responsive">
                                            {loading && (
                                                <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                                                    <div className="spinner-border text-primary" role="status">
                                                        <span className="visually-hidden">Loading...</span>
                                                    </div>
                                                </div>
                                            )}
                                            <table className="table table-sm table-nowrap">
                                                <thead>
                                                    <tr>
                                                        <th scope="col">#</th>
                                                        <th scope="col">Name</th>
                                                        <th scope="col">Value</th>
                                                        <th scope="col">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Array.isArray(rows) && rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={row.id}>
                                                                <td>{index + 1}</td>
                                                                <td>{row?.name}</td>
                                                                <td><pre>{JSON.stringify(row.value)}</pre></td>
                                                                <td><Link to='' onClick={() => handleEditClick(row)}><BsPencil /></Link> </td>
                                                                {/* | <Link to='' onClick={() => handleDeleteClick(row)}><BsFillTrashFill /></Link> */}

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
            {showConfirmModal && (
                <ConfirmModal show={showConfirmModal}
                    onCancel={handleCancel}
                    onConfirm={handleDelete}
                    id={feedbackId}
                    heading="Feedback Settings"
                    content="Are you sure you want to delete this setting ?"
                    type={moduleType} />
            )
            }
            {showUpdateModal && (
                <UpdateFeedbackSettings
                    show={showUpdateModal}
                    handleClose={handleCancel}
                    onSubmit={onSubmit}
                    data={feedbackData}
                />
            )}

        </>
    )
}

export default FeedbackSettings