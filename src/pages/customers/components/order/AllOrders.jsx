import { DateFormat, DateTimeFormat } from '../../../../utils/DateFormat';
import { TbEye, TbPhoneCall, TbTrash } from "react-icons/tb";
import { Link } from 'react-router-dom';
import { BsPencil } from 'react-icons/bs'
import { Badge } from 'react-bootstrap';
import { customerOrderStageClasses } from '../../../../utils/OptionUtils';

const AllOrders = ({ loading, products, handleEdit, handleDeleteClick, superAdmin, handleView, openAddonRenewalModal, openStageModal, openCallLogModal, viewCallLogModal }) => {
  const today = new Date().toISOString().split('T')[0];
  const allOrders = products?.filter(p => {
    if (!p.start_date && !p.expiry_date) return true;

    if (p.start_date && p.expiry_date) {
      const now = new Date();
      const start = new Date(p.start_date);
      const end = new Date(p.expiry_date);
      return now >= start && now <= end;
    }
    return false;
  });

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
            <th>Status</th>
            <th>Stage</th>
            {superAdmin && <th>Actions</th>}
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
          ) : allOrders.length === 0 ? (
            <tr>
              <td colSpan="11" className="text-center">No order available</td>
            </tr>
          ) : (
            allOrders.map((product, index) => {
              const { id, name, type, product_type, start_date, expiry_date, quantity, identification_code, status, stage, invoice_no } = product;
              const hasDates = start_date && expiry_date;
              const isActive = hasDates && expiry_date.split('T')[0] > today;
              const badgeClass = status === 'inactive'
                ? 'bg-dark'
                : isActive
                  ? 'bg-success'
                  : 'bg-danger';
              const badgeText = status === 'inactive'
                ? 'Inactive'
                : isActive
                  ? 'Active'
                  : 'Expired';

              return (
                <tr key={id || `parent-${id}`}>
                  <td>{index + 1}</td>
                  <td>{id}</td>
                  <td>
                    <Link to="" onClick={() => handleView(id)}>{name}</Link>
                    {product.children?.length > 0 && (
                      <ul className="mb-0 ps-3 small text-muted">
                        {product.children.map((child, idx) => (
                          (child.id) &&
                          <li key={child.id || `child-${idx}`} className="mb-2">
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
                  <td>{invoice_no}</td>
                  <td>{type}</td>
                  <td>{product_type}</td>
                  <td>{DateFormat(start_date)}</td>
                  <td>{DateFormat(expiry_date)}</td>
                  <td>{quantity}</td>
                  <td>{identification_code}</td>
                  <td>
                    {hasDates ? `${calculateDaysBetween(start_date, expiry_date)} Days` : '--'}
                  </td>
                  <td>
                    {hasDates ? (
                      <span className={`badge ${badgeClass}`}>{badgeText}</span>
                    ) : (
                      '--'
                    )}
                  </td>
                  <td>
                    <span className={`badge ${customerOrderStageClasses[stage]}`}
                      onClick={() => openStageModal(product, 'stage')}
                    >{stage}</span>
                  </td>
                  <td className="text-nowrap">
                    {/* Super Admin Actions */}
                    {superAdmin && (
                      <>
                        <Link
                          to="#"
                          onClick={() => handleEdit(id)}
                          className="text-secondary me-2"
                          title="Edit"
                        >
                          <BsPencil size={16} />
                        </Link>
                        <Link
                          to="#"
                          onClick={() => handleDeleteClick(id)}
                          className="text-danger me-2"
                          title="Delete"
                        >
                          <TbTrash size={16} />
                        </Link>
                      </>
                    )}

                    {/* Communication Actions */}
                    <Link
                      to="#"
                      onClick={() => openCallLogModal(product.id)}
                      className="text-info me-2"
                      title="Create Call Log"
                    >
                      <TbPhoneCall size={16} />
                    </Link>
                    <Link
                      to="#"
                      onClick={() => viewCallLogModal(product.id)}
                      className="text-primary me-2"
                      title="View Call Log"
                    >
                      <TbEye size={16} />
                    </Link>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

    </>
  )
}

export default AllOrders