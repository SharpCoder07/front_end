import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BsFillTrashFill, BsPencil } from "react-icons/bs";
import CreateProductModal from './modals/CreateProductModal';
import { useForm } from 'react-hook-form';
import ProductService from '../../../services/ProductService';
import CustomerService from '../.././../services/CustomersService';
import { toast, ToastContainer } from 'react-toastify';

const ListProduct = (props) => {
    const { formState: { errors }, control, handleSubmit, reset, register } = useForm();
    const [showProductModal, setShowProductModal] = useState(false);
    const [productList, setProductList] = useState("");
    const [loading, setLoading] = useState(false);
    console.log(props)
    const handleEdit = async (id) => {
        console.log(id)
    }
    const handleDelete = async (id) => {
        console.log(id)
    }
    const handleClose = () => {
        setShowProductModal(false);
    }
    const handleCreate = () => {
        setShowProductModal(true);
    }
    const onSubmit = async (data) => {
        setLoading(true);
        try {
            data.customer_id = props.customerId;
            const response = await CustomerService.createProducts({ data });
            console.log('response', response.data)
            if (response.status === 201) {
                setLoading(false);
                setShowProductModal(false);
                toast.success(response?.data?.message);
                reset();
            }
        } catch (error) {
            setLoading(false);
            console.error(error);
            toast.error(error?.message || 'An error occurred while creating products.');
        }
    }
    const fetchProductList = async () => {
        try {
            const response = await ProductService.list()
            if (response.status === 200) {
                setProductList(response?.data?.data);
            }
        } catch (error) {
            console.error(error);
            toast.error(error?.message || 'An error occurred while fetching products.');
        }
    }
    useEffect(() => {
        fetchProductList();
    }, []);
    return (
        <>
            <div className="container-fluid">
                <div className="card row">
                    <div className="card-header">
                        <div className="card-title">
                            <div className="row align-items-end">
                                <div className="col">
                                    <h2 className="header-title">{props?.company}</h2>
                                </div>
                                <div className="col-auto">
                                    <button className="text-white btn btn-primary btn-sm" onClick={handleCreate}>Add More</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card-body">
                        <div className="list-group list-group-flush list-group-activity my-n3">
                            <div className="list-group-item">
                                <div className="row">
                                    <div className="table-responsive">
                                        <table className="table table-sm table-hover table-nowrap card-table">
                                            <thead>
                                                <tr>
                                                    <th>Product Name</th>
                                                    <th>Type</th>
                                                    <th>Quantity</th>
                                                    <th>SKU</th>
                                                    <th>ID Code</th>
                                                    <th>Display Price</th>
                                                    <th>Selling Price</th>
                                                    <th>In Stock</th>
                                                    <th>Status</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {loading ? (
                                                    <tr>
                                                        <td colSpan="10" style={{ textAlign: "center" }}>
                                                            <div className="spinner-border text-primary" role="status">
                                                                <span className="sr-only">Loading...</span>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ) : props.products?.length > 0 ? (
                                                    props.products.map((product, index) => (
                                                        <tr key={index}>
                                                            <td>{product?.product?.name}</td>
                                                            <td>{product?.product?.type}</td>
                                                            <td>{product?.product?.quantity}</td>
                                                            <td>{product?.product?.sku}</td>
                                                            <td>{product?.product?.identification_code}</td>
                                                            <td>{product?.product?.display_price}</td>
                                                            <td>{product?.product?.selling_price}</td>
                                                            <td>{product?.product?.in_stock ? "Yes" : "No"}</td>
                                                            <td>
                                                                <span
                                                                    className={`badge ${product?.product?.status === "published"
                                                                            ? "bg-success"
                                                                            : "bg-secondary"
                                                                        }`}
                                                                >
                                                                    {product?.product?.status}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <Link to="#" onClick={() => handleEdit(product.id)}><BsPencil title="Edit" /> </Link> |
                                                                <Link to="#" onClick={() => handleDelete(product.id)}> <BsFillTrashFill title="Delete" /></Link>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="10" style={{ textAlign: "center" }}>
                                                            No products available
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>

                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showProductModal && (
                <CreateProductModal
                    show={showProductModal}
                    handleClose={handleClose}
                    onSubmit={onSubmit}
                    handleSubmit={handleSubmit}
                    control={control}
                    errors={errors}
                    register={register}
                    productList={productList}
                />
            )}
             <ToastContainer />
        </>
    )
}

export default ListProduct
