import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { handleApiError } from '../../../../handlers/ValidationErrorHandler';
import CallLog from '../../../../modals/CallLog';
import ConfirmModal from '../../../../modals/ConfirmModal';
import CallLogService from '../../../../services/CallLogService';
import CustomerProductService from '../../../../services/CustomerProductService';
import CustomerService from '../../../../services/CustomersService';
import ProductService from '../../../../services/ProductService';
import { customerOrderStageOptions, priorityOptions, statusOptions } from '../../../../utils/OptionUtils';
import ViewCallLog from '../../../renewals/modals/ViewCallLog';
import CreateUpdateProductModal from '../modals/CreateUpdateProductModal';
import EditTicketModal from '../modals/EditTicketModal';
import ViewCustomerOrder from '../modals/ViewCustomerOrder';
import AllOrders from './AllOrders';
import ListExpiredOrder from './ListExpiredOrder';
import ListIncomingOrder from './ListIncomingOrder';
import ListSubscriptionOrder from './ListSubscriptionOrder';
import ViewAddonAndRenewalModal from './modal/ViewAddonAndRenewalModal';
import SupportTickets from './SupportTickets';


const ListOrder = ({ products: initialProducts = [], company, billingAddresses, customerId, setCustomer }) => {
  console.log("Billing Addresses in ListOrder:", billingAddresses);
  const { formState: { errors }, control, handleSubmit, reset, register, setValue, watch, setError } = useForm();
  const [showProductModal, setShowProductModal] = useState(false);
  const [products, setProducts] = useState(initialProducts || []);
  const [productList, setProductList] = useState([]);
  const [vendorList, setVendorList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [view, setView] = useState('products');
  const [listType, setListType] = useState('list');
  const [activeTab, setActiveTab] = useState('all');
  const { user } = useSelector((state) => state.auth);
  const superAdmin = user?.is_super_admin || false;
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [customerProductId, setCustomerProductId] = useState(null);
  const [showCustomerViewModal, setCustomerViewModal] = useState(false);
  const [showAddonRenewalModal, setShowAddonRenewalModal] = useState(false);
  const [tab, setTab] = useState('');
  const [addonProducts, setAddonProducts] = useState([]);
  const [renewalProducts, setRenewalProducts] = useState([]);
  const [columnType, setColumnType] = useState('');
  const [showStageChangeModal, setShowStageChangeModal] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [showCallLogModal, setShowCallLogModal] = useState(false);
  const [showViewCallLogModal, setShowViewCallLogModal] = useState(false);
  const [allCallLogs, setAllCallLogs] = useState([]);
  const type = 'customer_product';
  const today = new Date().toISOString().split('T')[0];
  const [selectedStatus, setSelectedStatus] = useState('open');


  const fetchProductList = useCallback(async () => {
    try {
      const response = await ProductService.list({
        search: '',
        type: activeTab === 'subscription' ? 'subscription' : 'all'
      });
      if (response.status === 200) {
        setProductList(response.data?.data || []);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to fetch product list.');
      console.error('Failed to fetch product list.', error);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchProductList();
  }, [fetchProductList, activeTab]);


  const handleEdit = async (id, view = '') => {
    try {
      const response = await CustomerService.getProducts(id);
      if (response.status === 200) {
        setEditingProduct(response.data?.data);
        if (view === 'view') {
          setCustomerViewModal(true)
          return;
        }
        setShowProductModal(true);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to fetch product details');
      console.error('Failed to fetch product details.', error);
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

  const openProductCreateModal = () => {
    setEditingProduct(null);
    setShowProductModal(true);
    fetchVendorList();
  };
  const closeProductModal = () => {
    setShowProductModal(false);
  };

  const onSubmit = async (data, productId = null) => {
    setLoading(true);
    try {
      data.customer_id = customerId;
      const response = productId
        ? await CustomerService.updateProducts(productId, { data })
        : await CustomerService.createProducts({ data });

      if (response?.status === 200 || response?.status === 201) {
        const responseData = response.data?.data;
        const message = response.data?.message ||
          (productId ? 'Product updated successfully!' : 'Product created successfully!');

        // Update products state (simplified)
        setProducts(prevProducts => {
          return productId
            ? prevProducts.map(p => p.id === productId ? { ...p, ...data } : p)
            : [...prevProducts, { ...data, id: responseData.id }];
        });

        // Update customer state (simplified)
        setCustomer(prevCustomer => {
          const newProduct = Array.isArray(responseData) ? responseData[0] : responseData;

          // Case 1: Updating existing product
          if (productId) {
            return {
              ...prevCustomer,
              products: (prevCustomer.products || []).map(p =>
                p.id === productId ? { ...p, ...data } : p
              )
            };
          }

          // Case 2: Creating new renewal
          if (data.renewal_id) {
            return {
              ...prevCustomer,
              products: (prevCustomer.products || []).map(p => {
                if (p.id === data.renewal_id) {
                  return {
                    ...p,
                    status: 'renewed',
                    renewals: [...(p.renewals || []), newProduct],
                    can_be_renewed: false
                  };
                }
                return p;
              })
            };
          }

          // Case 3: Creating new top-level product
          return {
            ...prevCustomer,
            products: [
              ...(prevCustomer.products || []),
              {
                ...newProduct,
                product: newProduct.product || {
                  id: newProduct.product_id,
                  name: 'Unknown'
                },
                renewals: []
              }
            ]
          };
        });

        toast.success(message);
        closeProductModal();
        reset();
        setActiveTab(activeTab);
        return true;
      }
    } catch (error) {
      handleApiError(error, setError);
      console.error('Error creating or updating product', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialProducts.length) {
      const formattedProducts = initialProducts.map((item) => ({ ...item.product, ...item }));
      setProducts(formattedProducts);
    }
  }, [initialProducts]);

  const toggleView = (newView) => {
    setView(newView);
  };

  const openSupportTicketForm = () => {
    setListType('form');
  };

  const handleDeleteClick = (id) => {
    setCustomerProductId(id);
    setShowConfirmModal(true);
  }

  const onDelete = async (id) => {
    try {
      const response = await CustomerProductService.delete(id);
      if (response.status === 200) {
        toast.success(response?.data?.message);
        setProducts(prev => prev.filter(item => item.id !== id));
        setShowConfirmModal(false);
        return true;
      } else {
        toast.error(response?.data?.message || 'Failed to delete product.');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error in deleting product');
      console.error("Error in deleting product", error);
    }
  };

  const handleView = async (id) => {
    handleEdit(id, 'view');
  }

  const openAddonRenewalModal = (renewalsOrder, tab) => {
    setShowAddonRenewalModal(true);
    if (tab === 'addons') {
      setAddonProducts(renewalsOrder);
    } else if (tab === 'renewals') {
      setRenewalProducts(renewalsOrder)
    }
    setTab(tab);

    console.log(renewalsOrder, tab);
  }

  const openStageModal = (record, type) => {
    setColumnType(type);
    setOrderId(record.id);
    reset({ [type]: record[type] });
    setShowStageChangeModal(true);
  }

  const onStageChangeSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await CustomerProductService.changeStage(orderId, { data }, columnType);
      if (response.status === 200) {
        reset();
        setProducts(prev => prev.map(item => item.id === orderId ? { ...item, [columnType]: data[columnType] } : item));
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
    setShowViewCallLogModal(false);
    setAllCallLogs([]);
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
              setAllCallLogs(response.data.data || []);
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
        setAllCallLogs(prevLogs => [...prevLogs, response.data.data]);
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

  return (
    <>
      <div className="card row mt-3 mx-5">
        <div className="card-header">
          <div className="row align-items-center justify-content-end">
            <div className="col-auto">
              <button
                className="btn btn-primary btn-sm text-white me-2"
                onClick={() => {
                  if (view === 'products') {
                    openProductCreateModal();
                  } else if (view === 'supports') {
                    openSupportTicketForm();
                  } else {
                    toggleView('products');
                  }
                }}
              >
                Add More
              </button>
              {view !== 'products' && (
                <button
                  className="btn btn-primary btn-sm text-white"
                  onClick={() => toggleView('products')}
                >
                  Back
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="row align-items-center">
          {view === 'products' && (
            <div className="col">
              <ul className="nav nav-tabs nav-tabs-sm nav-justified card-header-tabs">
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'all' ? 'active text-primary' : ''}`}
                    onClick={() => setActiveTab('all')}
                  >
                    All
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'subscription' ? 'active text-primary' : ''}`}
                    onClick={() => setActiveTab('subscription')}
                  >
                    Subscription
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'expired' ? 'active text-primary' : ''}`}
                    onClick={() => setActiveTab('expired')}
                  >
                    Expired
                  </button>
                </li>

                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'incoming' ? 'active text-primary' : ''}`}
                    onClick={() => setActiveTab('incoming')}
                  >
                    Incoming
                  </button>
                </li>

              </ul>
            </div>
          )}
          <div className="table-responsive">
            {activeTab === 'subscription' && view === 'products' ? (
              <ListSubscriptionOrder
                products={products}
                loading={loading}
                handleEdit={handleEdit}
                toggleView={toggleView}
                setProducts={setProducts}
                onSubmit={onSubmit}
                superAdmin={superAdmin}
                handleView={handleView}
                openAddonRenewalModal={openAddonRenewalModal}
                openStageModal={openStageModal}
                openCallLogModal={openCallLogModal}
                viewCallLogModal={viewCallLogModal}
                billingAddresses={billingAddresses || []}
              />
            ) : activeTab === 'expired' && view === 'products' ? (
              <ListExpiredOrder
                products={products}
                loading={loading}
                handleEdit={handleEdit}
                toggleView={toggleView}
                onSubmit={onSubmit}
                superAdmin={superAdmin}
                handleDeleteClick={handleDeleteClick}
                handleView={handleView}
                openStageModal={openStageModal}
                billingAddresses={billingAddresses || []}
              />
            ) : activeTab === 'all' && view === 'products' ? (
              <AllOrders
                products={products}
                loading={loading}
                handleEdit={handleEdit}
                toggleView={toggleView}
                setProducts={setProducts}
                onSubmit={onSubmit}
                handleDeleteClick={handleDeleteClick}
                superAdmin={superAdmin}
                handleView={handleView}
                openAddonRenewalModal={openAddonRenewalModal}
                openStageModal={openStageModal}
                openCallLogModal={openCallLogModal}
                viewCallLogModal={viewCallLogModal}
                selectedStatus={selectedStatus}
                billingAddresses={billingAddresses || []}
              />
            ) : activeTab === 'incoming' && view === 'products' ? (
              <ListIncomingOrder
                products={products}
                loading={loading}
                handleEdit={handleEdit}
                toggleView={toggleView}
                setProducts={setProducts}
                onSubmit={onSubmit}
                handleDeleteClick={handleDeleteClick}
                superAdmin={superAdmin}
                handleView={handleView}
                openAddonRenewalModal={openAddonRenewalModal}
                openStageModal={openStageModal}
                openCallLogModal={openCallLogModal}
                viewCallLogModal={viewCallLogModal}
                selectedStatus={selectedStatus}
                billingAddresses={billingAddresses || []}
              />
            ) : view === 'supports' ? (
              <SupportTickets
                customerId={customerId}
                priorityOptions={priorityOptions}
                statusOptions={statusOptions}
                productOptions={productList}
                listType={listType}
                setListType={setListType}
                reset={reset}
              />
            ) : null}
          </div>
        </div>
      </div>

      {showProductModal && (
        <CreateUpdateProductModal
          show={showProductModal}
          handleClose={closeProductModal}
          onSubmit={onSubmit}
          handleSubmit={handleSubmit}
          control={control}
          errors={errors}
          register={register}
          setValue={setValue}
          reset={reset}
          productList={productList}
          billingAddresses={billingAddresses || []}
          vendorList={vendorList}
          initialValues={editingProduct}
          watch={watch}
        />
      )}

      {showConfirmModal && (
        <ConfirmModal
          show={showConfirmModal}
          onCancel={() => setShowConfirmModal(false)}
          onConfirm={onDelete}
          id={customerProductId}
          heading="Delete Order"
          content="Are you sure you want to delete this order?"
        />
      )}

      {showCustomerViewModal && (
        <ViewCustomerOrder
          show={showCustomerViewModal}
          handleClose={() => setCustomerViewModal(false)}
          order={editingProduct}
        />
      )}

      {showAddonRenewalModal && (
        <ViewAddonAndRenewalModal
          show={showAddonRenewalModal}
          handleClose={() => setShowAddonRenewalModal(false)}
          setShowAddonRenewalModal={setShowAddonRenewalModal}
          product={tab === 'addons' ? addonProducts : renewalProducts}
          tab={tab}
          handleEdit={handleEdit}
        />
      )}

      {showStageChangeModal && (
        <EditTicketModal
          show={showStageChangeModal}
          handleClose={() => setShowStageChangeModal(false)}
          onSubmit={onStageChangeSubmit}
          handleSubmit={handleSubmit}
          id={orderId}
          control={control}
          errors={errors}
          options={customerOrderStageOptions}
          type={columnType}
          register={register}
        />
      )}

      {showCallLogModal && (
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
      )}

      {showViewCallLogModal && (
        <ViewCallLog
          show={showViewCallLogModal}
          handleClose={handleClose}
          allCallLogs={allCallLogs}
        />
      )}

    </>
  );
};

export default ListOrder;
