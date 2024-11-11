import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';

const EditProfiling = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const response = await ProfilingService.getProfiling(id);
        const profileData = response.data.data;

        reset(profileData);
       
      } catch (error) {
        console.error('Error fetching profile data', error);
        toast.error('Error fetching profile data');
      }
    };

    fetchProfileData();
  }, [id, reset]);

  const onSubmit = async (data) => {
    const requestBody = { data };

    try {
      const response = await ProfilingService.updateProfiling(id, requestBody);
      if (response.status === 200) {
        toast.success('Profiling data updated successfully');
      }
    } catch (error) {
      console.error('Something went wrong', error);
      toast.error('Something went wrong while updating the data');
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
  };

  return (
    <>
      <ToastContainer />
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title="Edit Profiling" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Name</label>
                        <input
                          type="text"
                          {...register('name', { required: 'The name field is required.', minLength: { value: 3, message: 'Name must be longer than or equal to 3 characters' } })}
                          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        />
                        {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Email address</label>
                        <input
                          type="email"
                          {...register('email', { required: 'The email field is required.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' } })}
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Phone No</label>
                        <input
                          type="text"
                          {...register('phone_no', {
                            required: 'The phone number field is required.',
                            minLength: {
                              value: 10,
                              message: "The phone number must be 10 digits long"
                            },
                            maxLength: {
                              value: 10,
                              message: "The phone number must be 10 digits long"
                            },
                            pattern: { 
                            value: /^[0-9]{10}$/, 
                            message: 'Phone number must be exactly 10 digits.' }
                          })}

                          onInput={handleInputChange}
                          className={`form-control ${errors.phone_no ? 'is-invalid' : ''}`}
                        />
                        {errors.phone_no && <div className="invalid-feedback">{errors.phone_no.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Mobile No</label>
                        <input
                          type="text"
                          {...register('mobile_no', {
                            required: 'The mobile number field is required.',
                            minLength: {
                              value: 10,
                              message: "The mobile number must be 10 digits long"
                            },
                            maxLength: {
                              value: 10,
                              message: "The mobile number must be 10 digits long"
                            },
                            pattern: { 
                            value: /^[0-9]{10}$/, 
                            message: 'Mobile number must be exactly 10 digits.' }
                          })}
                          onInput={handleInputChange}
                          className={`form-control ${errors.mobile_no ? 'is-invalid' : ''}`}
                        />
                        {errors.mobile_no && <div className="invalid-feedback">{errors.mobile_no.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Address</label>
                        <textarea
                          {...register('address')}
                          className="form-control"
                          rows={1}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          {...register('city')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">State</label>
                        <input
                          type="text"
                          {...register('state')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Country</label>
                        <input
                          type="text"
                          {...register('country')}
                          className="form-control"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Company</label>
                        <input
                          type="text"
                          {...register('company', { required: 'The company field is required.' })}
                          className={`form-control ${errors.company ? 'is-invalid' : ''}`}
                        />
                        {errors.company && <div className="invalid-feedback">{errors.company.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Department</label>
                        <input
                          type="text"
                          {...register('department')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Designation</label>
                        <input
                          type="text"
                          {...register('designation')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Source</label>
                        <input
                          type="text"
                          {...register('source')}
                          className="form-control"
                        />
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditProfiling;
