import React, { useState } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import customersService from "../../services/CustomersService";
import { useNavigate } from 'react-router-dom';


const CreateCustomer = () => {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: '',
    vatNumber: '',
    phone: '',
    website: '',
    groups: '',
    currency: '',
    address: '',
    zipCode: '',
    city: '',
    state: '',
    country: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState({ customer: false });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    setLoading({ ...loading, customer: true });
    setErrors({});

    const requestBody = {
      data: {
        company: formData.companyName,
        vatNumber: formData.vatNumber,
        phone: formData.phone,
        website: formData.website,
        groups: formData.groups,
        currency: formData.currency,
        address: formData.address,
        zipCode: formData.zipCode,
        city: formData.city,
        state: formData.state,
        country: formData.country,
      },
    };



    try {
      const response = await customersService.createCustomers(requestBody);

      if (response.status === 201) {
        alert('Customer saved successfully');
        setFormData({
          companyName: '',
          vatNumber: '',
          phone: '',
          website: '',
          groups: '',
          currency: '',
          address: '',
          zipCode: '',
          city: '',
          state: '',
          country: ''
        });
        setErrors({});

        navigate('/customers');

      }
    } catch (error) {
      handleError(error);
    } finally {
      setLoading({ ...loading, customer: false });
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

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader
                title='Customers'
                button_label4=""
                link_to1=""
                button_disabled=""
              />
              <div className="container-fluid">
                <div className="card row p-4">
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
                          <label className="form-label">Groups</label>
                          <textarea
                            name="groups"
                            value={formData.groups}
                            onChange={handleChange}
                            className="form-control"
                            rows={1}
                          />
                          {errors.groups && <div className="text-danger">{errors.groups}</div>}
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
                      {loading.customer ? 'Saving...' : 'Save'}
                    </button>
                  </form>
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
