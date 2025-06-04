import { DateFormat } from '../../../../utils/DateFormat';
import { TbTrash } from "react-icons/tb";
import { Link } from 'react-router-dom';
import { BsPencil } from 'react-icons/bs'



const AllOrders = ({ loading, products, handleEdit, handleDeleteClick, superAdmin, handleView }) => {
  const today = new Date().toISOString().split('T')[0];
  const allOrders = products?.filter(p => {
    if (!p.start_date && !p.expiry_date) return true;

    if (p.start_date && p.expiry_date) {
      const now = new Date();
      const start = new Date(p.start_date);
      const end = new Date(p.expiry_date);
      return now >= start && now <= end;
    }

    // Exclude otherwise
    return false;
  });

  const calculateDaysBetween = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Convert ms to days
    return diffDays;
  };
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
            <th>Days to go</th>
            <th>Status</th>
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
              const { id, name, type, product_type, start_date, expiry_date, quantity, identification_code, status } = product;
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
                <tr key={id}>
                  <td>{index + 1}</td>
                  <td>{id}</td>
                  <td><Link to="" onClick={() => handleView(id)}>{name}</Link></td>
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
                    {superAdmin && (
                      <>
                        <Link to="#" onClick={() => handleEdit(id)} className="me-2">
                          <BsPencil title="Edit" />
                        </Link>
                        <Link to='' className='text-danger ms-2' onClick={() => handleDeleteClick(id)}>
                          <TbTrash title='Delete' />
                        </Link>
                      </>
                    )}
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