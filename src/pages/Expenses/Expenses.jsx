import { useState } from "react"
import AppHeader from "../../components/AppHeader"
import AppSidebar from "../../components/Sidebars/AppSidebar"
import Filters from "../../components/Filters"
import PageHeader from "../../components/PageHeader"
import UseDebounce from "../../hooks/UseDebounce"
import { DebounceDelay, PageLimit } from "../../utils/ConstantUtils"
import SidebarContainer from "../../components/Sidebars/SidebarContainer"
import { useSidebar } from "../../contexts/SidebarContext"

const Expenses = () => {
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const [appliedFilters, setAppliedFilters] = useState({});
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [user, setUser] = useState({});
  const { showFullSidebar } = useSidebar();

  const handleUserData = (user) => {
    setUser(user);
  }
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  }
  const handleItemsPerPageChange = (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  }

  const filterFields = [
    { name: 'name', placeholder: 'Name', Dropdown: "yes" },
  ]

  const handleApplyFilters = (filters) => {
    setCurrentPage(1);
    setAppliedFilters(filters);
  }
  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader title="Visit Expenses" button_label="Create" link_to="create" className="btn btn-sm btn-primary" user={user}
                module="expenses" />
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
                            <th scope="col">Visit Type</th>
                            <th scope="col">Amount</th>
                            <th scope="col">Image</th>
                            <th scope="col">Travelled By</th>
                            <th scope="col">Status</th>
                            <th scope="col">Action</th>
                          </tr>
                        </thead>
                        <tbody></tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Expenses