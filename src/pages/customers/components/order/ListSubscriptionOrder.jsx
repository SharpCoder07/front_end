import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { TbTrash } from "react-icons/tb";
import { DateFormat, DateTimeFormat } from '../../../../utils/DateFormat'
import { MdOutlineMail } from "react-icons/md";
import CustomersService from '../../../../services/CustomersService';
import CustomerProductService from '../../../../services/CustomerProductService';
import { toast } from 'react-toastify';
import ConfirmModal from '../../../../modals/ConfirmModal';
import { MdOutlineAddBox } from "react-icons/md";
import CreateUpdateProductModal from '../modals/CreateUpdateProductModal';
import { useForm } from 'react-hook-form';
import { Badge } from 'react-bootstrap';
import { customerOrderStageClasses } from '../../../../utils/OptionUtils';



const ListSubscriptionOrder = ({ products, loading, handleEdit, setProducts, onSubmit, superAdmin, handleView, openAddonRenewalModal, openStageModal }) => {
    const { register, handleSubmit, setValue, formState: { errors }, control, reset } = useForm();
    const today = new Date().toISOString().split('T')[0];
    const activeSubscriptionProducts = products?.filter(p => {
        const categoryType = p?.product?.category?.type;
        const expiryDate = p?.expiry_date?.split('T')[0];

        return (
            categoryType && categoryType === 'subscription' &&
            expiryDate &&
            expiryDate > today
        );
    });


    const [emailLoadingId, setEmailLoadingId] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [modalType, setModalType] = useState('delete');
    const [showRenewalModal, setShowRenewalModal] = useState(false);
    const [id, setId] = useState(null);
    const [product, setProduct] = useState({});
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
            setEmailLoadingId(null);
        }
    };
    const calculateDaysBetween = (start, end) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffTime = endDate.getTime() - startDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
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
        setModalType('delete');
        setShowConfirmModal(true);
    }

    const handleEmailConfirmModal = (id) => {
        setId(id);
        setModalType('email');
        setShowConfirmModal(true);
    };

    const handleConfirmAction = async (id) => {
        if (!id) return;
        if (modalType === 'delete') {
            await handleDelete(id);
        } else if (modalType === 'email') {
            await sendEmail(id);
            handleClose();
        }
    };

    const addOn = async (product) => {
        const categoryType = product?.category?.type;
        const productData = { value: product.product_id, label: product.name, expiry_date: product.expiry_date, categoryType: categoryType, parent_id: product.id };
        setProduct(productData);
        setShowRenewalModal(true);
    }
    const onSubmitRenewal = async (data) => {
        const response = await onSubmit(data);
        if (response) {
            setShowRenewalModal(false);
        }
    }

    return (
        <>
            <table className="table table-sm table-hover table-nowrap card-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Order Id</th>
                        <th>Product Name</th>
                        <th>Invoice No</th>
                        <th>Type</th>
                        <th>Product Type</th>
                        <th>Start Date</th>
                        <th>Expiry Date</th>
                        <th>Qty</th>
                        <th>HSN/SAC</th>
                        <th>Days to go</th>
                        <th>status</th>
                        <th>Stage</th>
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
                    ) : activeSubscriptionProducts.length > 0 ? (
                        activeSubscriptionProducts.map((product, index) => (
                            <tr key={product.id}>
                                <td>{index + 1}</td>
                                <td>{product.id}</td>
                                <td>
                                    <Link to="" onClick={() => handleView(product.id)} > {product.name}</Link>
                                    {product.children?.length > 0 && (
                                        <ul className="mb-0 ps-3 small text-muted">
                                            {product.children.map((child, idx) => (
                                                <li key={child.id} className="mb-2">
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
                                                    {child.start_date && <div>Start Date: {DateTimeFormat
                                                        (child.start_date)}</div>}
                                                    {child.expiry_date && <div>Expiry Date: {DateFormat(child.expiry_date)}</div>}
                                                    {child.quantity && <div>Quantity: {child.quantity}</div>}
                                                    {child.identification_code && <div>HSN/SAC: {child.identification_code}</div>}

                                                    {/* Separator except for the last child */}
                                                    {idx !== product.children.length - 1 && <hr className="my-2" />}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    {product.renewals?.length > 0 && (
                                        <Badge
                                            bg="warning"
                                            className="me-2"
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => openAddonRenewalModal(product, 'renewals')}
                                        >
                                            Renewals ({product.renewals.length})
                                        </Badge>

                                    )}
                                </td>
                                <td>{product.invoice_no}</td>
                                <td>{product.type}</td>
                                <td>{product.product_type}</td>
                                <td>{DateFormat(product.start_date)}</td>
                                <td>{DateFormat(product.expiry_date)}</td>
                                <td>{product.quantity}</td>
                                <td>{product.identification_code}</td>
                                <td>{calculateDaysBetween(product.start_date, product.expiry_date)} Days</td>
                                <td>
                                    <span className={`badge ${product.status === 'inactive'
                                        ? 'bg-dark'
                                        : product.expiry_date && product.expiry_date.split('T')[0] > today
                                            ? 'bg-success'
                                            : 'bg-danger'
                                        }`}>
                                        {
                                            product.status === 'inactive'
                                                ? 'Inactive'
                                                : product.expiry_date && product.expiry_date.split('T')[0] > today
                                                    ? 'Active'
                                                    : 'Expired'
                                        }
                                    </span>
                                </td>
                                 <td>
                                    <span className={`badge ${customerOrderStageClasses[product?.stage]}`}
                                    onClick={() => openStageModal(product, 'stage')}
                                    >{product?.stage}</span>
                                    </td>
                                <td className="text-nowrap"> {/* Added text-nowrap class directly */}
                                    {/* Edit Link */}


                                    {superAdmin && (
                                        <>
                                            <Link to="#" onClick={() => handleConfirmModal(product.id)} className="text-danger me-2">
                                                <TbTrash title="Delete" />
                                            </Link>
                                        </>
                                    )}
                                    <Link to="#" onClick={() => handleEdit(product.id)} className="me-2">
                                        <BsPencil title="Edit" />
                                    </Link>

                                    {/* Renew Link */}
                                    <Link to="#" onClick={() => addOn(product)} className="me-2">
                                        <MdOutlineAddBox title="Add On" />
                                    </Link>

                                    {/* Conditional Email Link */}
                                    {calculateDaysBetween(product.start_date, product.expiry_date) < 30 && (
                                        emailLoadingId === product.id ? (
                                            <div className="spinner-border spinner-border-sm text-danger d-inline-block" role="status">
                                                <span className="visually-hidden">Sending...</span>
                                            </div>
                                        ) : (
                                            <Link
                                                to="#"
                                                className="text-primary"
                                                onClick={() => handleEmailConfirmModal(product.id)}
                                                disabled={emailLoadingId !== null} // Optional: disables others while one is loading
                                            >
                                                <MdOutlineMail title="Send Email" />
                                            </Link>
                                        )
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
            {showConfirmModal && (
                <ConfirmModal
                    show={showConfirmModal}
                    onCancel={handleClose}
                    onConfirm={handleConfirmAction}
                    id={id}
                    heading={modalType === 'delete' ? 'Delete Order' : 'Send Renewal Email'}
                    content={
                        modalType === 'delete'
                            ? 'Are you sure you want to delete this order?'
                            : 'Are you sure you want to send the renewal email for this order?'
                    }
                    type={modalType === 'delete' ? 'delete' : 'info'}
                />
            )}

            {showRenewalModal && (
                <CreateUpdateProductModal
                    show={showRenewalModal}
                    handleClose={() => setShowRenewalModal(false)}
                    register={register}
                    product={product}
                    errors={errors}
                    handleSubmit={handleSubmit}
                    setValue={setValue}
                    onSubmit={onSubmitRenewal}
                    control={control}
                    flag={'addon'}
                    productList={products}
                    reset={reset}
                />
            )}
        </>
    )
}

export default ListSubscriptionOrder