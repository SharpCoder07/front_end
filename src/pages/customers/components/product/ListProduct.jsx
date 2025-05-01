import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BsPencil } from 'react-icons/bs';
import { TbHelpTriangle } from "react-icons/tb";
import CreateUpdateProductModal from '../modals/CreateUpdateProductModal';
import { useForm } from 'react-hook-form';
import ProductService from '../../../../services/ProductService';
import CustomerService from '../../../../services/CustomersService';
import { toast, ToastContainer } from 'react-toastify';
import SupportTickets from './SupportTickets';
import { priorityOptions, statusOptions } from '../../../../utils/OptionUtils';
import { DateFormat } from '../../../../utils/DateFormat';

const ListProduct = ({ products: initialProducts = [], company, customerId, setCustomer }) => {
  const { formState: { errors }, control, handleSubmit, reset, register, setValue } = useForm();
  const [showProductModal, setShowProductModal] = useState(false);
  const [products, setProducts] = useState(initialProducts || []);
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [view, setView] = useState('products');
  const [listType, setListType] = useState('list');

  const fetchProductList = async () => {
    try {
      const response = await ProductService.list();
      if (response.status === 200) {
        setProductList(response.data?.data || []);
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.message || 'Failed to fetch product list.');
    }
  };

  useEffect(() => {
    fetchProductList();
  }, []);
  const handleEdit = async (id) => {
    try {
      const response = await CustomerService.getProducts(id);
      if (response.status === 200) {
        setEditingProduct(response.data?.data);
        setShowProductModal(true);
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.message || 'Failed to fetch product details.');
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
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.message || 'Failed to process the request.');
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

  return (
    <>
      <div className="container-fluid">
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
          <div className="card-body">
            <div className="table-responsive">
              {view === 'products' ? (
                <table className="table table-sm table-hover table-nowrap card-table">
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Type</th>
                      <th>Product Type</th>
                      <th>Start Date</th>
                      <th>Expiry Date</th>
                      <th>Quantity</th>
                      <th>ID Code</th>
                      <th>In Stock</th>
                      <th>status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="9" className="text-center">
                          <div className="spinner-border text-primary" role="status">
                            <span className="sr-only">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    ) : products.length > 0 ? (
                      products.map((product) => (
                        <tr key={product.id}>
                          <td>{product.name}</td>
                          <td>{product.type}</td>
                          <td>{product.product_type}</td>
                          <td>{DateFormat(product.start_date)}</td>
                          <td>{DateFormat(product.expiry_date)}</td>
                          <td>{product.quantity}</td>
                          <td>{product.identification_code}</td>
                          <td>{product.in_stock ? 'Yes' : 'No'}</td>
                          <td>
                            <span className={`badge ${product.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                                {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                            </span>
                        </td>
                          <td>
                            <Link to="#" onClick={() => handleEdit(product.id)}><BsPencil title="Edit" /></Link>
                            {' | '}
                            <Link to="#" onClick={() => {
                              toggleView('supports');
                            }}>
                              <TbHelpTriangle title="Product Ticket" />
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="9" className="text-center">No products available</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              ) : (
                view === 'supports' && (
                  <SupportTickets
                    customerId={customerId}
                    priorityOptions={priorityOptions}
                    statusOptions={statusOptions}
                    productOptions={productList}
                    listType={listType}
                    setListType={setListType}
                    reset={reset}
                  />
                )
              )}
            </div>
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

      <ToastContainer containerId={'ticket-container'} />
    </>
  );
};

export default ListProduct;
