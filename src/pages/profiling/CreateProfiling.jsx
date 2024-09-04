import React, { useState } from 'react';
import axios from 'axios';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';

const BASE_URL = 'https://example.com/api'; // Replace with your actual base URL

const CreateProfiling = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    country: '',
    company: '',
    department: '',
    designation: '',
    source: '',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const response = await axios.post(`${BASE_URL}/profiling`, {
        data: formData
      });
      if (response.status === 201) {
        alert('Profiling data stored successfully');
        
        setFormData({
          name: '',
          email: '',
          phone: '',
          mobile: '',
          address: '',
          city: '',
          state: '',
          country: '',
          company: '',
          department: '',
          designation: '',
          source: '',
          description: ''
        });
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 422) {
          setErrors(error.response.data.errors);
        } else if (error.response.status === 500) {
          alert('Internal Server Error');
        }
      } else {
        alert('Network Error');
      }
    } finally {
      setLoading(false);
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
              <PageHeader title='Create Profiling' />

              <div className="card p-4">
                {/* Form */}
                <form onSubmit={handleSubmit}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-6">
                      {/* Name */}
                      <div className="form-group">
                        <label className="form-label">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="form-control"
                        />
                        {errors.name && <div className="text-danger">{errors.name}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Email address */}
                      <div className="form-group">
                        <label className="mb-1 form-label">Email address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="form-control"
                        />
                        {errors.email && <div className="text-danger">{errors.email}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Phone no */}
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
                    <div className="col-12 col-md-6">
                      {/* Mobile No */}
                      <div className="form-group">
                        <label className="mb-1 form-label">Mobile No</label>
                        <input
                          type="tel"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          required
                          className="form-control"
                        />
                        {errors.mobile && <div className="text-danger">{errors.mobile}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Address */}
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          className="form-control"
                          rows={1}
                        />
                        {errors.address && <div className="text-danger">{errors.address}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* City */}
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
                    <div className="col-12 col-md-6">
                      {/* State */}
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
                    <div className="col-12 col-md-6">
                      {/* Country */}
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
                  {/* / .row */}
                  <div className="row">
                    <div className="col-12 col-md-6">
                      {/* Company */}
                      <div className="form-group">
                        <label className="form-label">Company</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          required
                          className="form-control"
                        />
                        {errors.company && <div className="text-danger">{errors.company}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Department */}
                      <div className="form-group">
                        <label className="form-label">Department</label>
                        <input
                          type="text"
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          className="form-control"
                        />
                        {errors.department && <div className="text-danger">{errors.department}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Designation */}
                      <div className="form-group">
                        <label className="form-label">Designation</label>
                        <input
                          type="text"
                          name="designation"
                          value={formData.designation}
                          onChange={handleChange}
                          className="form-control"
                        />
                        {errors.designation && <div className="text-danger">{errors.designation}</div>}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      {/* Source */}
                      <div className="form-group">
                        <label className="form-label">Source</label>
                        <input
                          type="text"
                          name="source"
                          value={formData.source}
                          onChange={handleChange}
                          className="form-control"
                        />
                        {errors.source && <div className="text-danger">{errors.source}</div>}
                      </div>
                    </div>
                    <div className="col-12">
                      {/* Description */}
                      <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          className="form-control"
                          rows={3}
                        />
                        {errors.description && <div className="text-danger">{errors.description}</div>}
                      </div>
                    </div>
                  </div>
                  {/* / .row */}
                  {/* Button */}
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : 'Save'}
                  </button>
                </form>
                <hr className="my-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateProfiling;
