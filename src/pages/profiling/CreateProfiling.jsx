import React from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

const CreateProfiling = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await ProfilingService.createProfiling({ data });
      console.log('API Response:', response);

      if (response.status === 201) {
        toast.success('Profiling data created successfully');

        setTimeout(() => {
          navigate('/profiling');
        }, 2000);
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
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
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Name</label>
                        <input
                          type="text"
                          {...register('name', { 
                            required: "The name field is required.",
                            minLength: {
                              value: 3,
                              message: "Name must be longer than or equal to 3 characters"
                            }
                          })}
                          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        />
                        {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Email address</label>
                        <input
                          type="email"
                          {...register('email', { 
                            required: "The email field is required.",
                            pattern: {
                              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                              message: "Email must be a valid email address"
                            }
                          })}
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Phone no</label>
                        <input
                          type="tel"
                          maxLength={10}
                          {...register('phone_no', { 
                            required: "The phone number field is required.",
                            minLength: {
                              value: 10,
                              message: "The phone number must be 10 digits number"
                            },
                            maxLength: {
                              value: 10,
                              message: "The phone number must be 10 digits number"
                            },
                            pattern: {
                              value: /^[0-9]+$/,
                              message: "Phone number must contain only digits"
                            }
                          })}
                          onInput={handleInputChange}
                          className={`form-control ${errors.phone_no ? 'is-invalid' : ''}`}
                        />
                        {errors.phone_no && <div className="invalid-feedback">{errors.phone_no.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Mobile No</label>
                        <input
                          type="tel"
                          maxLength={10}
                          {...register('mobile_no', { 
                            required: "The mobile number field is required.",
                            minLength: {
                              value: 10,
                              message: "The mobile number must be 10 digits number"
                            },
                            maxLength: {
                              value: 10,
                              message: "The mobile number must be 10 digits number"
                            },
                            pattern: {
                              value: /^[0-9]+$/,
                              message: "Mobile number must contain only digits"
                            }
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
                          {...register('company')}
                          className="form-control"
                        />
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
                    Save Profile
                  </button>
                </form>
                <hr className="my-5" />
                <ToastContainer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateProfiling;
