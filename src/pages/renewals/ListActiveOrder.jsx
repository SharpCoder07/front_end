import { useState } from 'react'
import { toast } from 'react-toastify'
import { DateFormat } from '../../utils/DateFormat';
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { MdOutlineMail } from "react-icons/md";
import CustomersService from '../../services/CustomersService';
import ViewCustomer from './modals/ViewCustomer';
import ConfirmModal from '../../modals/ConfirmModal';
import { TbTrash } from "react-icons/tb";


const ListActiveOrder = ({ products, loading, handleEditOrder, sendEmail, offset, renewalDays, onDelete, superAdmin }) => {
    const [emailLoadingId, setEmailLoadingId] = useState(null); // Track loading by product ID
    const [showCompanyDetilsModal, setShowCompanyDetilsModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false); // Show the confirm modal
    const [selectedOrderId, setSelectedOrderId] = useState(null); // Store the selected order id for confirmation
    const [customer, setCustomer] = useState({});
    const [flag, setFlag] = useState("");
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
            setEmailLoadingId(null);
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
                setCustomer(customerDetails);
                setShowCompanyDetilsModal(true);
            } else {
                console.error("Failed to fetch company details");
            }
        } catch (error) {
            console.error("Error fetching company details:", error);
            toast.error(error.response?.data?.message || error.message || "Failed to fetch company details");
        }
    }

    const handleSendEmailConfirmation = (orderId) => {
        setFlag("sendEmail");
        setSelectedOrderId(orderId);
        setShowConfirmModal(true); // Show the confirmation modal
    }

    const handleConfirmAction = async () => {
        if (selectedOrderId) {
            await sendRenewalEmail(selectedOrderId); // Send email after confirmation
        }
        setShowConfirmModal(false); // Close the modal
    }

    const handleClose = () => {
        setShowConfirmModal(false); // Close the modal without doing anything
    }
    const handleDelete = (id, customerId) => {
        setFlag("delete");
        setSelectedOrderId(id);
        setShowConfirmModal(true);
    }
    const onCustomerProductDelete = async () => {
        const response = await onDelete(selectedOrderId)
        if (response) {
            setShowConfirmModal(false);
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
                        <th>Qty</th>
                        <th>HSN/SAC</th>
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
                                    <Link to="#" onClick={() => handleEdit(order.id, order?.customer_id)} className="text-primary ms-2">
                                        <BsPencil title="Edit" />
                                    </Link>
                                    {superAdmin && (
                                        <Link to="#" onClick={() => handleDelete(order.id, order?.customer_id)} className="text-danger ms-2">
                                            <TbTrash title="Delete" />
                                        </Link>
                                    )}

                                    {calculateDaysBetween(order.start_date, order.expiry_date) < renewalDays && (
                                        <>
                                            {' | '}
                                            {emailLoadingId === order.id ? (
                                                <div className="spinner-border spinner-border-sm text-danger ms-2" role="status">
                                                    <span className="visually-hidden">Sending...</span>
                                                </div>
                                            ) : (
                                                <Link to="#" className="text-primary ms-2" onClick={() => handleSendEmailConfirmation(order.id)}>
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

            {/* Confirmation Modal */}
            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={handleClose}
                    onConfirm={flag === "sendEmail" ? handleConfirmAction : onCustomerProductDelete}
                    heading={flag === "sendEmail" ? 'Send Email' : 'Delete'}
                    content={flag === "sendEmail"
                        ? 'Are you sure you want to send the renewal email?'
                        : 'Are you sure you want to delete this order?'}
                />
            )}
            {showCompanyDetilsModal && (
                <ViewCustomer
                    show={showCompanyDetilsModal}
                    handleClose={() => setShowCompanyDetilsModal(false)}
                    customer={customer}
                />
            )}
        </>
    )
}

export default ListActiveOrder;
