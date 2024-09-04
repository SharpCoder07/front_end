import React, { useState } from 'react';
import axios from 'axios';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';

const EditProfiling = () => {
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
    description: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put('Base_url/profile/1', {
        data: formData,
      });

      if (response.status === 200) {
        setSuccessMessage('Profiling data updated successfully');
        setErrorMessage('');
      }
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors);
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
              <PageHeader title="Edit Profiling" />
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
                          required
                          className="form-control"
                          value={formData.name}
                          onChange={handleChange}
                        />
                        {errors.name && <div className="text-danger">{errors.name.error.isNotEmpty || errors.name.error.minLength}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Email address */}
                      <div className="form-group">
                        <label className="mb-1">Email address</label>
                        <input
                          type="email"
                          name="email"
                          required
                          className="form-control"
                          value={formData.email}
                          onChange={handleChange}
                        />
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
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Mobile No */}
                      <div className="form-group">
                        <label className="mb-1">Mobile No</label>
                        <input
                          type="text"
                          name="mobile"
                          required
                          className="form-control"
                          value={formData.mobile}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Address */}
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <textarea
                          name="address"
                          className="form-control"
                          rows={1}
                          value={formData.address}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* City */}
                      <div className="form-group">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          name="city"
                          className="form-control"
                          value={formData.city}
                          onChange={handleChange}
                        />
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
                          required
                          className="form-control"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Department */}
                      <div className="form-group">
                        <label className="form-label">Department</label>
                        <input
                          type="text"
                          name="department"
                          className="form-control"
                          value={formData.department}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Designation */}
                      <div className="form-group">
                        <label className="form-label">Designation</label>
                        <input
                          type="text"
                          name="designation"
                          className="form-control"
                          value={formData.designation}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      {/* Source */}
                      <div className="form-group">
                        <label className="form-label">Source</label>
                        <input
                          type="text"
                          name="source"
                          className="form-control"
                          value={formData.source}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="col-12">
                      {/* Description */}
                      <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                          name="description"
                          className="form-control"
                          rows={3}
                          value={formData.description}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>
                  {/* / .row */}
                  {/* Button */}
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

export default EditProfiling;
