import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { BsPencil } from 'react-icons/bs';
import { MdOutlineMail, MdAutorenew } from 'react-icons/md';
import { DateFormat } from '../../../../utils/DateFormat';
import CustomersService from '../../../../services/CustomersService';
import { toast } from 'react-toastify';
import ConfirmModal from '../../../../modals/ConfirmModal';
import CreateUpdateProductModal from '../modals/CreateUpdateProductModal';
import { useForm } from 'react-hook-form';
import { TbTrash } from 'react-icons/tb';
import ProductService from '../../../../services/ProductService';
import { customerOrderStageClasses } from '../../../../utils/OptionUtils';

const ListExpiredOrder = ({ products, loading, handleEdit, onSubmit, handleDeleteClick, superAdmin, handleView, openStageModal }) => {
    const { register, handleSubmit, setValue, formState: { errors }, control, watch, reset } = useForm();
    const today = new Date().toISOString().split('T')[0];
    const [emailLoadingId, setEmailLoadingId] = useState(null);
    const [showRenewalModal, setShowRenewalModal] = useState(false);
    const [product, setProduct] = useState({});
    const [vendorList, setVendorList] = useState([]);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState(null);
    const expiredOrders = products.filter(product =>
        product?.expiry_date && product.expiry_date.split('T')[0] < today
    );

    const sendEmail = async (id) => {
        setEmailLoadingId(id);
        try {
            const response = await CustomersService.sendEmail({ id, type: 'expired' });
            if (response.status === 200) {
                toast.success(response?.data?.message);
            } else {
                toast.error(response?.data?.message || 'Failed to send email.');
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error in sending email');
            console.error("Error in sending email", error);
        } finally {
            setEmailLoadingId(null);
        }
    };

    const renew = async (product) => {
        const categoryType = product?.category?.type;
        const productData = { value: product.product_id, label: product.name, categoryType: categoryType, renewal_id: product.id };
        setProduct(productData);
        setShowRenewalModal(true);
        fetchVendorList();
    };

    const onSubmitRenewal = async (data) => {
        onSubmit(data);
        setShowRenewalModal(false);
    };

    const handleSendEmailConfirmation = (orderId) => {
        setSelectedOrderId(orderId); // Set the selected order ID
        setShowConfirmModal(true); // Show the confirmation modal
    };

    const handleConfirmAction = async () => {
        if (selectedOrderId) {
            await sendEmail(selectedOrderId);  // Send email with the selected order ID
        }
        setShowConfirmModal(false);
    };

    const handleClose = () => {
        setShowConfirmModal(false);
    };

    const handleDelete = (id) => {
        handleDeleteClick(id);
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
    return (
        <>
            <table className="table table-sm table-hover table-nowrap card-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Order ID</th>
                        <th>Product Name</th>
                        <th>PO Number</th>
                        <th>Type</th>
                        <th>Product Type</th>
                        <th>Start Date</th>
                        <th>Expiry Date</th>
                        <th>Qty</th>
                        <th>ID Code</th>
                        <th>Status</th>
                        <th>Stage</th>
                        <th className='text-center'>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="10" className="text-center">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="sr-only">Loading...</span>
                                </div>
                            </td>
                        </tr>
                    ) : expiredOrders.length > 0 ? (
                        expiredOrders.map((product, index) => (
                            <tr key={product.id}>
                                <td>{index + 1}</td>
                                <td>{product.id}</td>
                                <td>
                                    <Link to="" onClick={() => handleView(product.id)}>{product.name}</Link>
                                    {product.children?.length > 0 && (
                                        <ul className="mb-0 ps-3 small text-muted">
                                            {product.children.map((child, idx) => (
                                                <li key={`${product.id}-${idx}`} className="mb-2">
                                                    <div>
                                                        {child.id &&
                                                            <div>
                                                                <Link to="#" onClick={() => handleEdit(child.id)} className="me-2">
                                                                    <BsPencil title="Edit" />
                                                                </Link>
                                                                Order ID: {child.id}
                                                            </div>}
                                                        <Link to="#" onClick={() => handleView(child.id)} className="text-decoration-none">
                                                            Invoice: {child.invoice_no}
                                                        </Link>
                                                    </div>
                                                    {child.start_date && <div>Start Date: {DateFormat(child.start_date)}</div>}
                                                    {child.expiry_date && <div>Expiry Date: {DateFormat(child.expiry_date)}</div>}
                                                    {child.quantity && <div>Quantity: {child.quantity}</div>}
                                                    {child.identification_code && <div>HSN/SAC: {child.identification_code}</div>}

                                                    {/* Separator except for the last child */}
                                                    {idx !== product.children.length - 1 && <hr className="my-2" />}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </td>
                                <td>{product?.invoice_no}</td>
                                <td>{product?.type}</td>
                                <td>{product?.product_type}</td>
                                <td>{DateFormat(product?.start_date)}</td>
                                <td>{DateFormat(product?.expiry_date)}</td>
                                <td>{product?.quantity}</td>
                                <td>{product?.identification_code}</td>
                                <td>
                                    <span className={`badge ${product?.status === 'renewed'
                                            ? 'bg-info'
                                            : product.expiry_date.split('T')[0] < today
                                                ? 'bg-danger'
                                                : 'bg-success'
                                        }`}>
                                        {product.status === 'renewed'
                                            ? product?.status.charAt(0).toUpperCase() + product.status.slice(1) // Show status from backend, capitalized
                                            : product.expiry_date.split('T')[0] < today
                                                ? 'Expired'
                                                : 'Active'}
                                    </span>
                                </td>
                                <td>
                                    <span className={`ms-2 me-2 badge ${customerOrderStageClasses[product?.stage]}`}
                                        onClick={() => openStageModal(product, 'stage')}
                                    >{product?.stage}</span>
                                </td>
                                <td>
                                    {superAdmin && (
                                        <Link to="#" onClick={() => handleDelete(product.id)}>
                                            <TbTrash title="Delete" className="me-2 text-danger" />
                                        </Link>
                                    )}
                                    {product.status !== 'renewed' && (
                                        <>
                                            <Link to="#" onClick={() => handleEdit(product.id)}>
                                                <BsPencil title="Edit" className="me-2 text-primary" />
                                            </Link>

                                            {emailLoadingId === product.id ? (
                                                <span className="spinner-border spinner-border-sm text-primary" role="status" />
                                            ) : (
                                                <Link to="#" onClick={() => handleSendEmailConfirmation(product.id)} className="text-primary me-2">
                                                    <MdOutlineMail title="Send Email" />
                                                </Link>
                                            )}

                                            <Link to="#" onClick={() => renew(product)} className="text-primary me-2">
                                                <MdAutorenew title="Renew" />
                                            </Link>
                                        </>
                                    )}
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

            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={handleClose}
                    onConfirm={handleConfirmAction}
                    id={selectedOrderId}
                    heading="Send Renewal Email"
                    content="Are you sure you want to send the renewal email for this order?"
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
                    reset={reset}
                    flag={'renewal'}
                    watch={watch}
                    productList={products}
                    vendorList={vendorList}
                    product={product}
                />
            )}
        </>
    );
};

export default ListExpiredOrder;
