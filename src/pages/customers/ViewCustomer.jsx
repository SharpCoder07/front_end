import React, { useState, useEffect } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { Modal, Button } from 'react-bootstrap';
import CustomersService from "../../services/CustomersService";
import BillingShippingService from "../../services/BillingShippingService";
import { useParams, NavLink} from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import { FaRegEdit } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";


const ViewCustomer = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('Customer');
    const [customer, setCustomer] = useState(null);
    const [loadingCustomer, setLoadingCustomer] = useState(true);
    const [error, setError] = useState(null);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const companyId = parseInt(id);
    const [billingAddresses, setBillingAddresses] = useState([]);
    const [shippingAddresses, setShippingAddresses] = useState([]);
    // const [loading, setLoading] = useState(true);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [addressId, setAddressId] = useState(null);
    const [addressType, setAddressType] = useState('');


    useEffect(() => {
        const fetchCustomer = async () => {
            try {
                const response = await CustomersService.get(id);
                console.log(response)
                if (response.status) {
                    setCustomer(response.data.data);
                } else {
                    setError(response.data.message);
                }
            } catch (error) {
                setError('Something went wrong');
            } finally {
                setLoadingCustomer(false);
            }
        };

        if (id) {
            fetchCustomer();
        }
    }, [id]);


    // useEffect(() => {
    //     const fetchAddresses = async () => {
    //         try {
    //             const billingResponse = await BillingShippingService.getBillingAddress(companyId);
    //             const shippingResponse = await BillingShippingService.getShippingAddress(companyId);
    //             setBillingAddresses(billingResponse.data.data);
    //             setShippingAddresses(shippingResponse.data.data);
    //         } catch (err) {
    //             setError(`Failed to fetch addresses: ${err.message}`);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     fetchAddresses();
    // }, [companyId]);

    if (loadingCustomer) {
        return <div>Loading...</div>; 
    }

    const handleDelete = async () => {
        if (!addressId) return;
        try {
            if (addressType === 'billing') {
                await BillingShippingService.deleteBillingAddress(companyId, addressId);
                setBillingAddresses(billingAddresses.filter(address => address.id !== addressId));
            } else if (addressType === 'shipping') {
                await BillingShippingService.deleteShippingAddress(companyId, addressId);
                setShippingAddresses(shippingAddresses.filter(address => address.id !== addressId));
            }
            toast.success("Address deleted successfully!");

        } catch (err) {
            toast.error(`Failed to delete address: ${err.message}`);
        } finally {
            setShowConfirmModal(false);
            setAddressId(null);
            setAddressType('');
        }
    };


    

    const onBillingSubmit = async (data) => {

        console.log(data)
        try {
            const payload = {
                data: [{
                    company_id: parseInt(id),
                    address: data.address,
                    city: data.city,
                    state: data.state,
                    country: data.country,
                    zipcode: parseInt(data.zipCode)
                }]
            };

            const response = await BillingShippingService.createBillingAddress(payload);
            reset();
            toast.success(response.data.message);
            setTimeout(() => {
                window.location.reload();
            }, 2000);


        } catch (error) {
            const message = error.response?.data?.data?.message || 'Error saving billing address!';
            toast.error(message);
        }
    };

    const onShippingSubmit = async (data) => {
        console.log(data)
        try {
            const payload = {
                data: [{
                    company_id: parseInt(id),
                    address: data.address,
                    city: data.city,
                    state: data.state,
                    country: data.country,
                    zipcode: parseInt(data.zipCode)
                }]
            };

            const response = await BillingShippingService.createShippingAddress(payload);
            reset();
            toast.success(response.data.message);
            setTimeout(() => {
                window.location.reload();
            }, 2000);
            
        } catch (error) {
            const message = error.response?.data?.data?.message || 'Error saving shipping address!';
            toast.error(message);
        }
    
    };

    if (loadingCustomer) return <p>Loading customer...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <>
             <ToastContainer />
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader
                                title='Customer Details'
                                button_label="Call Logs"
                                // button_label1={<MdEditSquare />}
                                button_label2="Assign"
                                // link_to1={`/customers/${id}/edit`}
                                buttonAttributes={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#exampleModal' }}
                                buttonAttributes2={{ 'data-bs-toggle': 'modal', 'data-bs-target': '#assignModal' }}
                                className="btn btn-primary mx-1"
                                // className1="btn btn-secondary me-1"
                                className2="btn btn-info me-1 "

                            />
                            <div className="container-fluid">
                                <div className=" row">
                                    <header className="header ">
                                        <div className="header-body">
                                            <div className="row align-items-end">
                                                <div className="col-auto">
                                                    <ul className="nav nav-tabs header-tabs">
                                                        <li className="nav-item">
                                                            <button
                                                                type='button'
                                                                className={`nav-link text-center ${activeTab === 'Customer' ? 'active' : ''}`}
                                                                onClick={() => setActiveTab('Customer')}
                                                            >
                                                                Customer
                                                            </button>
                                                        </li>

                                                        {billingAddresses.length > 0 || shippingAddresses.length > 0 ? (
                                                        <li className="nav-item">
                                                            <button
                                                                type='button'
                                                                className={`nav-link text-center ${activeTab === 'allAddresses' ? 'active' : ''}`}
                                                                onClick={() => setActiveTab('allAddresses')}
                                                            >
                                                                All Addresses
                                                            </button>
                                                        </li>

                                                        ) : (
                                                        <>
                                                            <li className="nav-item">
                                                                <button
                                                                    type='button'
                                                                    className={`nav-link text-center ${activeTab === 'billing' ? 'active' : ''}`}
                                                                    onClick={() => setActiveTab('billing')}
                                                                >
                                                                    Billing Address
                                                                </button>
                                                            </li>
                                                            <li className="nav-item">
                                                                <button
                                                                    type='button'
                                                                    className={`nav-link text-center ${activeTab === 'shipping' ? 'active' : ''}`}
                                                                    onClick={() => setActiveTab('shipping')}
                                                                >
                                                                    Shipping Address
                                                                </button>
                                                            </li>
                                                        </>
                                                        )}

                                                    </ul>
                                                </div>
                                                
                                                {activeTab === 'Customer' && (
                                                <div>
                                                    <NavLink className='float-end' to={`/customers/${id}/edit`}>
                                                        <FaRegEdit size={20} />
                                                    </NavLink>
                                                </div>
                                                )}

                                            </div>
                                        </div>
                                    </header>

                                    <div className="tab-content">
                                        {activeTab === 'Customer' && (
                                            <div className="row">
                                                <div className="col-12 col-md-12 col-lg-8 mb-4">
                                                    <div className="card p-4">
                                                        <p className='d-flex justify-content-between'><strong>Company Name:</strong> {customer.company}</p>
                                                        <p className='d-flex justify-content-between'><strong>VAT Number:</strong> {customer.vatNumber}</p>
                                                        <p className='d-flex justify-content-between'><strong>Phone:</strong> {customer.phone}</p>
                                                        <p className='d-flex justify-content-between'><strong>Website:</strong> {customer.website}</p>
                                                        <p className='d-flex justify-content-between'><strong>Groups:</strong> {customer.groups}</p>
                                                        <p className='d-flex justify-content-between'><strong>Currency:</strong> {customer.currency}</p>
                                                        <p className='d-flex justify-content-between'><strong>Address:</strong> {customer.address}</p>
                                                        <p className='d-flex justify-content-between'><strong>City:</strong> {customer.city}</p>
                                                        <p className='d-flex justify-content-between'><strong>State:</strong> {customer.state}</p>
                                                        <p className='d-flex justify-content-between'><strong>Zipcode:</strong> {customer.zipCode}</p>
                                                        <p className='d-flex justify-content-between'><strong>Country:</strong> {customer.country}</p>
                                                    </div>
                                                </div>

                                                {/* Recent Activity Section */}

                                                <div className="col-12 col-md-12 col-lg-4 mb-4">
                                                    <div className="card">
                                                        <div className="card-header">
                                                            <h4 className="card-header-title">Recent Activity</h4>
                                                            <a className="small" href="#!">View all</a>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="list-group list-group-flush list-group-activity my-n3">
                                                                {/* Example static content */}
                                                                <div className="list-group-item">
                                                                    <div className="row">
                                                                        <div className="col-auto">
                                                                            <div className="avatar avatar-sm">
                                                                                <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                                                    <i className="fe fe-mail"></i>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="col ms-n2">
                                                                            <h5 className="mb-1">Launchday 1.4.0 update email sent</h5>
                                                                            <p className="small text-gray-700 mb-0">Sent to all 1,851 subscribers over a 24 hour period</p>
                                                                            <small className="text-body-secondary">2m ago</small>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                {/* Add more list-group items as needed */}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        )}

                                        {activeTab === 'allAddresses' && (



                                            <div>


                                                {/* Billing Addresses Section */}
                                                <div className='d-flex justify-content-between align-items-center'>
                                                <h2 className='mb-0'>Billing Addresses</h2>
                                                <button type='button'
                                                className= {` text-center btn btn-primary ${activeTab === 'billing' ? 'active' : ''}`}
                                                onClick={() => setActiveTab('billing')}><IoIosAddCircleOutline size={20} /> Add more
                                                </button>
                                                </div><hr />
                                                <div className="row">
                                                    {billingAddresses.length === 0 ? (
                                                        <div>No billing addresses found.</div>
                                                    ) : (
                                                        billingAddresses.map((address) => (
                                                            <div key={address.id} className="col-12 col-lg-4 mb-4">
                                                                <div className="card">
                                                                    <div className="card-body text-center">
                                                                        <div className="dropdown card-dropdown">
                                                                            <NavLink className="dropdown-ellipses dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                                                <i className="fe fe-more-vertical"></i>
                                                                            </NavLink>

                                                                            <div className="dropdown-menu dropdown-menu-end">
                                                                                <NavLink to={`/${id}/address/edit`} className="dropdown-item" state={{ addressId: address.id, addressType: 'billing' }}>Edit</NavLink >

                                                                                <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                                                                    e.preventDefault();
                                                                                    setAddressId(address.id);
                                                                                    setAddressType('billing');
                                                                                    setShowConfirmModal(true);
                                                                                }}>Delete</NavLink>

                                                                            </div>
                                                                        </div>

                                                                        <h2 className="card-title">Address</h2>
                                                                        <hr />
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
                                                            </div>
                                                        ))
                                                    )}
                                                </div><hr />

                                                {/* Shipping Addresses Section */}
                                                <div className='d-flex justify-content-between align-items-center'>
                                                <h2 className='mb-0'>Shipping Addresses</h2>
                                                <button type='button'
                                                className= {` text-center btn btn-primary ${activeTab === 'shipping' ? 'active' : ''}`}
                                                onClick={() => setActiveTab('shipping')}><IoIosAddCircleOutline size={20} /> Add more
                                                </button>
                                                </div><hr />
                                                <div className="row">
                                                    {shippingAddresses.length === 0 ? (
                                                        <div>No shipping addresses found.</div>
                                                    ) : (
                                                        shippingAddresses.map((address) => (
                                                            <div key={address.id} className="col-12 col-lg-4 mb-4">
                                                                <div className="card">
                                                                    <div className="card-body text-center">
                                                                        <div className="dropdown card-dropdown">
                                                                            <NavLink className="dropdown-ellipses dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                                                                <i className="fe fe-more-vertical"></i>
                                                                            </NavLink>

                                                                            <div className="dropdown-menu dropdown-menu-end">
                                                                                <NavLink to={`/${id}/address/edit`} className="dropdown-item" state={{ addressId: address.id, addressType: 'shipping' }}>Edit</NavLink>

                                                                                <NavLink to="#" className="dropdown-item" onClick={(e) => {
                                                                                    e.preventDefault();
                                                                                    setAddressId(address.id);
                                                                                    setAddressType('shipping');
                                                                                    setShowConfirmModal(true);
                                                                                }}>Delete</NavLink>

                                                                            </div>
                                                                        </div>

                                                                        <h2 className="card-title">Address</h2>
                                                                        <hr />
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
                                                            </div>
                                                        ))
                                                    )}
                                                </div>
                                            </div>


                                        )}
                                        {activeTab === 'billing' && (
                                            <div className="billing-content">
                                                <form id="billing-form" onSubmit={handleSubmit(onBillingSubmit)}>
                                                    <div className="row">
                                                    {['address', 'city', 'state', 'country'].map((field) => (
                                                <div key={field} className="col-12 col-md-6 mb-4">
                                                    <div className="form-group">
                                                        <label className="form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                                                        <input
                                                            type="text"
                                                            {...register(field, { required: { value: true, message: `The ${field} field is required.` } })}
                                                            className="form-control"
                                                        />
                                                        {errors[field] && (
                                                            <small className="text-danger">{errors[field].message}</small>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}

                                            <div className="col-12 col-md-6 mb-4">
                                                <div className="form-group">
                                                    <label className="form-label">Zip Code</label>
                                                    <input
                                                        type="text"
                                                        maxLength={6}
                                                        {...register("zipCode", {
                                                            required: { value: true, message: "The zip Code field is required." },
                                                            minLength: { value: 6, message: "The zip Code must be a 6-digit number." },
                                                            pattern: { value: /^[0-9]+$/, message: "zip Code must be a number conforming to the specified constraints" }
                                                        })}
                                                        className="form-control"
                                                    />
                                                    {errors.zipCode && (
                                                        <small className="text-danger">{errors.zipCode.message}</small>
                                                    )}
                                                </div>
                                            </div>
                                                    </div>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary"
                                                        
                                                    >
                                                        Save Billing Address
                                                    </button>
                                                </form>
                                            </div>
                                        )}
                                        {activeTab === 'shipping' && (
                                            <div className="shipping-content">
                                                <form id="shipping-form" onSubmit={handleSubmit(onShippingSubmit)}>
                                                <div className="row">
                                                    {['address', 'city', 'state', 'country'].map((field) => (
                                                <div key={field} className="col-12 col-md-6 mb-4">
                                                    <div className="form-group">
                                                        <label className="form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                                                        <input
                                                            type="text"
                                                            {...register(field, { required: { value: true, message: `The ${field} field is required.` } })}
                                                            className="form-control"
                                                        />
                                                        {errors[field] && (
                                                            <small className="text-danger">{errors[field].message}</small>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}

                                            <div className="col-12 col-md-6 mb-4">
                                                <div className="form-group">
                                                    <label className="form-label">Zip Code</label>
                                                    <input
                                                        type="text"
                                                        maxLength={6}
                                                        {...register("zipCode", {
                                                            required: { value: true, message: "The zip Code field is required." },
                                                            minLength: { value: 6, message: "The zip Code must be a 6-digit number." },
                                                            pattern: { value: /^[0-9]+$/, message: "zip Code must be a number conforming to the specified constraints" }
                                                        })}
                                                        className="form-control"
                                                    />
                                                    {errors.zipCode && (
                                                        <small className="text-danger">{errors.zipCode.message}</small>
                                                    )}
                                                </div>
                                            </div>
                                                    </div>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary"
                                                        
                                                    >
                                                        Save Shipping Address
                                                    </button>
                                                </form>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Modals */}
                {/* Call Logs Modal */}
                <div className="modal fade" id="exampleModal"  aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-3" id="exampleModalLabel">Call Logs</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <select className="form-select" aria-label="Default select example">
                                            <option defaultValue={""}>-- Select Call Status --</option>
                                            <option value="1">Connected</option>
                                            <option value="2">Disconnected</option>
                                            <option value="3">Not Reachable</option>
                                            <option value="4">Invalid No</option>
                                        </select>
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-primary">Save</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Assign Modal */}
                <div className="modal fade" id="assignModal" aria-labelledby="assignModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h1 className="modal-title fs-3" id="assignModalLabel">Assign</h1>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <label htmlFor="searchInput" className="form-label">Search:</label>
                                        <input type="text" className="form-control" id="searchInput" placeholder="Search..." />
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-primary">Assign</button>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Delete Confirmation Modal */}
                <Modal show={showConfirmModal} onHide={() => setShowConfirmModal(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>Confirm Deletion</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>Are you sure you want to delete the selected item?</Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>Cancel</Button>
                        <Button variant="danger" onClick={handleDelete}>Delete</Button>
                    </Modal.Footer>
                </Modal>
            </div>
        </>
    );
}

export default ViewCustomer;
