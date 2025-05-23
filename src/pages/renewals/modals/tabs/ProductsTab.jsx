import React from 'react';

const ProductsTab = ({ products }) => {
  return (
    <>
      {products?.length > 0 ? (
        <div className="table-responsive">
          <table className="table">
            <thead>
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
                  <td>{product.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No products found</p>
      )}
    </>
  );
};

export default ProductsTab;