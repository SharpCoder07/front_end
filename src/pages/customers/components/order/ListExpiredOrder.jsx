import React from 'react'
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { TbHelpTriangle } from "react-icons/tb"
// import { DateFormat } from '../../../../utils/DateFormat'
const ListExpiredOrder = ({ products, loading, handleEdit, toggleView }) => {
    const today = new Date().toISOString().split('T')[0];
    const expiredOrders = products.filter(product =>
        product.expiry_date.split('T')[0] < today
      );
    return (
        <table className="table table-sm table-hover table-nowrap card-table">
            <thead>
                <tr>
                    <th>Product Name</th>
                    <th>Type</th>
                    <th>Product Type</th>
                    <th>Start Date</th>
                    <th>Expiry Date</th>
                    <th>Quantity</th>
                    <th>ID Code</th>
                    <th>In Stock</th>
                    <th>status</th>
                    <th>Action</th>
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
                    expiredOrders.map((product) => (
                        <tr key={product.id}>
                            <td>{product.name}</td>
                            <td>{product.type}</td>
                            <td>{product.product_type}</td>
                            <td>{new Date(product.start_date).toLocaleDateString()}</td>
                            <td>{new Date(product.expiry_date).toLocaleDateString()}</td>
                            <td>{product.quantity}</td>
                            <td>{product.identification_code}</td>
                            <td>{product.in_stock ? 'Yes' : 'No'}</td>
                            <td>
                                <span className={`badge ${product.expiry_date < today ? 'bg-danger' : 'bg-success'}`}>
                                    {product.expiry_date < today ? 'Expired' : 'Active'} {}
                                </span>
                            </td>
                            <td>
                                <Link to="#" onClick={() => handleEdit(product.id)}><BsPencil title="Edit" /></Link>
                                    {' | '}
                                    <Link to="#" onClick={() => {
                                        toggleView('supports');
                                    }}>
                                        <TbHelpTriangle title="Product Ticket" />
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
    )
}

export default ListExpiredOrder