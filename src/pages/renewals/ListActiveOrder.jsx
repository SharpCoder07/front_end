import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { DateFormat } from '../../utils/DateFormat';
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { MdOutlineMail } from "react-icons/md";
import CustomersService from '../../services/CustomersService';
import ViewCustomer from './modals/ViewCustomer';

const ListActiveOrder = ({ products, loading, handleEditOrder, sendEmail, offset, renewalDays}) => {
    const [emailLoadingId, setEmailLoadingId] = useState(null); // ⬅ Track loading by product ID
    const[showCompanyDetilsModal, setShowCompanyDetilsModal] = useState(false);
    const [customer, setCustomer] = useState({});
    const today = new Date().toISOString().split('T')[0];
    const activeOrders = products?.filter(product =>
        product?.expiry_date && product?.expiry_date.split('T')[0] > today
    );

    const calculateDaysBetween = (start, end) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffTime = endDate.getTime() - startDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Convert ms to days
        return diffDays;
    };

    const sendRenewalEmail = async (id) => {
        setEmailLoadingId(id);
        const emailSent = await sendEmail(id, 'renewal')
        if (emailSent) {
            setEmailLoadingId(null)
        }
    }

    const handleEdit = async (customerId) => {
        handleEditOrder(customerId)
    }

    const showCompanyDetils = async (id) => {
       try {
            const response = await CustomersService.get(id);
            if (response.status === 200) {
                const customerDetails = response?.data?.data;
                console.log(customerDetails);
                setCustomer(customerDetails);
                setShowCompanyDetilsModal(true);
            } else {
                console.error("Failed to fetch company details");
            }
       } catch (error) {
        console.error("Error fetching company details:", error);
        toast.error(error.response?.data?.message|| error.message || "Failed to fetch company details");
       }
    }

    return (
        <>
            <table className="table table-sm table-nowrap">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Order Id</th>
                        <th>Customer Name</th>
                        <th>Product Name</th>
                        <th>Type</th>
                        <th>Product Type</th>
                        <th>Invoice No</th>
                        <th>Start Date</th>
                        <th>Expiry Date</th>
                        <th>Created On</th>
                        <th>Quantity</th>
                        <th>HSN/SAC Code</th>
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
                        activeOrders.map((order, index) => (
                            <tr key={order.id}>
                                <td>{offset + index + 1}</td>
                                <td>{order.id}</td>
                                <td> 
                                    <Link to="#" onClick={() => showCompanyDetils(order?.customer_id)}>
                                        {order?.customer?.company ?? 'N/A'}
                                    </Link>
                                </td>
                                <td>{order?.product?.name}</td>
                                <td>{order?.product?.type}</td>
                                <td>{order?.product_type}</td>
                                <td>{order?.invoice_no}</td>
                                <td>{DateFormat(order?.start_date)}</td>
                                <td>{DateFormat(order?.expiry_date)}</td>
                                <td>{DateFormat(order?.createdAt)}</td>
                                <td>{order?.quantity}</td>
                                <td>{order?.product?.identification_code}</td>
                                <td>{calculateDaysBetween(order?.start_date, order?.expiry_date)} Days</td>
                                <td>
                                    <span className={`badge ${order?.status === 'inactive'
                                        ? 'bg-dark'
                                        : order?.expiry_date.split('T')[0] > today
                                            ? 'bg-success'
                                            : 'bg-danger'
                                        }`}>
                                        {
                                            order?.status === 'inactive'
                                                ? 'Inactive'
                                                : order?.expiry_date.split('T')[0] > today
                                                    ? 'Active'
                                                    : 'Expired'
                                        }
                                    </span>
                                </td>
                                <td>
                                    <Link to="#" onClick={() => handleEdit(order.id, order?.customer_id)}>
                                        <BsPencil title="Edit" />
                                    </Link>

                                    {calculateDaysBetween(order.start_date, order.expiry_date) < renewalDays && (
                                        <>
                                            {' | '}
                                            {emailLoadingId === order.id ? (
                                                <div className="spinner-border spinner-border-sm text-danger ms-2" role="status">
                                                    <span className="visually-hidden">Sending...</span>
                                                </div>
                                            ) : (
                                                <Link to="#" className="text-primary ms-2" onClick={() => sendRenewalEmail(order.id)}>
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

            { showCompanyDetilsModal && (
            <ViewCustomer
                show={showCompanyDetilsModal}
                handleClose={() => setShowCompanyDetilsModal(false)}
                customer={customer}
            /> 
            )}
        </>
    )
}

export default ListActiveOrder