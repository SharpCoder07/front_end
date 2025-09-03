import { useState, useEffect, useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import CustomersService from "../../services/CustomersService";
import { toast } from 'react-toastify';
import CommonTable from '../../components/CommonTable';
import Pagination from '../../components/Pagination';
import Filters from '../../components/Filters';
import UseDebounce from '../../hooks/UseDebounce';
import { PageLimit } from '../../utils/ConstantUtils';
import { DebounceDelay } from '../../utils/ConstantUtils';
import Import from '../../modals/Import';
import ConfirmModal from '../../modals/ConfirmModal';
import usePreservedFilters from '../../hooks/usePreservedFilters';
import Kanban from '../../components/kanban';
import { PiSquaresFour } from "react-icons/pi";
import { MdFormatListBulleted, MdOutlineKeyboardDoubleArrowRight, MdClose } from "react-icons/md";
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import { Link } from 'react-router-dom';
import MaskedField from '../../components/MaskedField';
import { customerStatusOptions } from '../../utils/OptionUtils';
import ColumnSelector from '../../components/ColumnSelector';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';
import { RiPassExpiredLine } from "react-icons/ri";
import { FaShoppingCart, FaBan} from "react-icons/fa";



const Customer = () => {
  const { appliedFilters, currentPage, setCurrentPage, searchTerm, setSearchTerm, handleFilterSubmit, isReady } = usePreservedFilters("/customers");
  const [totalPages, setTotalPages] = useState(1);
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [customerId, setCustomerId] = useState(null);
  const [superAdmin, setSuperAdmin] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showFullSidebar } = useSidebar();
  const [user, setUser] = useState({});
  const [sortConfig, setSortConfig] = useState({ sortBy: '', sortOrder: '' });
  const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
  const [tab, setTab] = useState('all');

  const columns = [
    { Header: '', accessor: '' },
    { Header: 'S No.', accessor: 'id' },
    { Header: 'Company', accessor: 'company', freeze: true },
    { Header: 'Company Type', accessor: 'company_type' },
    { Header: 'Category', accessor: 'customCategory.name' },
    { Header: 'Phone No', accessor: 'phone' },
    { Header: 'Official Email', accessor: 'official_email' },
    { Header: 'Currency', accessor: 'currency' },
    { Header: 'City', accessor: 'city' },
    { Header: 'State', accessor: 'state' },
    { Header: 'Country', accessor: 'country' },
    { Header: 'Status', accessor: 'status' },
    { Header: 'Created By', accessor: 'createdBy' },
    { Header: 'Created At', accessor: 'createdAt', sortBy: 'createdAt', sortable: true, },
    { Header: 'Action', accessor: 'action', buttons: ['delete'] },

  ];
  const [visibleColumns, setVisibleColumns] = useState(columns.map(col => ({ ...col, visible: col.visible ?? true })));


  const handleUserData = (user) => {
    setUser(user);
    setSuperAdmin(user?.is_super_admin || false);
  }
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'kanban'
  const [kanbanData, setKanbanData] = useState({});
  const statusColumn = [
    'active', 'inactive', 'blacklisted',
  ];

  const handleSortChange = (newSortConfig) => {
    setSortConfig(newSortConfig);
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset,
        filters: appliedFilters,
        sortBy: sortConfig.sortBy,
        sortOrder: sortConfig.sortOrder,
        order: tab,
      }

      // If date range selected, merge it into filters
      if (dateRange.startDate && dateRange.endDate) {
        params.filters["filters[start_date]"] = dateRange.startDate;
        params.filters["filters[end_date]"] = dateRange.endDate;
      } else {
        delete params.filters["filters[start_date]"];
        delete params.filters["filters[end_date]"];
      }

      // For Kanban view
      if (viewMode === 'kanban') {
        params.groupBy = 'status';
      }
      const response = await CustomersService.getAll(params);
      if (response.status === 200 && response.data.success) {
        const data = response?.data?.data;
        if (viewMode === 'kanban') {
          setKanbanData(data?.customers || {});
        } else {
          setKanbanData({});
          setRows(data?.customers);
          setTotalPages(data?.totalPages);
          const backendPage = data?.currentPage;
          if (typeof backendPage === 'number' && backendPage !== currentPage) {
            setCurrentPage(backendPage);
          }
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching customer data:');
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, [itemsPerPage, debouncedSearchTerm, offset, appliedFilters, sortConfig.sortBy, sortConfig.sortOrder, tab, dateRange.startDate, dateRange.endDate, viewMode, currentPage, setCurrentPage]);

  useEffect(() => {
    if (isReady) {
      fetchData();
    }
  }, [fetchData, isReady, dateRange, setCurrentPage]);

  const handleResetDateRange = () => {
    setDateRange({ startDate: null, endDate: null });
  };

  const [visibleField, setVisibleField] = useState({
    type: null,   // 'email' or 'phone'
    id: null      // item id
  });

  const toggleVisibility = (id, field) => {
    setVisibleField((prev) => {
      // If the same item/field is already visible, hide it
      if (prev.id === id && prev.type === field) {
        return { id: null, type: null };
      }
      // Otherwise, show the new one and hide others
      return { id, type: field };
    });
  };

  const renderCard = (item) => {
    return (
      <div className="card-body pt-3 pb-2 px-3">
        <div>
          <h4 className="mb-2 fs-5 text-primary">{item?.company || 'N/A'}</h4>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <h4 className=" fs-5 mb-0">Phone :</h4>
          <h5 className="text-secondary fw-normal mb-0">
            <MaskedField
              value={item.phone || item.mobile_no || 'N/A'}
              isUnmasked={visibleField.id === item.id && visibleField.type === 'phone'}
              onToggle={() => toggleVisibility(item.id, 'phone')}
              maskFn={maskPhone}
            />
          </h5>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <h4 className="fs-5 mb-0">Email :</h4>
          <h5 className="text-secondary fw-normal mb-0">
            <MaskedField
              value={item.official_email || 'N/A'}
              isUnmasked={visibleField.id === item.id && visibleField.type === 'email'}
              onToggle={() => toggleVisibility(item.id, 'email')}
              maskFn={maskEmail}
            />
          </h5>
        </div>
        <div className="text-end py-2">
          <Link to={`/customer/${item.id}`} className="btn btn-sm btn-outline-primary rounded-pill border-0 fs-6">
            View More <MdOutlineKeyboardDoubleArrowRight />
          </Link>
        </div>
      </div>
    );
  };


  const handleStatusChange = async (customer, fromStatus, toStatus) => {
    try {
      await CustomersService.changeStatus(customer.id, {
        data: { status: toStatus }
      });

      // Update UI after success
      setKanbanData(prev => {
        const updated = { ...prev };
        updated[fromStatus] = (updated[fromStatus] || []).filter(item => item.id !== customer.id);
        updated[toStatus] = [customer, ...(updated[toStatus] || [])];
        return updated;
      });
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  };


  const filterFields = [
    { name: 'company', placeholder: 'Company Name', Dropdown: "yes" },
    { name: 'gst_no', placeholder: 'GST No', Dropdown: "yes" },
    { name: 'phone', placeholder: 'Phone No', Dropdown: "yes" },
    { name: 'official_email', placeholder: 'Official Email', Dropdown: "yes" },
    { name: 'website', placeholder: 'Website', Dropdown: "no" },
    { name: 'currency', placeholder: 'Currency', Dropdown: "yes" },
    { name: 'city', placeholder: 'City', Dropdown: "yes" },
    { name: 'industry_type', placeholder: 'Industry Type', Dropdown: "yes" },
    { name: 'created_by', placeholder: 'Created By', Dropdown: "yes" },
    { name: 'product_id', placeholder: 'Product Name', Dropdown: "yes" },
    { name: 'status', placeholder: 'Status', Dropdown: "yes", options: customerStatusOptions },
    { name: 'tags', placeholder: 'Tags', Dropdown: "no" },
  ];

  const instructions = ["Your file data should be in the format below. The first line of your file should be the column headers as in the table example. Also make sure that your file is UTF-8 to avoid unnecessary encoding problems.",
    "If the column you are trying to import is date, make sure that it is formatted as Y-m-d (e.g., 2024-09-05).",
    "Based on your data unique validation configured options, the lead won't be imported if: Lead company already exists. If you still want to import all data, uncheck all unique validation fields."
  ];


  const handleButtonClick = () => {
    setShowImportModal(true);
  }
  const handleCloseImportModal = () => {
    setShowImportModal(false);
  };

  const handleDelete = async (id) => {
    setCustomerId(id);
    setShowConfirmModal(true);
  }

  const onDelete = async (id) => {
    try {
      const response = await CustomersService.delete(id);
      if (response.status === 200) {
        toast.success(response?.data?.message || 'Customer deleted successfully');
        fetchData();
      }
      return true;
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while deleting customer:');
      console.error('Error deleting customer:', error);
    } finally {
      setShowConfirmModal(false);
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
                title="Customers"
                user={user}
                module="customer"
                buttons={[
                  {
                    label: "Create",
                    to: "create",
                    className: "btn btn-sm btn-primary me-2"
                  },
                  {
                    label: "Import Data",
                    className: "btn btn-sm btn-secondary",
                    attributes: { onClick: handleButtonClick }
                  }
                ]}
                viewToggleButton={
                  <div className="d-flex align-items-center">
                    {/* Table View Button */}
                    <button
                      className={`btn btn-sm me-1 ${viewMode === "table"
                          ? "btn-outline-primary active"
                          : "btn-outline-secondary"
                        }`}
                      onClick={() => {
                        setViewMode("table");
                        setTab("all");
                      }}
                      title="Table View"
                    >
                      <MdFormatListBulleted size={20} />
                    </button>

                    {/* Kanban View Button */}
                    <button
                      className={`btn btn-sm me-1 ${viewMode === "kanban"
                          ? "btn-outline-primary active"
                          : "btn-outline-secondary"
                        }`}
                      onClick={() => setViewMode("kanban")}
                      title="Kanban View"
                    >
                      <PiSquaresFour size={20} />
                    </button>

                    {/* All Customers Button */}
                    <button
                      className={`btn btn-sm me-1 ${tab === "active"
                          ? "btn-outline-primary"
                          : "btn-outline-secondary"
                        }`}
                      onClick={() => setTab("active")}
                      title="Customers With Active Orders"
                    >
                      <FaShoppingCart color="green" size={20} />
                    </button>

                    <button
                      className={`btn btn-sm  me-1 ${tab === "expired"
                          ? "btn-outline-primary"
                          : "btn-outline-secondary"
                        }`}
                      onClick={() => setTab("expired")}
                      title="With Expired Orders"
                    >
                      <RiPassExpiredLine color="red" size={20} />
                    </button>

                    <button
                      className={`btn btn-sm  me-1 ${tab === "inactive"
                          ? "btn-outline-primary"
                          : "btn-outline-secondary"
                        }`}
                      onClick={() => setTab("inactive")}
                      title="Not Active"
                    >
                      <FaBan  color="red" size={20} />
                    </button>
                  </div>
                }
              />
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
                              <option value="100">100 per page</option>
                            </select>
                          </form>
                        </div>
                        <div className="col-auto">
                          {/* Use the Filters component here */}
                          <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={CustomersService.getCustomersFilter} />
                        </div>
                        <div className="col-auto me-n3 position-relative">
                          <ColumnSelector
                            visibleColumns={visibleColumns}
                            setVisibleColumns={setVisibleColumns}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Common Table component*/}
                    {viewMode === 'table' ? (
                      <CommonTable
                        loading={loading}
                        rows={rows}
                        columns={visibleColumns}
                        selectedRows={selectedRows}
                        setSelectedRows={setSelectedRows}
                        basePath="customer"
                        showLimitedOptions={false}
                        offset={offset}
                        showCheckboxes={false}
                        handleDelete={handleDelete}
                        superAdmin={superAdmin}
                        appliedFilters={appliedFilters}
                        currentPage={currentPage}
                        searchTerm={debouncedSearchTerm}
                        statusOptions={customerStatusOptions}
                        sortConfig={sortConfig}
                        onSortChange={handleSortChange}
                      />
                    ) : (
                      <Kanban
                        columnsOrder={statusColumn}
                        groupedItems={kanbanData}
                        loading={loading}
                        onStatusChange={handleStatusChange}
                        maskEmail={maskEmail}
                        maskPhone={maskPhone}
                        renderCard={renderCard}
                      />
                    )}
                    {/* Pagination Component */}
                    {viewMode === 'table' && (
                      <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        setCurrentPage={setCurrentPage}
                      />
                    )}

                    {/* Import Modal */}
                    <Import
                      show={showImportModal}
                      handleClose={handleCloseImportModal}
                      refreshData={fetchData}
                      modalTitle="Import Customers"
                      modalBody="Upload your file here. Make sure that your file is in the correct format."
                      pageHeaderTitle="Import Data"
                      service={CustomersService}
                      columns={columns}
                      instructions={instructions}
                      sampleFileUrl="/assets/sample files/customer_sample_import_file.xlsx"
                      sampleFileName="customer_sample_import_file.xlsx"
                    />

                    {/* Confirmation Modal for Delete */}
                    {showConfirmModal && (
                      <ConfirmModal
                        show={showConfirmModal}
                        onCancel={() => setShowConfirmModal(false)}
                        onConfirm={onDelete}
                        id={customerId}
                        heading="Delete Customer"
                        content="Are you sure you want to delete this customer?"
                        type="customer"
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

export default Customer;
