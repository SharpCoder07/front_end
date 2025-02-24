import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import ProfilingService from '../../services/ProfilingService';
import UsersService from '../../services/UsersService';
import Select from 'react-select';

const EditProfiling = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset, control, formState: { errors } } = useForm();
  const [assigneeList, setAssigneeList] = useState({});
  
  const fetchData = useCallback(async () => {
    try {
      const profileResponse = await ProfilingService.getProfiling(id);
      const assigneeResponse = await UsersService.getAll();
      const profileData = profileResponse.data.data;
      const assignees = assigneeResponse.data.data;

      if (profileData) {

        let assignedToData = {};
        if (profileData.assignedTo) {
          assignedToData = {
            value: profileData.assignedTo.id, 
            label: profileData.assignedTo.name
          };
        }
  
        setAssigneeList(
          assignees.map((assignee) => ({
            value: assignee.id,
            label: assignee.name,
          }))
        );

        reset({
          ...profileData,
          assigned_to: assignedToData, 
        });
      } else {
        toast.error('Profile data is empty or undefined');
      }
    } catch (error) {
      console.error('Error fetching data', error);
      toast.error('Error fetching data');
    }
  }, [id, reset]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onSubmit = async (data) => {
    const requestBody = {
      data: {
        ...data,
        assigned_to: data.assigned_to?.value || null,
      }      
    };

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
  const handleInputChange = (e, maxLength) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, maxLength);
  }; 

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title="Edit Profiling" button_label2="Back"
               link_to2="/profiling" className2="btn btn-primary btn-sm text-white" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="row mb-4">
                      <div className="col-md-4">
                        <label className="form-label">Status</label>
                        <select {...register('status')}
                          className="form-select">
                          <option value="">Select</option>
                          <option value="pending">Pending</option>
                          <option value="verified">Verified</option>
                          <option value="unverified">Unverified</option>
                        </select>
                        {errors?.status && <p className="text-danger">{errors?.status?.message}</p>}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Source</label>
                        <input
                          type="text"
                          {...register('source', {
                            required: 'The source field is required.'
                          })}
                          className={`form-control ${errors?.source ? 'is-invalid' : ''} `}
                        />
                        {errors?.source && <p className="invalid-feedback">{errors?.source?.message}</p>}
                      </div>
                      <div className="col-md-4">
                        <div className="form-group">
                          <label className="form-label">Assigned To</label>
                          <Controller
                            name="assigned_to"
                            control={control}
                            render={({ field }) => (
                              <Select
                                {...field}
                                options={assigneeList}
                                closeMenuOnSelect={true}
                                isClearable={true}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Product Name</label>
                        <input
                          type="text"
                          {...register('product_name', {
                            required: "The product name field is required.",
                            minLength: {
                              value: 2,
                              message: "Product Name must be longer than or equal to 2 characters"
                            }
                          })}
                          className={`form-control ${errors?.product_name ? 'is-invalid' : ''}`}
                        />
                        {errors?.product_name && <div className="invalid-feedback">{errors?.product_name?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Name</label>
                        <input
                          type="text"
                          {...register('name', { required: 'The name field is required.', minLength: { value: 3, message: 'Name must be longer than or equal to 3 characters' } })}
                          className={`form-control ${errors?.name ? 'is-invalid' : ''}`}
                        />
                        {errors?.name && <div className="invalid-feedback">{errors?.name?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Email address</label>
                        <input
                          type="email"
                          {...register('email', { required: 'The email field is required.', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' } })}
                          className={`form-control ${errors?.email ? 'is-invalid' : ''}`}
                        />
                        {errors?.email && <div className="invalid-feedback">{errors?.email?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Phone No</label>
                        <input
                          type="text"
                          {...register('phone', {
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
                              message: 'Phone number must be exactly 10 digits.'
                            }
                          })}
                          onInput={(e) => handleInputChange(e, 10)}
                          className={`form-control ${errors?.phone ? 'is-invalid' : ''}`}
                        />
                        {errors?.phone && <div className="invalid-feedback">{errors?.phone?.message}</div>}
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
                              message: 'Mobile number must be exactly 10 digits.'
                            }
                          })}
                          onInput={(e) => handleInputChange(e, 10)}
                          className={`form-control ${errors?.mobile_no ? 'is-invalid' : ''}`}
                        />
                        {errors?.mobile_no && <div className="invalid-feedback">{errors?.mobile_no?.message}</div>}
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
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Company</label>
                        <input
                          type="text"
                          {...register('company', { required: 'The company field is required.' })}
                          className={`form-control ${errors?.company ? 'is-invalid' : ''}`}
                        />
                        {errors?.company && <div className="invalid-feedback">{errors?.company?.message}</div>}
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
                        <label className="form-label">Zip Code</label>
                        <input
                          maxLength={6}
                          type="text"
                          {...register('zipcode', {
                            required: "The zipcode field is required.",
                            minLength: {
                              value: 6,
                              message: "Zipcode must be longer than or equal to 6 numbers"
                            },
                            pattern: {
                              value: /^[0-9]+$/,
                              message: ""
                            }
                          })}
                          onInput={(e) => handleInputChange(e, 6)}
                          className={`form-control ${errors?.zipcode ? 'is-invalid' : ''} `}
                        />
                        {errors?.zipcode && <div className="invalid-feedback">{errors?.zipcode?.message}</div>}
                      </div>
                    </div>
                  </div>
                  <div className="text-end">
                  <button type="submit" className="btn btn-primary">
                  Save
                  </button>
                  </div>
                </form>
                <ToastContainer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditProfiling;
