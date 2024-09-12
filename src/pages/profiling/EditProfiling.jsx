import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom'; 
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';

const BASE_URL = 'https://your-api-base-url.com'; // Replace with your actual base URL

const EditProfiling = () => {
  const { id } = useParams(); // Get id from route parameters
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

  useEffect(() => {
    // Fetch the profile data when the component mounts
    const fetchProfileData = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/profile/${id}`);
        setFormData(response.data);
      } catch (error) {
        console.error('Error fetching profile data', error);
        setErrorMessage('Failed to load profile data');
      }
    };

    fetchProfileData();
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

    try {
      const response = await axios.put(`${BASE_URL}/profile/${id}`, formData);

      if (response.status === 200) {
        setSuccessMessage('Profiling data updated successfully');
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
              <PageHeader title="Edit Profiling" />
              <div className="card p-4">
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
                        {errors.name && <div className="text-danger">{errors.name}</div>}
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
                        {errors.email && <div className="text-danger">{errors.email}</div>}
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
                        <label className="mb-1">Mobile No</label>
                        <input
                          type="text"
                          name="mobile"
                          required
                          className="form-control"
                          value={formData.mobile}
                          onChange={handleChange}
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
                          className="form-control"
                          rows={1}
                          value={formData.address}
                          onChange={handleChange}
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
                          className="form-control"
                          value={formData.department}
                          onChange={handleChange}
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
                          className="form-control"
                          value={formData.designation}
                          onChange={handleChange}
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
                          className="form-control"
                          value={formData.source}
                          onChange={handleChange}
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
                          className="form-control"
                          rows={3}
                          value={formData.description}
                          onChange={handleChange}
                        />
                        {errors.description && <div className="text-danger">{errors.description}</div>}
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

export default EditProfiling;
