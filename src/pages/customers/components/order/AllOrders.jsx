import { DateFormat } from '../../../../utils/DateFormat';


const AllOrders = ({ loading, products }) => {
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
            <th>status</th>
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
          ) : allOrders.length > 0 ? (
            allOrders.map((product, index) => (
              <tr key={product.id}>
                <td>{index + 1}</td>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.type}</td>
                <td>{product.product_type}</td>
                <td>{DateFormat(product.start_date)}</td>
                <td>{DateFormat(product.expiry_date)}</td>
                <td>{product.quantity}</td>
                <td>{product.identification_code}</td>
                <td>{calculateDaysBetween(product?.start_date, product?.expiry_date)} Days</td>
                <td>
                  <span className={`badge ${product.status === 'inactive'
                    ? 'bg-dark'
                    : product?.expiry_date && product?.expiry_date.split('T')[0] > today
                      ? 'bg-success'
                      : 'bg-danger'
                    }`}>
                    {
                      product.status === 'inactive'
                        ? 'Inactive'
                        : product?.expiry_date && product.expiry_date.split('T')[0] > today
                          ? 'Active'
                          : 'Expired'
                    }
                  </span>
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

export default AllOrders