import { DateFormat, DateTimeFormat } from '../../../../utils/DateFormat';
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { TbTrash } from "react-icons/tb";
import { Badge } from 'react-bootstrap';
import { customerOrderStageClasses } from '../../../../utils/OptionUtils';

const ListIncomingOrder = ({ products, loading, handleEdit, offset = 0, superAdmin, handleView, openAddonRenewalModal, openStageModal, setShowConfirmModal, setSelectedOrderId }) => {
  const today = new Date().toISOString().split('T')[0];
   const incomingOrders = products.filter(product =>
        product?.start_date && product.start_date.split('T')[0] >= today
    );
  const handleColumnChange = (record, type) => {
    openStageModal(record, type);
  };
  const handleDelete = (id, customerId) => {
    setSelectedOrderId(id);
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
            <th>PO Number</th>
            <th>Start Date</th>
            <th>Expiry Date</th>
            <th>Qty</th>
            <th>HSN/SAC</th>
            <th>Status</th>
            <th>Stage</th>
            <th>Created On</th>
            <th className='text-center'>Action</th>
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

          ) : incomingOrders.length > 0 ? (
            incomingOrders.map((order, index) => (
              <tr key={order.id}>
                <td>{offset + index + 1}</td>
                <td>{order.id}</td>
                <td>
                  <Link to="" onClick={() => handleView(order.id)}>{order.name}</Link>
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
                <td>{order?.product?.type}</td>
                <td>{order?.product_type}</td>
                <td>{order?.invoice_no}</td>
                <td>{DateFormat(order?.start_date)}</td>
                <td>{DateFormat(order?.expiry_date)}</td>
                <td>{order?.quantity}</td>
                <td>{order?.product?.identification_code}</td>
                <td>
                  <span className={`badge ${order?.status === 'inactive'
                    ? 'bg-dark'
                    : order?.expiry_date && order?.expiry_date.split('T')[0] > today
                      ? 'bg-success'
                      : 'bg-danger'
                    }`}>
                    {
                      order?.status === 'inactive'
                        ? 'Inactive'
                        : order?.expiry_date && order?.expiry_date.split('T')[0] > today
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
                  <Link to="#" onClick={() => handleEdit(order.id, order?.customer_id)} className="text-primary ms-2">
                    <BsPencil title="Edit" />
                  </Link>
                  {superAdmin && (
                    <Link to="#" onClick={() => handleDelete(order.id, order?.customer_id)} className="text-danger ms-2">
                      <TbTrash title="Delete" />
                    </Link>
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
    </>
  )
}

export default ListIncomingOrder