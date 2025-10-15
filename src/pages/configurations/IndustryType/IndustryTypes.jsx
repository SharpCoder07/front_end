import { useState, useEffect, useCallback } from 'react';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import { toast } from 'react-toastify';
import Pagination from '../../../components/Pagination';
import UseDebounce from '../../../hooks/UseDebounce';
import { PageLimit } from '../../../utils/ConstantUtils';
import { DebounceDelay } from '../../../utils/ConstantUtils';
import CommonTable from '../../../components/CommonTable';
import ConfirmModal from '../../../modals/ConfirmModal';
import IndustryTypeService from '../../../services/IndustryTypeService';
import { activeInactiveStatusOptions } from '../../../utils/OptionUtils';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';
import usePreservedFilters from '../../../hooks/usePreservedFilters';
import { formatLabel } from '../../../utils/FormatLabel';

const IndustryTypes = () => {
  const { currentPage, setCurrentPage, searchTerm, setSearchTerm } = usePreservedFilters("/industry-types");
  const [totalPages, setTotalPages] = useState(1);
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [rows, setRows] = useState([]);
  const [superAdmin, setSuperAdmin] = useState(false);
  const columns = [
    { Header: '', accessor: '' },
    { Header: 'Industry Type', accessor: 'name', redirect: 'toEdit' },
    { Header: 'Status', accessor: 'status' },
    { Header: 'Action', accessor: 'action', buttons: ['delete'] },
  ];
  const { showFullSidebar } = useSidebar();
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
    setSuperAdmin(user?.is_super_admin || false);
  }

  const fetchData = useCallback(async () => {
    console.log("📡 Fetching API...");
    setLoading(true);
    try {
      const params = {
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset,
      };

      const response = await IndustryTypeService.getAll(params);
      if (response?.status === 200 && response?.data?.success) {
        const formattedRows = response?.data?.data?.industrytypes?.map((item) => ({
          ...item,
          name: formatLabel(item.name),
        }));

        setRows(formattedRows || []);
        setTotalPages(response?.data?.data?.totalPages);
      } else {
        toast.error(response?.data?.message || 'Failed to fetch industry types.');
        console.error('Error in fetching industry types data:', response);
        setRows([]);
      }
    } catch (error) {
      console.error('Error fetching industry types', error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, debouncedSearchTerm]);

  useEffect(() => {
    console.log("🔁 useEffect running");
    fetchData();
  }, [fetchData]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  };

  const handleDelete = async (ids) => {
    try {
      let response;
      for (const id of ids) {
        response = await IndustryTypeService.delete(id);
      }
      setRows(prevRows => prevRows?.filter(row => !ids?.includes(row?.id)));
      setShowConfirmModal(false);
      setSelectedRows([]);
      toast.success(response?.data?.message || 'Industry Type deleted successfully.');
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to delete industry type.');
      console.error('Error deleting industry type:', error);
    }
  };

  const handleDeleteClick = (industryType) => {
    setSelectedRows([industryType?.id]);
    setShowConfirmModal(true);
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
                title="Industry Types"
                user={user}
                module="industry-type"
                buttons={[
                  {
                    label: "Create",
                    to: "/industry-types/create",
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
                              <option value="20">20 per page</option>
                              <option value="40">40 per page</option>
                              <option value="60">60 per page</option>
                              <option value="100">100 per page</option>
                            </select>
                          </form>
                        </div>
                      </div>
                    </div>
                    {/* Common Table component*/}
                    <CommonTable
                      loading={loading}
                      rows={rows}
                      columns={columns}
                      selectedRows={selectedRows}
                      setSelectedRows={setSelectedRows}
                      setShowConfirmModal={setShowConfirmModal}
                      offset={offset}
                      currentPage={currentPage}
                      searchTerm={debouncedSearchTerm}
                      basePath="industry-types"
                      showLimitedOptions={true}
                      handleDelete={handleDeleteClick}
                      superAdmin={superAdmin}
                      statusOptions={activeInactiveStatusOptions}
                      showCheckboxes={false}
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
                        heading='Delete Industry Type'
                        content='Are you sure you want to delete this industry type?'
                        type="industry-type"
                      />
                    )}
                    {/* Pagination Component */}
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
      </div>
    </>
  );
};

export default IndustryTypes;
