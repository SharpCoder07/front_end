import React, { useEffect, useRef, useState } from 'react';
import LeadsService from '../../services/LeadsService';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { Modal } from 'bootstrap';
import UsersService from '../../services/UsersService';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';

const CreateLead = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, reset, control, formState: { errors } } = useForm();
  const [isCreateLeadModalOpen, setIsCreateLeadModalOpen] = useState(true);
  const modalRef = useRef(null);
  const [AssigneeList, setAssigneeList] = useState();

  // Function to close the modal
  const closeModal = () => {
    const modalInstance = modalRef.current;
    if (modalInstance) {
      modalInstance.hide();
      const backdrop = document.querySelector('.modal-backdrop');
      if (backdrop) {
        backdrop.remove();
      }
    }
  };

  useEffect(() => {

    const fetchAssignees = async () => {
      try {
        const response = await UsersService.getAll();
        const assignees = response.data.data;

        const formattedAssigneeList = assignees.map((assignee) => ({
          value: assignee.id,
          label: assignee.name,
        }));

        setAssigneeList(formattedAssigneeList);
      } catch (err) {
        toast.error('Failed to load assignees');
      }
    };

    fetchAssignees();

    // Initialize modal instance
    const modalElement = document.getElementById('createLeadModal');
    modalRef.current = new Modal(modalElement);

    if (!isCreateLeadModalOpen) {
      setIsCreateLeadModalOpen(true);
      modalRef.current.show();
    } else {
      modalRef.current.hide();
    }

    return () => {
      // Clean up modal instance on unmount
      if (modalRef.current) {
        modalRef.current.dispose();
        const backdrop = document.querySelector('.modal-backdrop');
        console.log(backdrop)
        if (backdrop) {
          backdrop.remove();
        }
      }
    };
  }, [isCreateLeadModalOpen]);

  const onSubmit = async (data) => {
    const requestBody = {
      data: {
        ...data,
        assigned_to: data.assigned_to.value
      }
    };    
    
    try {
      await LeadsService.create(requestBody);
      toast.success('Lead created successfully!');
      reset();
      setTimeout(() => {
        navigate('/leads');
      }, 1000);
      closeModal()
    } catch (error) {
      console.log('Error in creating new lead:', [error]);
      toast.error('An error occurred while creating the lead.');
    }
  };

  // Function to only allow numbers
  const handleInputChange = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
  };

  return (
    <>
      <ToastContainer />
      {isCreateLeadModalOpen && (
        <div className="modal fade custom-width-modal" id="createLeadModal" >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fs-2" id="staticBackdropLabel">Add a new lead</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form className="row g-3" onSubmit={handleSubmit(onSubmit)}>
                  <div className="row mb-4">
                    <div className="col-md-4">
                      <label className="form-label">Status</label>
                      <select {...register('status', { required: "The status must be open, converted, closed or closed." })}
                        className="form-select">
                        <option value="">Select</option>
                        <option value="open">Open</option>
                        <option value="converted">Converted</option>
                        <option value="closed">Closed</option>
                        <option value="lost">Lost</option>

                      </select>
                      {errors.status && <p className="invalid-feedback">{errors.status.message}</p>}
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Source</label>
                      <input
                        type="text"
                        {...register('source', {
                          required: 'The source field is required.',
                          minLength: {
                            value: 3,
                            message: "Source name must be longer than or equal to 3 characters"
                          }
                        })}
                        className={`form-control ${errors.source ? 'is-invalid' : ''}`}
                      />
                      {errors.source && <div className="invalid-feedback">{errors.source.message}</div>}
                    </div>
                    <div className="col-md-4">
                      <div className="form-group">
                        <label className="form-label">Assigned To</label>
                        <Controller
                          name="assigned_to"
                          control={control}
                          rules={{ required: "Assigned To field is required" }}
                          defaultValue=""
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={AssigneeList}
                              closeMenuOnSelect={true}
                              isClearable={true}
                            />
                          )}
                        />
                        {errors.assigned_to && <div className="invalid-feedback d-block">{errors.assigned_to.message}</div>}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register('name', {
                        required: 'The name field is required.',
                        minLength: {
                          value: 3,
                          message: 'The name must be at least 3 characters.'
                        }
                      })}
                    />
                    {errors.name && <p className="invalid-feedback">{errors.name.message}</p>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      {...register('email', {
                        required: 'The email field is required.',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Email must be a valid email address.'
                        }
                      })}
                    />
                    {errors.email && <p className="text-danger">{errors.email.message}</p>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      maxLength={10}
                      {...register('phone', {
                        required: 'The phone number field is required.',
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
                    {errors.phone && <p className="invalid-feedback">{errors.phone.message}</p>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Company</label>
                    <input type="text" className="form-control" {...register('company')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Address</label>
                    <input type="text" className="form-control" {...register('address')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">City</label>
                    <input type="text" className="form-control" {...register('city')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">State</label>
                    <input type="text" className="form-control" {...register('state')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Country</label>
                    <input type="text" className="form-control" {...register('country')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Zip Code</label>
                    <input type="text" className="form-control" {...register('zipcode')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Lead Value</label>
                    <input type="text" className="form-control" {...register('value')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Designation</label>
                    <input type="text" className="form-control" {...register('designation')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Department</label>
                    <input type="text" className="form-control" {...register('department')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Website</label>
                    <input type="text" className="form-control" {...register('website')} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Tags</label>
                    <input type="text" className="form-control" {...register('tags')} />
                  </div>

                  <div className="modal-footer">
                    <button type="button" className="btn btn-light border-primary" data-bs-dismiss="modal" >Close</button>
                    <button type="submit" className="btn btn-primary">Save Lead</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CreateLead;
