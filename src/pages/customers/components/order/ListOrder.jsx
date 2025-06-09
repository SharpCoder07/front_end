import { useEffect, useState, useCallback } from 'react';
import CreateUpdateProductModal from '../modals/CreateUpdateProductModal';
import { useForm } from 'react-hook-form';
import ProductService from '../../../../services/ProductService';
import CustomerService from '../../../../services/CustomersService';
import { toast, ToastContainer } from 'react-toastify';
import SupportTickets from './SupportTickets';
import { priorityOptions, statusOptions } from '../../../../utils/OptionUtils';
import ListExpiredOrder from './ListExpiredOrder';
import ListSubscriptionOrder from './ListSubscriptionOrder';
import AllOrders from './AllOrders';
import { useSelector } from 'react-redux';
import ConfirmModal from '../../../../modals/ConfirmModal';
import CustomerProductService from '../../../../services/CustomerProductService';
import ViewCustomerOrder from '../modals/ViewCustomerOrder';

const ListOrder = ({ products: initialProducts = [], company, customerId, setCustomer }) => {
  const { formState: { errors }, control, handleSubmit, reset, register, setValue } = useForm();
  const [showProductModal, setShowProductModal] = useState(false);
  const [products, setProducts] = useState(initialProducts || []);
  const [productList, setProductList] = useState([]);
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

  const fetchProductList = useCallback(async () => {
    try {
      const response = await ProductService.list({
        search: '',
        type: activeTab === 'subscription' ? 'subscription' : 'regular'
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

  const openProductCreateModal = () => {
    setEditingProduct(null);
    setShowProductModal(true);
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
        const message = response.data?.message || (productId ? 'Product updated successfully!' : 'Product created successfully!');

        setProducts((prevProducts) => {
          if (productId) {
            return prevProducts.map((product) =>
              product.id === productId ? { ...responseData.product, ...responseData } : product
            );
          } else {
            return Array.isArray(responseData) && responseData.length
              ? [...prevProducts, ...responseData.map((item) => ({ ...item.product, ...item }))]
              : prevProducts;
          }

        });
        setCustomer((prevCustomer) => ({
          ...prevCustomer,
          products: Array.isArray(responseData) && responseData.length
            ? [...prevCustomer.products, ...responseData.map((item) => ({ ...item.product, ...item }))]
            : prevCustomer.products,
        }));

        toast.success(message);
        closeProductModal();
        reset();
        setActiveTab('all');
        return true;
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while updating or creating product');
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

  return (
    <>
      <div className="card row">
        <div className="card-header">
          <div className="row align-items-center">
            <div className="col">
              <h2 className="header-title">{company}</h2>
            </div>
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
          initialValues={editingProduct}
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

      <ToastContainer />
    </>
  );
};

export default ListOrder;
