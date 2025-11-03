import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MdAutorenew, MdCheckCircle, MdOutlineMail } from "react-icons/md";
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import ConfirmModal from '../../modals/ConfirmModal';
import ProductService from '../../services/ProductService';
import { DaysInRenewed } from '../../utils/ConstantUtils';
import { DateFormat } from '../../utils/DateFormat';
import { customerOrderStageClasses } from '../../utils/OptionUtils';
import CreateUpdateProductModal from '../customers/components/modals/CreateUpdateProductModal';

const ListExpiredOrder = ({ products, sendEmail, loading, onSubmit, offset, openStageChangeModal, billingAddresses }) => {
    const { register, handleSubmit, setValue, formState: { errors }, control, reset, watch} = useForm();
    const today = new Date().toISOString().split('T')[0];
    const [emailLoadingId, setEmailLoadingId] = useState(null);
    const [showRenewalModal, setShowRenewalModal] = useState(false);
    const[product, setProduct] = useState({});
    const [customerId, setCustomerId] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState(null); // Store the selected order id for confirmation
    const [vendorList, setVendorList] = useState([]);

    const expiredOrders = products.filter(product =>
        product?.expiry_date && product.expiry_date.split('T')[0] < today
    );

    const sendRenewalEmail = async (id) => {
        setEmailLoadingId(id)
       const emailSent = await sendEmail(id, 'expired')
        if (emailSent) {
            setEmailLoadingId(null)
        }
    }
    const renew = async(order) => {
        const productData = { value: order.product_id, label: order?.product?.name, renewal_id: order?.id, categoryType: order?.product?.category?.type, customer_id: order?.customer_id };
        setProduct(productData);
        setCustomerId(customerId);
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

     const handleSendEmailConfirmation = (orderId) => {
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

    const handleColumnChange = (order, column) => {
        openStageChangeModal(order, column);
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
                        <th>Created On</th>
                        <th>Qty</th>
                        <th>HSN/SAC</th>
                        <th>status</th>
                         <th>Stage</th>
                        <th className='text-center'>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="11" className="text-center">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="sr-only">Loading...</span>
                                </div>
                            </td>
                        </tr>
                    ) : expiredOrders.length > 0 ? (
                        expiredOrders.map((expiredOrder, index) => (
                            <tr key={expiredOrder.id}>
                                <td>{offset + index + 1 }</td>
                                <td>{expiredOrder.id}</td>
                                <td className='sticky-left'>{expiredOrder?.customer?.company ?? 'N/A'}</td>
                                <td>{expiredOrder?.product?.name}</td>
                                <td>{expiredOrder?.product?.type}</td>
                                <td>{expiredOrder.product_type}</td>
                                <td>{expiredOrder?.invoice_no}</td>
                                <td>{DateFormat(expiredOrder.start_date)}</td>
                                <td>{DateFormat(expiredOrder.expiry_date)}</td>
                                <td>{DateFormat(expiredOrder?.createdAt)}</td>
                                <td>{expiredOrder.quantity}</td>
                                <td>{expiredOrder?.product?.identification_code}</td>
                                <td>
                                    <span className={`badge ${expiredOrder.expiry_date < today ? 'bg-danger' : 'bg-success'}`}>
                                        {expiredOrder.expiry_date < today ? 'Expired' : 'Active'} { }
                                    </span>
                                </td>
                                <td>
                                    <span className={`badge ${customerOrderStageClasses[expiredOrder?.stage]}`}
                                        onClick={() => handleColumnChange(expiredOrder, 'stage')}
                                    >
                                        {expiredOrder?.stage || 'N/A'}
                                    </span>
                                </td>
                                <td>
                                    {emailLoadingId === expiredOrder.id ? (
                                        <span className="spinner-border spinner-border-sm text-primary" role="status" />
                                    ) : (
                                        <Link to="#" onClick={() => handleSendEmailConfirmation(expiredOrder.id)}>
                                            <MdOutlineMail title="Send Email" />
                                        </Link>
                                    )}
                                    {' | '}

                                    {expiredOrder.days_to_go !== null && expiredOrder.days_to_go <= DaysInRenewed ? (
                                        <>
                                        {expiredOrder.can_be_renewed ? (
                                            <Link to="#" className="ms-2" onClick={() => renew(expiredOrder)}>
                                            <MdAutorenew title="Renew" />
                                            </Link>
                                        ) : (
                                            <span className="ms-2 text-success" title="Already Renewed">
                                            <MdCheckCircle />
                                            </span>
                                        )}
                                        </>
                                    ) : null}
                                </td>

                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="10" className="text-center">No expired orders found.</td>
                        </tr>
                    )}
                </tbody>
            </table>

             {/* Confirmation Modal */}
            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={handleClose}
                    onConfirm={handleConfirmAction}
                    heading={'Send Renewal Email'}
                    content={'Are you sure you want to send the renewal email for this order?'}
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
                    billingAddresses={billingAddresses || []}
                />
            )}
        </>
    )
}

export default ListExpiredOrder