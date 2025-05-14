import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { MdOutlineMail } from "react-icons/md";
import { DateFormat } from '../../utils/DateFormat';
import { MdAutorenew } from "react-icons/md";
// import CreateUpdateProductModal from '../modals/CreateUpdateProductModal';
import Pagination from '../../components/Pagination';
import CreateUpdateProductModal from '../customers/components/modals/CreateUpdateProductModal';
import { useForm } from 'react-hook-form';


const ListExpiredOrder = ({ products, sendEmail, handleEdit, loading, currentPage, itemsPerPage, onSubmit }) => {
    const { register, handleSubmit, setValue, formState: { errors }, control, reset} = useForm();
    const today = new Date().toISOString().split('T')[0];
    const [emailLoadingId, setEmailLoadingId] = useState(null);
    const [showRenewalModal, setShowRenewalModal] = useState(false);
    const[product, setProduct] = useState({});
    const [customerId, setCustomerId] = useState('');
    

    const expiredOrders = products.filter(product =>
        product?.expiry_date && product.expiry_date.split('T')[0] < today
    );
    const filteredRecords = expiredOrders.length;
    const perPage = Number(itemsPerPage) || 20;
    const totalPages = Math.ceil(filteredRecords / perPage);
    const safeCurrentPage = Math.min(currentPage, totalPages) || 1;

    const sendRenewalEmail = async (id) => {
        setEmailLoadingId(id)
       const emailSent = await sendEmail(id, 'expired')
        if (emailSent) {
            setEmailLoadingId(null)
        }
    }
    const renew = async(id, name, customerId='') => {
        const productData = { value: id, label: name };
        setProduct(productData);
        setCustomerId(customerId);
        setShowRenewalModal(true);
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
                        <th>Customer Name</th>
                        <th>Product Name</th>
                        <th>Type</th>
                        <th>Product Type</th>
                        <th>Start Date</th>
                        <th>Expiry Date</th>
                        <th>Quantity</th>
                        <th>ID Code</th>
                        <th>status</th>
                        <th>Action</th>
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
                        expiredOrders.map((expiredOrder) => (
                            <tr key={expiredOrder.id}>
                                <td>{expiredOrder.id}</td>
                                <td>{expiredOrder?.customer?.company ?? 'N/A'}</td>
                                <td>{expiredOrder?.product?.name}</td>
                                <td>{expiredOrder?.product?.type}</td>
                                <td>{expiredOrder.product_type}</td>
                                <td>{DateFormat(expiredOrder.start_date)}</td>
                                <td>{DateFormat(expiredOrder.expiry_date)}</td>
                                <td>{expiredOrder.quantity}</td>
                                <td>{expiredOrder?.product?.identification_code}</td>
                                <td>
                                    <span className={`badge ${expiredOrder.expiry_date < today ? 'bg-danger' : 'bg-success'}`}>
                                        {expiredOrder.expiry_date < today ? 'Expired' : 'Active'} { }
                                    </span>
                                </td>
                                <td>
                                    <Link to="#" onClick={() => handleEdit(expiredOrder.id)}><BsPencil title="Edit" /></Link>
                                    {' | '}
                                    {emailLoadingId === expiredOrder.id ? (
                                        <span className="spinner-border spinner-border-sm text-primary" role="status" />
                                    ) : (
                                        <Link to="#" onClick={() => sendRenewalEmail(expiredOrder.id)}>
                                            <MdOutlineMail title="Send Email" />
                                        </Link>
                                    )}
                                    {' | '}
                                    <Link to="#" onClick={() => renew(expiredOrder.product_id, expiredOrder?.product?.name, expiredOrder.customer_id)}>
                                        <MdAutorenew title="Renew" />
                                    </Link>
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
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={safeCurrentPage}
            />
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
                productList={products}
                product={product}
                />
            )}
        </>
    )
}

export default ListExpiredOrder