import { useState } from 'react'
import { toast } from 'react-toastify'
import { DateFormat, DateTimeFormat } from '../../utils/DateFormat';
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { MdOutlineMail } from "react-icons/md";
import CustomersService from '../../services/CustomersService';
import ViewCustomer from './modals/ViewCustomer';
import ConfirmModal from '../../modals/ConfirmModal';
import { TbTrash, TbPhoneCall, TbEye } from "react-icons/tb";
import { Badge } from 'react-bootstrap';
import { MdAutorenew } from "react-icons/md";
import { customerOrderStageClasses } from '../../utils/OptionUtils';
import CreateUpdateProductModal from '../customers/components/modals/CreateUpdateProductModal';
import { useForm } from 'react-hook-form';
import ProductService from '../../services/ProductService';
import { IoBagCheckOutline } from "react-icons/io5";


const ListActiveOrder = ({ products, loading, handleEditOrder, sendEmail, offset, renewalDays, onDelete, superAdmin, handleView, openAddonRenewalModal, openCallLogModal, viewCallLogModal, openStageChangeModal, onSubmit }) => {
    const { register, handleSubmit, formState: { errors }, reset, setValue, watch, control } = useForm();
    const [emailLoadingId, setEmailLoadingId] = useState(null); // Track loading by product ID
    const [showCompanyDetilsModal, setShowCompanyDetilsModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState(null); // Store the selected order id for confirmation
    const [customer, setCustomer] = useState({});
    const [flag, setFlag] = useState("");
    const [showRenewalModal, setShowRenewalModal] = useState(false);
    const [product, setProduct] = useState({});
    const today = new Date().toISOString().split('T')[0];
    const [vendorList, setVendorList] = useState([]);
    const [customerId, setCustomerId] = useState('');
    const activeOrders = products?.filter(product =>
        product?.expiry_date && product?.expiry_date.split('T')[0] > today
    );
    const renewedIds = new Set(
        activeOrders
            .filter(order => order.renewal_id)
            .map(order => order.renewal_id)
    );
    console.log("renewedIds", renewedIds);


    const calculateDaysBetween = (start, end) => {
        const today = new Date();
        const endDate = new Date(end);

        // Set time to midnight to ignore hours/minutes/seconds
        today.setHours(0, 0, 0, 0);
        endDate.setHours(0, 0, 0, 0);
        const diffTime = endDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays >= 0 ? diffDays : 0; // Return 0 if the date has passed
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
            toast.error(error.response?.data?.message || error.message || "Failed to fetch company details");
            console.error("Error fetching company details:", error);
        }
    }

    const handleSendEmailConfirmation = (orderId) => {
        setFlag("sendEmail");
        setSelectedOrderId(orderId);
        setShowConfirmModal(true);
    }

    const handleConfirmAction = async () => {
        if (selectedOrderId) {
            await sendRenewalEmail(selectedOrderId); // Send email after confirmation
        }
        setShowConfirmModal(false);
    }

    const handleClose = () => {
        setShowConfirmModal(false);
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

    const openModal = (id) => {
        openCallLogModal(id)
    }

    const handleColumnChange = (record, type) => {
        openStageChangeModal(record, type);
    };

    const fetchVendorList = async () => {
        try {
            const response = await ProductService.vendorList();
            if (response.status === 200) {
                const vendorList = response?.data?.data;
                setVendorList(vendorList);
            } else {
                console.error("Failed to fetch vendor list");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Failed to fetch vendor list");
            console.error("Error fetching vendor list:", error);
        }
    }
    const renew = async (order) => {
        const productData = { value: order.product_id, label: order?.product?.name, renewal_id: order?.id, categoryType: order?.product?.category?.type };
        setProduct(productData);
        setCustomerId(order.customer_id);
        setShowRenewalModal(true);
        fetchVendorList();
    }
    const onSubmitRenewal = async (data) => {
        data.customer_id = customerId
        const response = await onSubmit(data);
        if (response) {
            setShowRenewalModal(false);
        }
    }
    return (
        <>
            <table className="table table-sm table-nowrap">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Order Id</th>
                        <th className='sticky-top sticky-left'>Customer Name</th>
                        <th>Product Name</th>
                        <th>Type</th>
                        <th>Product Type</th>
                        <th>PO Number</th>
                        <th>Start Date</th>
                        <th>Expiry Date</th>
                        <th>Qty</th>
                        <th>HSN/SAC</th>
                        <th>Days to go</th>
                        <th>Status</th>
                        <th>Stage</th>
                        <th>Created On</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="12" className="text-center">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </td>
                        </tr>

                    ) : activeOrders.length > 0 ? (
                        activeOrders.map((order, index) => (
                            <tr key={order.id}>
                                <td>{offset + index + 1}</td>
                                <td>{order.id}</td>
                                <td className='sticky-left'>
                                    <Link to="#" onClick={() => showCompanyDetils(order?.customer_id)}>
                                        {order?.customer?.company ?? 'N/A'}
                                    </Link>
                                    {order?.children?.length > 0 && (
                                        <ul className="mb-0 ps-3 small text-muted">
                                            {order?.children?.map((child, idx) => (
                                                <li key={child?.id} className="mb-2">
                                                    <div>
                                                        {child?.id &&
                                                            <div>
                                                                <Link to="#" onClick={() => handleEdit(child?.id)} className="me-2">
                                                                    <BsPencil title="Edit" />
                                                                </Link>
                                                                Order ID: {child?.id}
                                                            </div>}
                                                        <Link to="#" onClick={() => handleView(child?.id)} className="text-decoration-none">
                                                            Invoice: {child?.invoice_no}
                                                        </Link>
                                                    </div>
                                                    {child?.start_date && <div>Start Date: {DateTimeFormat
                                                        (child?.start_date)}</div>}
                                                    {child?.expiry_date && <div>Expiry Date: {DateFormat(child?.expiry_date)}</div>}
                                                    {child?.quantity && <div>Quantity: {child?.quantity}</div>}
                                                    {child?.identification_code && <div>HSN/SAC: {child?.identification_code}</div>}

                                                    {/* Separator except for the last child */}
                                                    {idx !== order?.children?.length - 1 && <hr className="my-2" />}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {order?.renewals?.length > 0 && (
                                        <Badge
                                            bg="warning"
                                            className="me-2"
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => openAddonRenewalModal(order, 'renewals')}
                                        >
                                            Renewals ({order?.renewals.length})
                                        </Badge>

                                    )}
                                </td>
                                <td>{order?.product?.name}</td>
                                <td>{order?.product?.type}</td>
                                <td>{order?.product_type}</td>
                                <td>{order?.invoice_no}</td>
                                <td>{DateFormat(order?.start_date)}</td>
                                <td>{DateFormat(order?.expiry_date)}</td>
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
                                    <span className={`badge ${customerOrderStageClasses[order?.stage]}`}
                                        onClick={() => handleColumnChange(order, 'stage')}
                                    >
                                        {order?.stage || 'N/A'}
                                    </span>
                                </td>
                                <td>{DateFormat(order?.createdAt)}</td>
                                <td>
                                    <Link to="#" className="text-info ms-2" onClick={() => openModal(order.id)}>
                                        <TbPhoneCall size={16} title="Create Call Log" />
                                    </Link>
                                    <Link to="#" className="text-primary ms-2" onClick={() => viewCallLogModal(order.id)}>
                                        <TbEye size={16} title="View Call Log" />
                                    </Link>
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
                                            {emailLoadingId === order.id ? (
                                                <div className="spinner-border spinner-border-sm text-danger ms-2" role="status">
                                                    <span className="visually-hidden">Sending...</span>
                                                </div>
                                            ) : (
                                                <Link to="#" className="text-warning ms-2" onClick={() => handleSendEmailConfirmation(order.id)}>
                                                    <MdOutlineMail title="Send Email" />
                                                </Link>
                                            )}
                                            {!renewedIds.has(order.id) ? (
                                                <Link
                                                    to="#"
                                                    className="ms-2"
                                                    onClick={() => renew(order)}
                                                    title="Renew"
                                                >
                                                    <MdAutorenew />
                                                </Link>
                                            ) : (
                                                <span className="ms-2 text-success" title="Already Renewed">
                                                    <IoBagCheckOutline />
                                                </span>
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
            {showRenewalModal && (
                <CreateUpdateProductModal
                    show={showRenewalModal}
                    handleClose={() => setShowRenewalModal(false)}
                    register={register}
                    handleSubmit={handleSubmit}
                    setValue={setValue}
                    onSubmit={onSubmitRenewal}
                    errors={errors}
                    control={control}
                    watch={watch}
                    reset={reset}
                    flag={'renewal'}
                    productList={products}
                    vendorList={vendorList}
                    product={product}
                />
            )}
        </>
    )
}

export default ListActiveOrder;
