import React, { useState } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import customersService from "../../Services/CustomersService"


const CreateCustomer = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    vatNumber: '',
    phone: '',
    website: '',
    group: '',
    currency: '',
    address:'',
    zipCode:'',
    city:'',
    state:'',
    country:''
  });

  const [billingData, setBillingData] = useState({
    address: '',
    zipCode: '',
    city: '',
    state: '',
    country: ''
  });

  const [shippingData, setShippingData] = useState({
    address: '',
    zipCode: '',
    city: '',
    state: '',
    country: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState({
    customer: false,
    billing: false,
    shipping: false
  });
  const [customerId, setCustomerId] = useState(null);
  const [currentPage, setCurrentPage] = useState('customer');
  const [isCustomerCreated, setIsCustomerCreated] = useState(false); 

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (e.target.closest('form').id === 'billing-form') {
      setBillingData({ ...billingData, [name]: value });
    } else if (e.target.closest('form').id === 'shipping-form') {
      setShippingData({ ...shippingData, [name]: value });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    setLoading({ ...loading, customer: true });
    setErrors({});
    setIsCustomerCreated(false); 


    const requestBody = {
      data: {
        company: formData.companyName,
        vatNumber: formData.vatNumber,
        phone: formData.phone,
        website: formData.website,
        group: formData.group,
        currency: formData.currency,
        address: formData.address, 
        zipCode: formData.zipCode, 
        city: formData.city, 
        state: formData.state, 
        country: formData.country, 
        
      },
    };


   

    console.log('Submitting lead data:', requestBody);


    try {
      const response = await customersService.createCustomers(requestBody);

      if (response.status === 201) {
        const customer = response.data;
        alert('Customer saved successfully');
        setCustomerId(customer.id);
        setIsCustomerCreated(true); 
        setFormData({
          companyName: '',
          vatNumber: '',
          phone: '',
          website: '',
          group: '',
          currency: '',
          address:'',
          zipCode:'',
          city:'',
          state:'',
          country:''
        });
        setCurrentPage('billing');
      }
    } catch (error) {
      handleError(error);
    } finally {
      setLoading({ ...loading, customer: false });
    }
  };

  const handleBillingSubmit = async (e) => {
    e.preventDefault();
    setLoading({ ...loading, billing: true });
    setErrors({});

    const dataToSend = { ...billingData, customerId };

    try {
      const response = await customersService.createBillingAddress(dataToSend); 
      if (response.status === 201) {
        alert('Billing address saved successfully');
        setBillingData({
          address: '',
          zipCode: '',
          city: '',
          state: '',
          country: ''
        });
        setCurrentPage('shipping');
      }
    } catch (error) {
      handleError(error);
    } finally {
      setLoading({ ...loading, billing: false });
    }
  };

  const handleShippingSubmit = async (e) => {
    e.preventDefault();
    setLoading({ ...loading, shipping: true });
    setErrors({});

    const dataToSend = { ...shippingData, customerId };

    try {
      const response = await customersService.createShippingAddress(dataToSend); 
      if (response.status === 201) {
        alert('Shipping address saved successfully');
        setShippingData({
          address: '',
          zipCode: '',
          city: '',
          state: '',
          country: ''
        });
      }
    } catch (error) {
      handleError(error);
    } finally {
      setLoading({ ...loading, shipping: false });
    }
  };

  const handleError = (error) => {
    if (error.response) {
      if (error.response.status === 422) {
        setErrors(error.response.data.errors || {});
      } else if (error.response.status === 500) {
        alert('Internal Server Error');
      } else {
        alert(`Unexpected Error: ${error.response.status}`);
      }
    } else {
      alert('Network Error');
    }
  };

  const navigateToPage = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader
                title={
                  currentPage === 'customer'
                    ? 'Create Customer'
                    : currentPage === 'billing'
                    ? 'Billing Address'
                    : 'Shipping Address'
                }
                button_label4={
                  currentPage === 'customer'
                    ? 'Billing Address ->'
                    : currentPage === 'billing'
                    ? 'Shipping Address ->'
                    : 'Back'
                }
                link_to1={currentPage === 'shipping' ? '' : '#'}
                onButtonClick={() => {
                  if (currentPage === 'customer') {
                    navigateToPage('billing');
                  } else if (currentPage === 'billing') {
                    navigateToPage('shipping');
                  } else {
                    navigateToPage('customer');
                  }
                }}
                button_disabled={
                  currentPage === 'customer' && !isCustomerCreated
                    ? true
                    : currentPage === 'billing' && !customerId
                    ? true
                    : false
                }
              />
              <div className="container-fluid">
                <div className="card row p-4">
                  {currentPage === 'customer' && (
                    <form id="customer-form" onSubmit={handleCustomerSubmit}>
                      <div className="row">
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="form-label">Company Name</label>
                            <input
                              type="text"
                              name="companyName"
                              value={formData.companyName}
                              onChange={handleChange}
                              required
                              className="form-control"
                            />
                            {errors.companyName && <div className="text-danger">{errors.companyName}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="mb-1 form-label">VAT Number</label>
                            <input
                              type="text"
                              name="vatNumber"
                              value={formData.vatNumber}
                              onChange={handleChange}
                              required
                              className="form-control"
                            />
                            {errors.vatNumber && <div className="text-danger">{errors.vatNumber}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="mb-1 form-label">Phone no</label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                              className="form-control"
                            />
                            {errors.phone && <div className="text-danger">{errors.phone}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="mb-1 form-label">Website</label>
                            <input
                              type="text"
                              name="website"
                              value={formData.website}
                              onChange={handleChange}
                              required
                              className="form-control"
                            />
                            {errors.website && <div className="text-danger">{errors.website}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="form-label">Group</label>
                            <textarea
                              name="group"
                              value={formData.group}
                              onChange={handleChange}
                              className="form-control"
                              rows={1}
                            />
                            {errors.group && <div className="text-danger">{errors.group}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="form-label">Currency</label>
                            <input
                              type="text"
                              name="currency"
                              value={formData.currency}
                              onChange={handleChange}
                              className="form-control"
                            />
                            {errors.currency && <div className="text-danger">{errors.currency}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="form-label">Address</label>
                            <input
                              type="text"
                              name="address"
                              value={formData.address}
                              onChange={handleChange}
                              className="form-control"
                            />
                            {errors.address && <div className="text-danger">{errors.address}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="form-label">Zip Code</label>
                            <input
                              type="text"
                              name="zipCode"
                              value={formData.zipCode}
                              onChange={handleChange}
                              className="form-control"
                            />
                            {errors.zipCode && <div className="text-danger">{errors.zipCode}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="form-label">City</label>
                            <input
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleChange}
                              className="form-control"
                            />
                            {errors.city && <div className="text-danger">{errors.city}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="form-label">State</label>
                            <input
                              type="text"
                              name="state"
                              value={formData.state}
                              onChange={handleChange}
                              className="form-control"
                            />
                            {errors.state && <div className="text-danger">{errors.state}</div>}
                          </div>
                        </div>
                        <div className="col-12 col-md-6 mb-4">
                          <div className="form-group">
                            <label className="form-label">Country</label>
                            <input
                              type="text"
                              name="country"
                              value={formData.country}
                              onChange={handleChange}
                              className="form-control"
                            />
                            {errors.country && <div className="text-danger">{errors.country}</div>}
                          </div>
                        </div>
                      </div>
                      <button type="submit" className="btn btn-primary" disabled={loading.customer}>
                        {loading.customer ? 'Saving Customer...' : 'Save Customer'}
                      </button>
                    </form>
                  )}

                  {currentPage === 'billing' && (
                    <div className="">
                      <div className=" mb-4 me-md-4 flex-fill">
                        <div className="card-body">
                          <h5 className="card-title">Billing Address</h5>
                          <form id="billing-form" onSubmit={handleBillingSubmit}>
                            <div className="mb-4">
                              <div className="form-group">
                                <label className="form-label">Address</label>
                                <input
                                  type="text"
                                  name="address"
                                  value={billingData.address}
                                  onChange={handleChange}
                                  className="form-control"
                                />
                                {errors.address && <div className="text-danger">{errors.address}</div>}
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-12 col-md-6 mb-4">
                                <div className="form-group">
                                  <label className="mb-1 form-label">Zip Code</label>
                                  <input
                                    type="text"
                                    name="zipCode"
                                    value={billingData.zipCode}
                                    onChange={handleChange}
                                    className="form-control"
                                  />
                                  {errors.zipCode && <div className="text-danger">{errors.zipCode}</div>}
                                </div>
                              </div>
                              <div className="col-12 col-md-6 mb-4">
                                <div className="form-group">
                                  <label className="mb-1 form-label">City</label>
                                  <input
                                    type="text"
                                    name="city"
                                    value={billingData.city}
                                    onChange={handleChange}
                                    className="form-control"
                                  />
                                  {errors.city && <div className="text-danger">{errors.city}</div>}
                                </div>
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-12 col-md-6 mb-4">
                                <div className="form-group">
                                  <label className="mb-1 form-label">State</label>
                                  <input
                                    type="text"
                                    name="state"
                                    value={billingData.state}
                                    onChange={handleChange}
                                    className="form-control"
                                  />
                                  {errors.state && <div className="text-danger">{errors.state}</div>}
                                </div>
                              </div>
                              <div className="col-12 col-md-6 mb-4">
                                <div className="form-group">
                                  <label className="mb-1 form-label">Country</label>
                                  <input
                                    type="text"
                                    name="country"
                                    value={billingData.country}
                                    onChange={handleChange}
                                    className="form-control"
                                  />
                                  {errors.country && <div className="text-danger">{errors.country}</div>}
                                </div>
                              </div>
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={loading.billing}>
                              {loading.billing ? 'Saving Billing...' : 'Save Billing'}
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentPage === 'shipping' && (
                    <div className="">
                      <div className=" mb-4 me-md-4 flex-fill">
                        <div className="card-body">
                          <h5 className="card-title">Shipping Address</h5>
                          <form id="shipping-form" onSubmit={handleShippingSubmit}>
                            <div className="mb-4">
                              <div className="form-group">
                                <label className="form-label">Address</label>
                                <input
                                  type="text"
                                  name="address"
                                  value={shippingData.address}
                                  onChange={handleChange}
                                  className="form-control"
                                />
                                {errors.address && <div className="text-danger">{errors.address}</div>}
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-12 col-md-6 mb-4">
                                <div className="form-group">
                                  <label className="mb-1 form-label">Zip Code</label>
                                  <input
                                    type="text"
                                    name="zipCode"
                                    value={shippingData.zipCode}
                                    onChange={handleChange}
                                    className="form-control"
                                  />
                                  {errors.zipCode && <div className="text-danger">{errors.zipCode}</div>}
                                </div>
                              </div>
                              <div className="col-12 col-md-6 mb-4">
                                <div className="form-group">
                                  <label className="mb-1 form-label">City</label>
                                  <input
                                    type="text"
                                    name="city"
                                    value={shippingData.city}
                                    onChange={handleChange}
                                    className="form-control"
                                  />
                                  {errors.city && <div className="text-danger">{errors.city}</div>}
                                </div>
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-12 col-md-6 mb-4">
                                <div className="form-group">
                                  <label className="mb-1 form-label">State</label>
                                  <input
                                    type="text"
                                    name="state"
                                    value={shippingData.state}
                                    onChange={handleChange}
                                    className="form-control"
                                  />
                                  {errors.state && <div className="text-danger">{errors.state}</div>}
                                </div>
                              </div>
                              <div className="col-12 col-md-6 mb-4">
                                <div className="form-group">
                                  <label className="mb-1 form-label">Country</label>
                                  <input
                                    type="text"
                                    name="country"
                                    value={shippingData.country}
                                    onChange={handleChange}
                                    className="form-control"
                                  />
                                  {errors.country && <div className="text-danger">{errors.country}</div>}
                                </div>
                              </div>
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={loading.shipping}>
                              {loading.shipping ? 'Saving Shipping...' : 'Save Shipping'}
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateCustomer;
