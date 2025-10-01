import React, { useEffect, useCallback } from 'react'
import { useState } from "react"
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import Filters from '../../../components/Filters';
import UseDebounce from '../../../hooks/UseDebounce';
import { DebounceDelay } from '../../../utils/ConstantUtils';
import { PageLimit } from '../../../utils/ConstantUtils';
import { useSidebar } from '../../../contexts/SidebarContext';
import CustomCategoryService from '../../../services/CustomCategoryService';
import Pagination from '../../../components/Pagination';
import CommonTable from '../../../components/CommonTable';
import { activeInactiveStatusOptions} from '../../../utils/OptionUtils';
import { useNavigate } from 'react-router-dom';
import ConfirmModal from '../../../modals/ConfirmModal';
import { toast } from 'react-toastify';
import usePreservedFilters from '../../../hooks/usePreservedFilters';


const ListCustomerCategory = () => {
  const { appliedFilters, currentPage, setCurrentPage, searchTerm, setSearchTerm, handleFilterSubmit } = usePreservedFilters("/custom-categories");
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [user, setUser] = useState({});
  const [rows, setRows] = useState([]);
  const { showFullSidebar } = useSidebar();
  const [superAdmin, setSuperAdmin] = useState(false);
  const navigate = useNavigate();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const columns = [
    { Header: '', accessor: '', sample: 'Sample Data' },
    { Header: '#', accessor: 'id', sample: 'Sample Data' },
    { Header: 'Name', accessor: 'name', sample: 'Sample Data' },
    { Header: 'Parent', accessor: 'parent', sample: 'Sample Data', },
    { Header: 'Status', accessor: 'status', sample: 'Sample Data', },
    { Header: 'Action', accessor: 'action', sample: 'Sample Data', buttons: ['edit', 'delete'] },
  ]

  const handleUserData = (user) => {
    setUser(user);
    setSuperAdmin(user?.is_super_admin || false);
  }

  const fetchCustomerCategories = useCallback(async () => {
    try {
      setLoading(true);
      const response = await CustomCategoryService.getAll({
        offset: offset,
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        filters: appliedFilters || {},
      });
      setRows(response?.data?.data?.categories || []);
      setTotalPages(response?.data?.data?.totalPages || 1);
      const backendPage = response?.data?.data?.currentPage;
      if (typeof backendPage === 'number' && backendPage !== currentPage) {
        setCurrentPage(backendPage);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching custom categories", error);
      toast.error(error?.response?.data?.message || "Error fetching custom categories");
      setLoading(false);
    }
  }, [offset, itemsPerPage, debouncedSearchTerm, appliedFilters, currentPage, setCurrentPage]);

  useEffect(() => {
    fetchCustomerCategories();
  }, [fetchCustomerCategories])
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
    { name: 'status', placeholder: 'Status', Dropdown: "yes" },
  ]

  const handleEditClick = (row) => {
    navigate(`/custom-categories/${row.id}/edit`);
  }

  const handleDelete = (row) => {
    setShowConfirmModal(true);
    setSelectedId(row?.id);
  }

  const onDelete = async () => {
    try {
      const response = await CustomCategoryService.delete(selectedId);
      if (response.status === 200) {
        toast.success(response?.data?.message || 'Customer category deleted successfully.');
        setRows(prevRows => prevRows.filter(row => row.id !== selectedId));
        setShowConfirmModal(false);
      }
    } catch (error) {
      console.error('Error deleting customer category:', error);
      toast.error(error?.response?.data?.message || error?.message || 'Failed to delete customer category. Please try again later.');
    }
  }
  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader
                title="Custom Categories"
                user={user}
                module="customer-category"
                buttons={[
                  {
                    label: "Create",
                    to: "create",
                    className: "btn btn-sm btn-primary"
                  }
                ]}
              />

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
                          <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={CustomCategoryService.getCustomerCategoryFilter} />
                        </div>
                      </div>
                    </div>

                    <CommonTable
                      rows={rows}
                      loading={loading}
                      currentPage={currentPage}
                      totalPages={totalPages}
                      columns={columns}
                      superAdmin={superAdmin}
                      basePath={"custom-categories"}
                      handleEditClick={handleEditClick}
                      handleDelete={handleDelete}
                      showLimitedOptions={true}
                      showCheckboxes={false}
                      statusOptions={activeInactiveStatusOptions}
                      appliedFilters={appliedFilters}
                      searchTerm={searchTerm}
                    />

                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showConfirmModal && (
        <ConfirmModal
          show={showConfirmModal}
          onCancel={() => setShowConfirmModal(false)}
          onConfirm={onDelete}
          heading="Delete Customer Category"
          content="Are you sure you want to delete this customer category?"
          type="customer-category"
        />
      )}
    </>
  )
}

export default ListCustomerCategory