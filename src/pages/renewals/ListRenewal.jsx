import { useEffect, useState, useCallback } from 'react'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import Filters from '../../components/Filters'
import ListActiveOrder from './ListActiveOrder'
import ListExpiredOrder from './ListExpiredOrder'
import CustomersService from '../../services/CustomersService'
import { PageLimit, DebounceDelay } from '../../utils/ConstantUtils'
import UseDebounce from '../../hooks/UseDebounce'
import { toast } from 'react-toastify'
import Pagination from '../../components/Pagination'
import CreateUpdateProductModal from '../customers/components/modals/CreateUpdateProductModal'
import { useForm } from 'react-hook-form';
import ProductService from '../../services/ProductService'
import CustomerProductService from '../../services/CustomerProductService'
import ConfigurationService from '../../services/ConfigurationsServices'
import { RenewalSettings } from '../../utils/ConstantUtils'
import ViewCustomerOrder from '../customers/components/modals/ViewCustomerOrder'
import CallLog from '../../modals/CallLog'
import CallLogService from '../../services/CallLogService'
import ViewCallLog from './modals/ViewCallLog'
import EditTicketModal from '../customers/components/modals/EditTicketModal'
import { customerOrderStageOptions } from '../../utils/OptionUtils'
import ListIncomingOrder from './ListIncomingOrder'
import ConfirmModal from '../../modals/ConfirmModal'
import ViewAddonAndRenewalModal from '../customers/components/order/modal/ViewAddonAndRenewalModal'
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import DateRange from '../../components/DateRange';
import { MdClose } from "react-icons/md";

