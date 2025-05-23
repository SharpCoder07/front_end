import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { TbHelpTriangle } from "react-icons/tb"
import { TbTrash } from "react-icons/tb";
import { DateFormat } from '../../../../utils/DateFormat'
import { MdOutlineMail } from "react-icons/md";
import CustomersService from '../../../../services/CustomersService';
import CustomerProductService from '../../../../services/CustomerProductService';
import { toast, ToastContainer } from 'react-toastify';
import ConfirmModal from '../../../../modals/ConfirmModal';

const ListActiveOrder = ({ products, loading, handleEdit, toggleView, setProducts }) => {
    const today = new Date().toISOString().split('T')[0];
    const activeOrders = products?.filter(product =>
        product?.expiry_date && product?.expiry_date.split('T')[0] > today
    );
    const [emailLoadingId, setEmailLoadingId] = useState(null); // ⬅ Track loading by product ID
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [id, setId] = useState(null);
    const sendEmail = async (id) => {
        setEmailLoadingId(id);
        try {
            const response = await CustomersService.sendEmail({ id, type: 'renewal' });
            if (response.status === 200) {
                toast.success(response?.data?.message);
            } else {
                toast.error(response?.data?.message || 'Failed to send email.');
            }
        } catch (error) {
            console.error("Error in sending email", error);
            toast.error(error?.response?.data?.message || error?.message || 'Error in sending email');
        } finally {
            setEmailLoadingId(null); // stop loader
        }
    };
    const calculateDaysBetween = (start, end) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffTime = endDate.getTime() - startDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Convert ms to days
        return diffDays;
    };
    const handleClose = () => {
        setShowConfirmModal(false);
    };
    const handleDelete = async (id) => {
        if (!id) return;
        try {
            setId(id);
            setShowConfirmModal(true);
            const response = await CustomerProductService.delete(id);
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setShowConfirmModal(false);
                setProducts((prevProducts) => prevProducts.filter((product) => product.id !== id));
                setId(null);
            }
        } catch (error) {
            console.error('Error delete record:', error);
            toast.error(error?.response?.data?.message || error?.message || 'Error in deleting record');
        }
    };
    const handleConfirmModal = (id) => {
        setId(id);
        setShowConfirmModal(true);
    }

    return (
        <>
            <table className="table table-sm table-hover table-nowrap card-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Order Id</th>
                        <th>Product Name</th>
                        <th>Type</th>
                        <th>Product Type</th>
                        <th>Start Date</th>
                        <th>Expiry Date</th>
                        <th>Qty</th>
                        <th>HSN/SAC</th>
                        <th>In Stock</th>
                        <th>Days to go</th>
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
                    ) : activeOrders.length > 0 ? (
                        activeOrders.map((product, index) => (
                            <tr key={product.id}>
                                <td>{index + 1}</td>
                                <td>{product.id}</td>
                                <td>{product.name}</td>
                                <td>{product.type}</td>
                                <td>{product.product_type}</td>
                                <td>{DateFormat(product.start_date)}</td>
                                <td>{DateFormat(product.expiry_date)}</td>
                                <td>{product.quantity}</td>
                                <td>{product.identification_code}</td>
                                <td>{product.in_stock ? 'Yes' : 'No'}</td>
                                <td>{calculateDaysBetween(product.start_date, product.expiry_date)} Days</td>
                                <td>
                                    <span className={`badge ${product.status === 'inactive'
                                        ? 'bg-dark'
                                        : product.expiry_date.split('T')[0] > today
                                            ? 'bg-success'
                                            : 'bg-danger'
                                        }`}>
                                        {
                                            product.status === 'inactive'
                                                ? 'Inactive'
                                                : product.expiry_date.split('T')[0] > today
                                                    ? 'Active'
                                                    : 'Expired'
                                        }
                                    </span>
                                </td>
                                <td>
                                    <Link to="#" onClick={() => handleEdit(product.id)}>
                                        <BsPencil title="Edit" />
                                    </Link>

                                    {' | '}
                                    <Link to="#" onClick={() => handleConfirmModal(product.id)} className='text-danger'>
                                        <TbTrash title="Delete" />
                                    </Link>
                                    {' | '}
                                    <Link to="#" onClick={() => toggleView('supports')}>
                                        <TbHelpTriangle title="Product Ticket" />
                                    </Link>

                                    {calculateDaysBetween(product.start_date, product.expiry_date) < 30 && (
                                        <>
                                            {' | '}
                                            {emailLoadingId === product.id ? (
                                                <div className="spinner-border spinner-border-sm text-danger ms-2" role="status">
                                                    <span className="visually-hidden">Sending...</span>
                                                </div>
                                            ) : (
                                                <Link to="#" className="text-primary ms-2" onClick={() => sendEmail(product.id)}>
                                                    <MdOutlineMail title="Send Email" />
                                                </Link>
                                            )}
                                        </>
                                    )}

                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="11" className="text-center">No order available</td>
                        </tr>
                    )}
                </tbody>
            </table>
            <ToastContainer />
            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={handleClose}
                    onConfirm={handleDelete}
                    id={id}
                    heading="Delete Order"
                    content="Are you sure you want to delete this order?"
                    type="delete"
                />
            )
            }
        </>
    )
}

export default ListActiveOrder