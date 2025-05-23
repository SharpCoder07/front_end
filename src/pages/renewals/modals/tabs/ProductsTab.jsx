import React from 'react';

const ProductsTab = ({ products }) => {
  return (
    <>
      {products?.length > 0 ? (
        <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
          <table className="table table-striped mb-0">
            <thead className="bg-light position-sticky top-0">
              <tr>
                <th>Product</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Start Date</th>
                <th>Expiry Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.product?.name || 'N/A'}</td>
                  <td>{product.product_type}</td>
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