const ListRenewal = () => {
  const { register, handleSubmit, setValue, formState: { errors }, control, reset, watch } = useForm();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const pageLimit = PageLimit;
  const [itemsPerPage, setPageLimit] = useState(pageLimit);
  const offset = (currentPage - 1) * itemsPerPage;
  const [appliedFilters, setAppliedFilters] = useState({});
  const debouncedSearchTerm = UseDebounce(searchTerm, DebounceDelay || 100);
  const [activeTab, setActiveTab] = useState('active');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [showEditModal, setShowEditModal] = useState(false);
  const [productList, setProductList] = useState([]);
  const [customerProductData, setCustomerProductData] = useState({});
  const [customerId, setCustomerId] = useState('');
  const [renewalDays, setRenewalDays] = useState(30);
  const [superAdmin, setSuperAdmin] = useState(false);
  const [showCustomerViewModal, setShowCustomerViewModal] = useState(false);
  const [showCallLogModal, setShowCallLogModal] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const today = new Date().toISOString().split('T')[0];
  const [allCallLogs, setAllCallLogs] = useState([]);
  const [showViewCallLogModal, setShowViewCallLogModal] = useState(false);
  const type = 'customer_product';
  const [showStageChangeModal, setShowStageChangeModal] = useState(false);
  const [columnType, setColumnType] = useState('');
  const [vendorList, setVendorList] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showAddonRenewalModal, setShowAddonRenewalModal] = useState(false);
  const [addonProducts, setAddonProducts] = useState([]);
  const [renewalProducts, setRenewalProducts] = useState([]);
  const [tab, setTab] = useState('');
  const [stage, setStage] = useState('');
  const { showFullSidebar } = useSidebar();
  const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });

  const fetchAllProducts = useCallback(async () => {
    setLoading(true)
    try {
      const params = {
        products: activeTab,
        limit: itemsPerPage,
        search: debouncedSearchTerm,
        offset: offset,
        filters: appliedFilters,
      }
      // If date range selected, merge it into filters
      if (dateRange.startDate && dateRange.endDate) {
        params.filters["filters[start_date]"] = dateRange.startDate;
        params.filters["filters[end_date]"] = dateRange.endDate;
      } else {
        delete params.filters["filters[start_date]"];
        delete params.filters["filters[end_date]"];
      }

      const response = await CustomerProductService.getAll(params)
      if (response.status === 200) {
        setLoading(false);
        setProducts(response?.data?.data?.customerProducts);
        setTotalPages(response?.data?.data?.totalPages);
        setCurrentPage(response?.data?.data?.currentPage);
      }
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching all customers products');
      console.error('Error in fetching all customers products', error);
    }
  }, [currentPage, itemsPerPage, debouncedSearchTerm, offset, activeTab, appliedFilters, setCurrentPage, dateRange.startDate, dateRange.endDate])

  useEffect(() => {
    fetchAllProducts()
  }, [appliedFilters, fetchAllProducts, dateRange, setCurrentPage])

  const handleResetDateRange = () => {
    setDateRange({ startDate: null, endDate: null });
  };

  const handleSearchChange = async e => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  }
  const handleItemsPerPageChange = async (e) => {
    setCurrentPage(1);
    setPageLimit(e.target.value);
  }
  const handleFilterSubmit = async (filters) => {
    setAppliedFilters(filters);

  }
  const handleEditOrder = async (id, customerId) => {
    fetCustomerProductById(id);
    fetchProductList();
    setShowEditModal(true);
    setCustomerId(customerId);
    fetchVendorList();
  }
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
    setSuperAdmin(user?.is_super_admin || false);
  }

  const fetchProductList = async () => {
    try {
      const response = await ProductService.list({
        search: '',
      });
      if (response.status === 200) {
        setProductList(response?.data?.data);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching all customers products');
      console.error("Error in fetching all customers products", error);
    }
  }
  const fetCustomerProductById = async (id) => {
    try {
      const response = await CustomersService.getProducts(id);
      if (response.status === 200) {
        setCustomerProductData(response?.data?.data);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching all customers products');
      console.error('Error in fetching all customers products', error);
    }
  }
  const sendEmail = async (id, type) => {
    try {
      const response = await CustomersService.sendEmail({ id, type: type });
      if (response.status === 200) {
        toast.success(response?.data?.message);
      } else {
        toast.error(response?.data?.message || 'Failed to send email.');
      }
      return true
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error in sending email');
      console.error("Error in sending email", error);
    }
  }

  const onSubmit = async (data, id = '') => {
    try {
      if (id) {
        data.customer_id = customerId;
        const response = await CustomersService.updateProducts(id, { data });
        if (response.status === 200) {
          handleClose();
          toast.success(response?.data?.message || "Product updated Successfully");
          setProducts(prev =>
            prev.map(item => item.id === id ? response?.data?.data : item)
          );
        }
      } else {
        const response = await CustomersService.createProducts({ data });

        if (response.status === 201) {
          toast.success(response?.data?.message || "Product created Successfully");
          setProducts(prev => [...prev, response?.data?.data]);
          await fetchAllProducts();
        }
      }

      return true;
    } catch (error) {
      toast.error(
        error?.response?.data?.message || error?.message || 'Error in updating product'
      );
      console.error("Error in updating product", error);
      return false;
    }
  };
  const fetchVendorList = useCallback(async () => {
    try {
      const response = await ProductService.vendorList();
      if (response.status === 200) {

        setVendorList(response?.data?.data || []);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to fetch product list.');
      console.error('Failed to fetch product list.', error);
    }
  }, []);
  const filterFields = [
    { name: 'customer_id', placeholder: 'Customer', Dropdown: "yes" },
    { name: 'product_id', placeholder: 'Product', Dropdown: "yes" },
    { name: 'quantity', placeholder: 'Quantity', Dropdown: "no" },
    { name: 'status', placeholder: 'Status', Dropdown: "no" },
    // { name: 'start_date', placeholder: 'Start Date', DateDropdown: "yes" },
    // { name: 'expiry_date', placeholder: 'Expiry Date', DateDropdown: "yes" },
    { name: 'invoice_no', placeholder: 'Invoice No', Dropdown: "no" },
  ];

  const fetchConfiguration = useCallback(async () => {
    try {
      const response = await ConfigurationService.getAllConfiguration({
        name: RenewalSettings
      });
      if (response.status === 200) {
        if (response?.data?.data?.configuration > 0) {
          const responseData = response?.data?.data?.configuration[0];
          const value = Array.isArray(responseData?.value)
            ? responseData.value[0]
            : JSON.parse(responseData?.value)[0];
          setRenewalDays(value);
        }
      } else {
        toast.error(response?.data?.message || "An error occurred while fetching configurations");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while getting configurations.');
      console.error('Error in getting configurations.', error);
    }
  }, []);
  useEffect(() => {
    fetchConfiguration();
  }, [fetchConfiguration]);

  const onDelete = async (id) => {
    try {
      const response = await CustomerProductService.delete(id);
      if (response.status === 200) {
        toast.success(response?.data?.message);
        setProducts(prev => prev.filter(item => item.id !== id));
        handleClose();
        return true;
      } else {
        toast.error(response?.data?.message || 'Failed to delete product.');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error in deleting product');
      console.error("Error in deleting product", error);
    }
  }

  const handleView = async (id) => {
    try {
      const response = await CustomersService.getProducts(id);
      if (response.status === 200) {
        setCustomerProductData(response?.data?.data);
        setShowCustomerViewModal(true);
      }
    } catch (error) {
      console.error("Error in deleting product", error);
    }
  }

  const handleCallLog = (e) => {
    const value = e.target.value;
    setSelectedStatus(value);
  };

  const openCallLogModal = async (id) => {
    setOrderId(id);
    setShowCallLogModal(true);
  }
  const handleClose = () => {
    setShowCallLogModal(false);
    setShowConfirmModal(false);
    setShowEditModal(false);
  }
  const viewCallLogModal = async (id) => {
    setOrderId(id);
    fetchCallLogs(id);
    setShowViewCallLogModal(true);
  }
  const fetchCallLogs = async (id) => {
    try {
      setLoading(true);
      const response = await CallLogService.getLogByType(type, id);
      if (response.status === 200 && response.data.success) {
        setAllCallLogs(response?.data?.data || []);
      } else {
        toast.error(response?.data?.message || "Error fetching call log data");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while fetching call log data');
      console.error('Error fetching call log data', error);
    } finally {
      setLoading(false);
    }
  };

  const onCallLogSubmit = async (data) => {
    try {
      setLoading(true);
      data.type = type;
      data.type_id = orderId;
      data.feedback_type = data.feedback_type ? data.feedback_type : 'negative';
      const response = await CallLogService.createLog({ data });
      if (response.status === 201) {
        setAllCallLogs(prevLogs => [...prevLogs, response?.data?.data]);
        handleClose();
        reset();
        toast.success(response?.data?.message || 'Call log saved successfully!');
      } else {
        toast.error(response?.data?.message || 'Failed to save call log');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while creating log data');
      console.error('Error creating log data', error);
    }
    finally {
      setLoading(false);
    }
  }

  const openStageChangeModal = async (record, type) => {
    setOrderId(record.id);
    setColumnType(type);
    setStage(record);
    reset({ [type]: record[type] });
    setShowStageChangeModal(true);
  }

  const onStageChangeSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await CustomerProductService.changeStage(orderId, { data }, columnType);
      if (response.status === 200) {
        reset();
        setProducts(prev => prev.map(item => item.id === orderId ? response?.data?.data : item));
        setShowStageChangeModal(false);
        toast.success(response?.data?.message || 'Stage changed successfully!');
      } else {
        toast.error(response?.data?.message || 'Failed to change stage');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while changing stage');
      console.error('Error changing stage', error);
    }
    finally {
      setLoading(false);
    }
  }

  const openAddonRenewalModal = (renewalsOrder, tab) => {
    setShowAddonRenewalModal(true);
    if (tab === 'addons') {
      setAddonProducts(renewalsOrder);
    } else if (tab === 'renewals') {
      setRenewalProducts(renewalsOrder)
    }
    setTab(tab);
  }
  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12">
              <PageHeader
                title={"Renewal"}
                user={user}
                module="renewal"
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
                          <Filters filterFields={filterFields} onApplyFilters={handleFilterSubmit} getFilterService={CustomerProductService.getCustomerProductsFilter} />
                        </div>
                      </div>
                    </div>
                    <div className="card-header">
                      <div className="row align-items-center">
                        <div className="col">
                          <ul className="nav nav-tabs nav-tabs-sm nav-justified card-header-tabs">
                            <li className="nav-item">
                              <button
                                className={`nav-link ${activeTab === 'active' ? 'active text-primary' : ''}`}
                                onClick={() => {
                                  setActiveTab('active');
                                  setCurrentPage(1); // Reset page on tab switch
                                }}
                              >
                                Active Orders
                              </button>
                            </li>
                            <li className="nav-item">
                              <button
                                className={`nav-link ${activeTab === 'expired' ? 'active text-primary' : ''}`}
                                onClick={() => {
                                  setActiveTab('expired');
                                  setCurrentPage(1); // Reset page on tab switch
                                }}
                              >
                                Expired Orders
                              </button>
                            </li>
                            <li className="nav-item">
                              <button
                                className={`nav-link ${activeTab === 'incoming' ? 'active text-primary' : ''}`}
                                onClick={() => {
                                  setActiveTab('incoming');
                                  setCurrentPage(1); // Reset page on tab switch
                                }}
                              >
                                Incoming Orders
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="table-responsive">
                      {activeTab === 'active' &&
                        <ListActiveOrder
                          products={products}
                          sendEmail={sendEmail}
                          handleEditOrder={handleEditOrder}
                          loading={loading}
                          offset={offset}
                          renewalDays={renewalDays}
                          onDelete={onDelete}
                          superAdmin={superAdmin}
                          handleView={handleView}
                          openCallLogModal={openCallLogModal}
                          viewCallLogModal={viewCallLogModal}
                          openStageChangeModal={openStageChangeModal}
                          setColumnType={setColumnType}
                          onSubmit={onSubmit}
                          openAddonRenewalModal={openAddonRenewalModal}
                        />

                      }
                      {activeTab === 'expired' &&
                        <ListExpiredOrder
                          products={products}
                          sendEmail={sendEmail}
                          loading={loading}
                          onSubmit={onSubmit}
                          offset={offset}
                          superAdmin={superAdmin}
                          openStageChangeModal={openStageChangeModal}
                        />

                      }
                      {activeTab === 'incoming' &&
                        <ListIncomingOrder
                          products={products}
                          openStageChangeModal={openStageChangeModal}
                          onDelete={onDelete}
                          superAdmin={superAdmin}
                          handleEditOrder={handleEditOrder}
                          setShowConfirmModal={setShowConfirmModal}
                          setSelectedOrderId={setSelectedOrderId}
                        />
                      }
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
      </div>
      {showEditModal && (
        <CreateUpdateProductModal
          show={showEditModal}
          handleClose={() => setShowEditModal(false)}
          register={register}
          handleSubmit={handleSubmit}
          setValue={setValue}
          onSubmit={onSubmit}
          errors={errors}
          control={control}
          reset={reset}
          watch={watch}
          productList={productList}
          vendorList={vendorList}
          initialValues={customerProductData}
        />
      )}

      {showCustomerViewModal && (
        <ViewCustomerOrder
          show={showCustomerViewModal}
          handleClose={() => setShowCustomerViewModal(false)}
          order={customerProductData}
          handleView={handleView}
          handleEditOrder={handleEditOrder}
        />
      )}

      {
        showCallLogModal && (
          <CallLog
            show={showCallLogModal}
            handleClose={handleClose}
            handleSubmit={handleSubmit}
            onSubmit={onCallLogSubmit}
            register={register}
            errors={errors}
            selectedStatus={selectedStatus}
            handleCallLog={handleCallLog}
            reset={reset}
            today={today}
          />
        )
      }

      {showViewCallLogModal && (
        <ViewCallLog
          show={showViewCallLogModal}
          handleClose={() => setShowViewCallLogModal(false)}
          allCallLogs={allCallLogs}
        />
      )}

      {showStageChangeModal && (
        <EditTicketModal
          show={showStageChangeModal}
          handleSubmit={handleSubmit}
          handleClose={() => setShowStageChangeModal(false)}
          onSubmit={onStageChangeSubmit}
          id={orderId}
          control={control}
          errors={errors}
          options={customerOrderStageOptions}
          type={columnType}
          register={register}
          stage={stage}
          setValue={setValue}
        />
      )}

      {showConfirmModal && (
        <ConfirmModal
          show={showConfirmModal}
          onCancel={() => setShowConfirmModal(false)}
          onConfirm={onDelete}
          heading="Delete Order"
          content="Are you sure you want to delete this order?
          This action cannot be undone."
          id={selectedOrderId}
          type={"incoming"}
        />
      )}

      {showAddonRenewalModal && (
        <ViewAddonAndRenewalModal
          show={showAddonRenewalModal}
          handleClose={() => setShowAddonRenewalModal(false)}
          setShowAddonRenewalModal={setShowAddonRenewalModal}
          product={tab === 'addons' ? addonProducts : renewalProducts}
          tab={tab}
          handleEdit={handleEditOrder}
        />
      )}
    </>
  )
}

export default ListRenewal