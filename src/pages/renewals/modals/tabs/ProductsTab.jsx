import { DateFormat, DateTimeFormat } from "../../../../utils/DateFormat";
const ProductsTab = ({ products }) => {
  return (
    <>
      {products?.length > 0 ? (
        <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
          <table className="table table-striped mb-0">
            <thead className="bg-light position-sticky top-0">
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Type</th>
                <th>Invoice</th>
                <th>Quantity</th>
                <th>Start Date</th>
                <th>Expiry Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product?.id}</td>
                  <td>{product.product?.name || 'N/A'}
                    {product?.children?.length > 0 && (
                      <ul className="mb-0 ps-3 small text-muted">
                        {product?.children?.length > 0 && (
                          <div className="mt-3">
                            <div className="fw-semibold mb-2 text-muted">
                              Add On Products ({product.children.length})
                            </div>
                            <ul className="mb-0 ps-3 small text-muted" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                              {product.children.map((child, idx) => (
                                <li key={child?.id} className="mb-3 border rounded p-2 bg-light">
                                  {child?.id && <div><strong>Product ID:</strong> {child.id}</div>}
                                  {child?.invoice_no && <div><strong>Invoice:</strong> {child.invoice_no}</div>}
                                  {child?.start_date && <div><strong>Start Date:</strong> {DateTimeFormat(child.start_date)}</div>}
                                  {child?.expiry_date && <div><strong>Expiry Date:</strong> {DateFormat(child.expiry_date)}</div>}
                                  {child?.quantity && <div><strong>Quantity:</strong> {child.quantity}</div>}
                                  {child?.identification_code && <div><strong>HSN/SAC:</strong> {child.identification_code}</div>}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      </ul>
                    )}

                     {product?.renewals?.length > 0 && (
                      <ul className="mb-0 ps-3 small text-muted">
                        {product?.renewals?.length > 0 && (
                          <div className="mt-3">
                            <div className="fw-semibold mb-2 text-muted">
                              Renewals Products ({product.renewals.length})
                            </div>
                            <ul className="mb-0 ps-3 small text-muted" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                              {product.renewals.map((child, idx) => (
                                <li key={child?.id} className="mb-3 border rounded p-2 bg-light">
                                  {child?.id && <div><strong>Product ID:</strong> {child.id}</div>}
                                  {child?.invoice_no && <div><strong>Invoice:</strong> {child.invoice_no}</div>}
                                  {child?.start_date && <div><strong>Start Date:</strong> {DateTimeFormat(child.start_date)}</div>}
                                  {child?.expiry_date && <div><strong>Expiry Date:</strong> {DateFormat(child.expiry_date)}</div>}
                                  {child?.quantity && <div><strong>Quantity:</strong> {child.quantity}</div>}
                                  {child?.identification_code && <div><strong>HSN/SAC:</strong> {child.identification_code}</div>}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      </ul>
                    )}
                  </td>
                  <td>{product.product_type}</td>
                  <td>{product?.invoice_no || 'N/A'}</td>
                  <td>{product.quantity}</td>
                  <td>{new Date(product.start_date).toLocaleDateString()}</td>
                  <td>{new Date(product.expiry_date).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge bg-${product.status === 'active' ? 'success' : 'secondary'}`}>
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-muted className='text-center'">No products found</p>
      )}
    </>
  );
};

export default ProductsTab;