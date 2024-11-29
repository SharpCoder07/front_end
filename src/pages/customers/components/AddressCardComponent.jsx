import React from "react";
import { Link, NavLink } from "react-router-dom";

const AddressCardComponent = ({addresses, type, toggleView  }) => {
    const handleAddMore = () => {
        toggleView(type, 'form')
    }
    return (
        <>
            <div className="col-12 col-lg-12 mb-4">
                <div className="card">
                    <div className="card-header d-flex justify-content-end">
                    {type === 'billing' ? 'Billing Addresses' : 'Shipping Addresses'}
                        <button 
                            className="btn btn-primary btn-sm" 
                            onClick={handleAddMore} 
                        >
                            Add More
                        </button >
                    </div>
                    <div className="card-body">
                    { addresses.map((address) => (
                        <div key={address.id} className="toast" role="alert" aria-live="assertive" aria-atomic="true" style={{ display: 'inline-block', opacity: 1, visibility: 'visible', margin:'5px' }}>
                            <div className="toast-header">
                            {/* <NavLink to={`/${address.customer_id}/address/${address.id}/edit`} className="dropdown-item" state={{ addressId: address.id, addressType: type }}>Edit</NavLink > */}
                                <button type="button" className="btn-edit" data-bs-dismiss="toast" aria-label="Edit"></button>
                                <button type="button" className="btn-delete" data-bs-dismiss="toast" aria-label="Delete"></button>
                            </div>
                            <div className="toast-body">
                                <div className='row align-items-center justify-content-between'>
                                    <div className='col-auto'><small><b>Address:</b></small></div>
                                    <div className='col-auto'><small>{address.address}</small></div>
                                </div>
                                <div className='row align-items-center justify-content-between'>
                                    <div className='col-auto'><small><b>City:</b></small></div>
                                    <div className='col-auto'><small>{address.city}</small></div>
                                </div>
                                <div className='row align-items-center justify-content-between'>
                                    <div className='col-auto'><small><b>State:</b></small></div>
                                    <div className='col-auto'><small>{address.state}</small></div>
                                </div>
                                <div className='row align-items-center justify-content-between'>
                                    <div className='col-auto'><small><b>Country:</b></small></div>
                                    <div className='col-auto'><small>{address.country}</small></div>
                                </div>
                                <div className='row align-items-center justify-content-between'>
                                    <div className='col-auto'><small><b>Zipcode:</b></small></div>
                                    <div className='col-auto'><small>{address.zipcode}</small></div>
                                </div>
                            </div>
                        </div>
                    ))}
                    </div>
                </div>

                {/* <div className="card">
                    <div className="card-body text-center">
                        <div className="dropdown card-dropdown">
                            <NavLink className="dropdown-ellipses dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                <i className="fe fe-more-vertical"></i>
                            </NavLink>
                            <div className="dropdown-menu dropdown-menu-end">
                                <NavLink to={`/${address.customer_id}/address/${address.id}/edit`} className="dropdown-item" state={{ addressId: address.id, addressType: type }}>Edit</NavLink >
                                <NavLink to="#" className="dropdown-item" 
                                    onClick={(e) => {
                                        e.preventDefault();
                                    }}
                                >
                                    Delete
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </div> */}
            </div>
        </>
    )
}
export default AddressCardComponent;