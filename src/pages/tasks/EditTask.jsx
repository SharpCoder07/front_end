import React, { useState, useEffect } from 'react';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import TasksService from '../../services/TasksService';
import UsersService from '../../services/UsersService';
import ConfigurationsService from '../../services/ConfigurationsServices';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import { WithContext as ReactTags } from 'react-tag-input';
import { BsTagsFill } from "react-icons/bs";

const EditTask = () => {
  const { id } = useParams();
  const { register, handleSubmit, formState: { errors }, control, getValues, setValue, reset } = useForm();
  const [AssigneeList, setAssigneeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const [tags, setTags] = useState([]);
  const [typeOptions, setTypeOptions] = useState([]);
  const [taskData, setTaskData] = useState(null);

  const options = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
  ];

  useEffect(() => {
    const fetchTaskData = async () => {
      try {
        const response = await TasksService.getTask(id);
        const data = response.data.data;
        
        if (data) {
          setTaskData(data);
          const formattedAssignees = (data.assignees || []).map(assignee => ({
            value: assignee.id,
            label: assignee.name,
          })) || [];

          setAssigneeList(formattedAssignees);
    
          const formattedType = typeOptions.find(option => option.value === data.type) || null;

    
          const formattedTags = Array.isArray(data.tags) ? data.tags.map(tag => ({ text: tag })) : [];
    
          const isPublic = data.is_public !== undefined ? data.is_public : false;
          const isBillable = data.is_billable !== undefined ? data.is_billable : false;
    
          setTags(formattedTags);

          reset({
            subject: data.subject || '',
            description: data.description || '',
            priority: options.find(option => option.value === data.priority) || options[1],
            assignees: formattedAssignees,
            start_date: data.start_date ? data.start_date.slice(0, 10) : '',
            due_date: data.due_date ? data.due_date.slice(0, 10) : '',
            is_public: isPublic,
            is_billable: isBillable,
            tags: formattedTags,
            type: formattedType,
            attachment: data.attachment || null,  
          });
        } else {
          console.error("Task data is empty or undefined");
          toast.error('Task data is empty or undefined');
        }
      } catch (error) {
        console.error('Error fetching task data', error);
        toast.error('Error fetching task data');
      }
    };

    // Fetch assignees
    const fetchAssignees = async () => {
      try {
        const response = await UsersService.getAllUsers();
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

    // Fetch task types
    const fetchType = async () => {
      try {
        const response = await ConfigurationsService.getAllModules();
        const modules = response.data.data;
        const formattedType = modules.map((module, index) => ({
          value: index.toString(),
          label: module.name,
        }));

        formattedType.forEach(item => {
          console.log(item.label);
      });
        setTypeOptions(formattedType);
        
      } catch (err) {
        toast.error('Failed to load types');
      }
    };

    fetchTaskData();
    fetchAssignees();
    fetchType();
  }, [id]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAttachment(file); 
    }
  };

  const handleTagDelete = (index) => {
    const newTags = tags.filter((_, i) => i !== index);
    setTags(newTags);
  };

  const handleTagAddition = (tag) => {
    const newTags = [...tags, tag];
    setTags(newTags);
  };

  const handleTagDrag = (tag, currPos, newPos) => {
    const newTags = tags.slice();
    newTags.splice(currPos, 1);
    newTags.splice(newPos, 0, tag);
    setTags(newTags);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    let attachmentUrl = null;

    
    if (attachment) {
      attachmentUrl = 'https://example.com/' + attachment.name; 
    }

    const requestBody = {
      data: {
        company_id: 1,
        type: data.type?.label,
        is_public: data.is_public,
        is_billable: data.is_billable,
        attachment: attachmentUrl || data.attachment,  
        subject: data.subject,
        start_date: data.start_date,
        due_date: data.due_date,
        assignees: data.assignees?.map(assignee => assignee.value),
        tags: tags.map(tag => tag.text),
        description: data.description,
      }
    };

    try {
      const response = await TasksService.updateTask(id, requestBody);
      if (response.status === 200) {
        toast.success('Task data updated successfully');
      }
    } catch (error) {
      console.error('Something went wrong', error);
      toast.error('Something went wrong while updating the data');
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
              <PageHeader title="Edit Task" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-check form-check-inline">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          {...register("is_public")}
                          onChange={(e) => setValue("is_public", e.target.checked)}
                        />
                        <label className="form-check-label">Public</label>
                      </div>
                      <div className="form-check form-check-inline">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          {...register("is_billable")}
                          onChange={(e) => setValue("is_billable", e.target.checked)}
                        />
                        <label className="form-check-label">Billable</label>
                      </div>
                    </div>

                    <hr className="my-5" />

                    <div className="col-12 col-md-12">
                      <div className="form-group pb-4">
                        <label className="form-label">Attach File</label>
                        <div className="input-group">
                          <input
                            type="file"
                            className="form-control"
                            id="inputGroupFile01"
                            onChange={handleFileChange}
                          />
                        </div>
                        {taskData?.attachment ? (
                          <div className="mt-2">
                            <strong className='text-danger'>Current Attachment:</strong> {taskData.attachment}
                          </div>
                        ) : null}
                      </div>
                    </div>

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
                        <input
                          type="date"
                          {...register('start_date', {
                            required: "Start date is required",
                            validate: (value) => {
                              const dueDate = getValues('due_date');
                              if (new Date(value) > new Date(dueDate)) {
                                return 'Start date cannot be later than due date';
                              }
                            }
                          })}
                          className={`form-control ${errors.start_date ? 'is-invalid' : ''}`}
                        />
                        {errors.start_date && <div className="invalid-feedback">{errors.start_date.message}</div>}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Due Date</label>
                        <input
                          type="date"
                          {...register('due_date', { required: "Due date is required" })}
                          className={`form-control ${errors.due_date ? 'is-invalid' : ''}`}
                        />
                        {errors.due_date && <div className="invalid-feedback">{errors.due_date.message}</div>}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Priority</label>
                        <Controller
                          name="priority"
                          control={control}
                          rules={{ required: "Priority is required" }}
                          render={({ field }) => <Select {...field} options={options} />}
                        />
                        {errors.priority && <div className="invalid-feedback">{errors.priority.message}</div>}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Assignees</label>
                        <Controller
                          name="assignees"
                          control={control}
                          render={({ field }) => (
                            <Select
                              {...field}
                              isMulti
                              options={AssigneeList}
                              closeMenuOnSelect={false}
                            />
                          )}
                        />
                        {errors.assignees && <div className="invalid-feedback">{errors.assignees.message}</div>}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Type</label>
                        <Controller
                          name="type"
                          control={control}
                          render={({ field }) => (
                            <Select {...field} options={typeOptions} />
                          )}
                        />
                        {errors.type && <div className="invalid-feedback">{errors.type.message}</div>}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Description</label>
                        <textarea
                          {...register('description')}
                          className="form-control"
                          rows={3}
                        />
                      </div>
                    </div>

                    {/* Tags Input Section */}
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <BsTagsFill /> <label className="mb-1 form-label">Tags</label>

                        <ReactTags
                          tags={tags}
                          handleDelete={handleTagDelete}
                          handleAddition={handleTagAddition}
                          handleDrag={handleTagDrag}
                          allowNew={true}
                          classNames={{
                            tags: 'mt-3', 
                            selected: 'pe', 
                            tagInputField: 'form-control mt-2', 
                            remove: 'btn btn-danger btn-sm mx-2',
                            placeholder:"Add a tag"
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <hr />
                  <div className="modal-footer">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? 'Saving...' : 'Save Changes'}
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

export default EditTask;
