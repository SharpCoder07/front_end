import { useState, useCallback, useEffect } from 'react'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import { PageLimit } from '../../utils/ConstantUtils'
import Filters from '../../components/Filters'
import ConfigurationService from '../../services/ConfigurationsServices'
import UseDebounce from '../../hooks/UseDebounce'
import Pagination from '../../components/Pagination'
import { DebounceDelay } from '../../utils/ConstantUtils'
import { NavLink } from 'react-router-dom'
import { toast} from 'react-toastify'
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const ListConfiguration = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const pageLimit = PageLimit;
    const [itemsPerPage, setPageLimit] = useState(pageLimit);
    const offset = (currentPage - 1) * itemsPerPage;
    const [appliedFilters, setAppliedFilters] = useState({});
    const [loading, setLoading] = useState(false);
    const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
    const [rows, setRows] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    const handleSearchChange = async e => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    }
    const handleItemsPerPageChange = async (e) => {
        setCurrentPage(1);
        setPageLimit(e.target.value);
    }
    const handleFilterSubmit = async (filters) => {
        setCurrentPage(1);
        setAppliedFilters(filters);

    }
    const filterFields = [
        { name: 'name', placeholder: 'Name', Dropdown: "yes" },
        { name: 'type', placeholder: 'Type', Dropdown: "yes" },
        { name: 'value', placeholder: 'Value', Dropdown: "yes" },
        { name: 'status', placeholder: 'Status', Dropdown: "no" },
    ];

    const fetchAllConfigurations = useCallback(async () => {
        setLoading(true);
        try {
            const response = await ConfigurationService.getAllConfiguration({
                limit: itemsPerPage,
                offset: offset,
                search: debouncedSearchTerm,
                ...appliedFilters
            });
            if (response.status === 200) {
                setRows(response?.data?.data?.configuration);
                setTotalPages(response?.data?.data?.totalPages);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
             toast.error(error?.response?.data?.message || error?.message || 'Error while getting configurations.');
            console.error('Error in getting configurations.', error);
        }
    }, [itemsPerPage, offset, debouncedSearchTerm, appliedFilters]);

    useEffect(() => {
        fetchAllConfigurations();
    }, [fetchAllConfigurations]);
    return (
        <>
                <SidebarContainer />
                <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} title="Configuration"/>
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader title="Configurations" user={user}
                            module="configuration"/>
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
                                            </div>
                                            <div className="col-auto">
                                                <form>
                                                    <select
                                                        className="form-select form-select-sm form-control-flush"
                                                        value={itemsPerPage}
                                                        onChange={handleItemsPerPageChange}
                                                    >
                                                        <option value="20">20 per page</option>
                                                        <option value="40">40 per page</option>
                                                        <option value="60">60 per page</option>
                                                        <option value="100">100 per page</option>

                                                    </select>
                                                </form>
                                            </div>
                                            <div className="col-auto">
                                                <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={ConfigurationService.getCustomerProductsFilter} />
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
                                                        <th scope="col">Type</th>
                                                        <th scope="col">Value</th>
                                                        {/* <th scope="col">Action</th> */}
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {rows.length > 0 ? (
                                                        rows.map((row, index) => (
                                                            <tr key={row.id}>
                                                                <td>{index + 1}</td>
                                                                <td>{row?.name || "N/A"}</td>
                                                                <td>{row?.type || "N/A"}</td>
                                                                <td>{JSON.stringify(row?.value, null, 2) || "N/A"}</td>
                                                                {/* <td>
                                                            <Link to={`/feedback/${row.id}/edit`} className="btn btn-sm btn-primary">Edit</Link>
                                                        </td> */}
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
                                    </div>

                                    <Pagination
                                     currentPage={currentPage}
                                    totalPages={totalPages}
                                    setCurrentPage={setCurrentPage}
                                     />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListConfiguration