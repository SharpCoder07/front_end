import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import customersService from "../../services/CustomersService"


const EditCustomer = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    company: '',
    vatNumber: '',
    phone: '',
    website: '',
    groups: '',
    currency: '',
    address: '',
    zipCode: '',
    city: '',
    state: '',
    country: '',

  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        const response = await customersService.getCustomers(id);
        setFormData(response.data.data);
      } catch (error) {
        console.error('Error fetching customer data', error);
        setErrorMessage('Failed to load customer data');
      }
    };

    fetchCustomerData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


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
      const response = await customersService.updateCustomers(id, requestBody);

      if (response.status === 200) {
        setSuccessMessage('Customer data updated successfully');
        setErrorMessage('');
      }
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors || {});
        setSuccessMessage('');
      } else {
        setErrorMessage('Something went wrong');
        setSuccessMessage('');
      }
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
              <PageHeader title="Edit Customer" />
              <div className="card p-4">
                <form onSubmit={handleSubmit}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-6">
                      {/* Company Name */}
                      <div className="form-group">
                        <label className="form-label">Company Name</label>
                        <input
                          type="text"
                          name="company"
                          required
                          className="form-control"
                          value={formData.company}
                          onChange={handleChange}
                        />
                        {errors.company && <div className="text-danger">{errors.company}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* VAT Number */}
                      <div className="form-group">
                        <label className="mb-1">VAT Number</label>
                        <input
                          type="text"
                          name="vatNumber"
                          required
                          className="form-control"
                          value={formData.vatNumber}
                          onChange={handleChange}
                        />
                        {errors.vatNumber && <div className="text-danger">{errors.vatNumber}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Phone no */}
                      <div className="form-group">
                        <label className="mb-1">Phone no</label>
                        <input
                          type="text"
                          name="phone"
                          required
                          className="form-control"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                        {errors.phone && <div className="text-danger">{errors.phone}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Mobile No */}
                      <div className="form-group">
                        <label className="mb-1">Website</label>
                        <input
                          type="text"
                          name="website"
                          required
                          className="form-control"
                          value={formData.website}
                          onChange={handleChange}
                        />
                        {errors.website && <div className="text-danger">{errors.website}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Group */}
                      <div className="form-group">
                        <label className="form-label">Group</label>
                        <textarea
                          name="group"
                          className="form-control"
                          rows={1}
                          value={formData.groups}
                          onChange={handleChange}
                        />
                        {errors.groups && <div className="text-danger">{errors.groups}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Currency */}
                      <div className="form-group">
                        <label className="form-label">Currency</label>
                        <input
                          type="text"
                          name="currency"
                          className="form-control"
                          value={formData.currency}
                          onChange={handleChange}
                        />
                        {errors.currency && <div className="text-danger">{errors.currency}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Address */}
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <input
                          type="text"
                          name="address"
                          className="form-control"
                          value={formData.address}
                          onChange={handleChange}
                        />
                        {errors.address && <div className="text-danger">{errors.address}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Zipcode */}
                      <div className="form-group">
                        <label className="form-label">Zipcode</label>
                        <input
                          type="text"
                          name="zipCode"
                          className="form-control"
                          value={formData.zipCode}
                          onChange={handleChange}
                        />
                        {errors.zipCode && <div className="text-danger">{errors.zipCode}</div>}
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-12 col-md-6">
                      {/* City */}
                      <div className="form-group">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          name="city"
                          required
                          className="form-control"
                          value={formData.city}
                          onChange={handleChange}
                        />
                        {errors.city && <div className="text-danger">{errors.city}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* State */}
                      <div className="form-group">
                        <label className="form-label">State</label>
                        <input
                          type="text"
                          name="state"
                          className="form-control"
                          value={formData.state}
                          onChange={handleChange}
                        />
                        {errors.state && <div className="text-danger">{errors.state}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Country */}
                      <div className="form-group">
                        <label className="form-label">Country</label>
                        <input
                          type="text"
                          name="country"
                          className="form-control"
                          value={formData.country}
                          onChange={handleChange}
                        />
                        {errors.country && <div className="text-danger">{errors.country}</div>}
                      </div>
                    </div>

                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </form>
                {successMessage && <div className="alert alert-success mt-3">{successMessage}</div>}
                {errorMessage && <div className="alert alert-danger mt-3">{errorMessage}</div>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditCustomer;
