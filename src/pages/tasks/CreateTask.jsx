import React from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import TasksService from '../../services/TasksService' 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

const CreateTask = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await TasksService.createTask({ data });
      console.log('API Response:', response);

      if (response.status === 201) {
        toast.success('Task created successfully');

        setTimeout(() => {
          navigate('/tasks');
        }, 2000);
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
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
              <PageHeader title='Create Task' />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-12">
                      <div className="form-group pb-4">
                        <label className="form-label">Subject</label>
                        <input
                          type="text"
                          {...register('subject', { 
                            required: "The subject field is required.",
                           
                          })}
                          className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                        />
                        {errors.subject && <div className="invalid-feedback">{errors.subject.message}</div>}
                      </div>
                    </div>
                    
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Start Date</label>
                        <input type="date" class="form-control mb-3" />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Due Date</label>
                        <input type="date" class="form-control mb-3" />
                      </div>
                    </div>
                    

                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Priority</label>
                        <div class="mb-3">
                        <select class="form-select">
                          <option>My first option</option>
                          <option>Another option</option>
                          <option>Third option is here</option>
                        </select>
                        </div>                      
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Assignees</label>
                        <div class="mb-3">
                        <select class="form-select">
                          <option>My first option</option>
                          <option>Another option</option>
                          <option>Third option is here</option>
                        </select>
                        </div>                       </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="form-label">Description</label>
                        <textarea
                          {...register('description')}
                          className="form-control"
                          rows={1}
                        />
                      </div>
                    </div>
                    
                  </div>
                 
                  <button type="submit" className="btn btn-primary">
                    Save Task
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

export default CreateTask;
