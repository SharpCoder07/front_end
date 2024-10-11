import React, { useState } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import profilingService from '../../services/ProfilingService';
import { useNavigate } from 'react-router-dom';


const CreateProfiling = () => {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_no: '',
    mobile_no: '',
    address: '',
    city: '',
    state: '',
    country: '',
    company: '',
    department: '',
    designation: '',
    source: '',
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
      const response = await profilingService.createProfiling({ data: formData });
      console.log('API Response:', response); 

      if (response.status === 201) {
        alert('Profiling data stored successfully');
        setFormData({
          name: '',
          email: '',
          phone_no: '',
          mobile_no: '',
          address: '',
          city: '',
          state: '',
          country: '',
          company: '',
          department: '',
          designation: '',
          source: '',
        });

        navigate('/profiling');
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 422) {
          const errorFields = error.response.data.errors || [];
          const formattedErrors = {};
          errorFields.forEach(({ field, error }) => {
            formattedErrors[field] = Object.values(error).join(' ');
          });
          setErrors(formattedErrors);
        } else if (error.response.status === 500) {
          alert('Internal Server Error: Something went wrong');
        } else {
          alert(`Unexpected Error: ${error.response.status}`);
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
                <form onSubmit={handleSubmit}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-6">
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
                      <div className="form-group">
                        <label className="mb-1 form-label">Phone no</label>
                        <input
                          type="tel"
                          name="phone_no"
                          value={formData.phone_no}
                          onChange={handleChange}
                          required
                          className="form-control"
                        />
                        {errors.phone_no && <div className="text-danger">{errors.phone_no}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group">
                        <label className="mb-1 form-label">Mobile No</label>
                        <input
                          type="tel"
                          name="mobile_no"
                          value={formData.mobile_no}
                          onChange={handleChange}
                          required
                          className="form-control"
                        />
                        {errors.mobile_no && <div className="text-danger">{errors.mobile_no}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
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
                  <div className="row">
                    <div className="col-12 col-md-6">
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
                  </div>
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
