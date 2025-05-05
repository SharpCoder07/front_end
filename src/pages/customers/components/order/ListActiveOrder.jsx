import React from 'react'
import { Link } from 'react-router-dom'
import { BsPencil } from 'react-icons/bs'
import { TbHelpTriangle } from "react-icons/tb"
import { DateFormat } from '../../../../utils/DateFormat'

const ListActiveOrder = ({ products, loading, handleEdit, toggleView }) => {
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
                        <td colSpan="9" className="text-center">
                            <div className="spinner-border text-primary" role="status">
                                <span className="sr-only">Loading...</span>
                            </div>
                        </td>
                    </tr>
                ) : products.length > 0 ? (
                    products.map((product) => (
                        <tr key={product.id}>
                            <td>{product.name}</td>
                            <td>{product.type}</td>
                            <td>{product.product_type}</td>
                            <td>{DateFormat(product.start_date)}</td>
                            <td>{DateFormat(product.expiry_date)}</td>
                            <td>{product.quantity}</td>
                            <td>{product.identification_code}</td>
                            <td>{product.in_stock ? 'Yes' : 'No'}</td>
                            <td>
                                <span className={`badge ${product.status === 'active' ? 'bg-success' : 'bg-danger'}`}>
                                    {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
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
                        <td colSpan="9" className="text-center">No order available</td>
                    </tr>
                )}
            </tbody>
        </table>
    )
}

export default ListActiveOrder