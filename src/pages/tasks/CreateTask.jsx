import { useState, useEffect } from 'react';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import TasksService from '../../services/TasksService';
import UsersService from '../../services/UsersService';
import ConfigurationsService from '../../services/ConfigurationsServices';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import TagsInput from "../../components/TagsInput";
import { BsTagsFill } from "react-icons/bs";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const CreateTask = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting }, control, getValues, watch, setValue } = useForm();
  const [AssigneeList, setAssigneeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState([]);
  const [typeOptions, setTypeOptions] = useState([]);
  const { showFullSidebar } = useSidebar();
  const today = new Date().toISOString().split('T')[0];
  const startDate = watch('start_date')
  const options = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
  ];
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
  }

  useEffect(() => {
    const fetchAssignees = async () => {
      try {
        const response = await UsersService.list();
        const assignees = response.data.data;

        const formattedAssigneeList = assignees.map((assignee) => ({
          value: assignee.id,
          label: assignee.name + '-' + assignee.email,
        }));

        setAssigneeList(formattedAssigneeList);
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Failed to load assignees');
        console.error('Error loading assignees', error);
      }
    };

    const fetchType = async () => {
      try {
        const response = await ConfigurationsService.getAllModules();
        const modules = response.data.data;
        const formattedType = modules.map((module, index) => ({
          value: index.toString(),
          label: module.label,
        }));

        setTypeOptions(formattedType);
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Failed to load types');
        console.error('Error loading types', error);
      }
    };

    fetchAssignees();
    fetchType();
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);

    const requestBody = {
      data: {
        ...data,
        company_id: user?.company_id || 0,
        assignees: (data?.assignees?.map(assignee => assignee.value) || []),
        tags: (tags?.map(tag => tag.text) || []),
        priority: data?.priority?.value || 'defaultValue',
        type: data?.type?.label || 'defaultType',
      }
    };

    try {
      const response = await TasksService.createTask(requestBody);

      if (response.status === 201) {
        toast.success('Task created successfully');
        setTimeout(() => {
          navigate('/tasks');
        }, 2000);
      } else {
        toast.error(response?.data?.message || "An error occurred creating task");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Failed to create task.');
      console.error('Error creating task', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SidebarContainer />
      <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader
                title="Create Task"
                user={user}
                module="tasks"
                buttons={[
                  {
                    label: "Back",
                    to: "/tasks",
                    className: "btn btn-sm btn-primary"
                  }
                ]}
              />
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
                    <hr className="my-3" />
                    <div className="col-12 col-md-12">
                      <div className="form-group pb-4">
                        <label className="form-label">Subject</label>
                        <input
                          type="text"
                          {...register('subject', {
                            required: "The subject field is required.",
                            minLength: {
                              value: 2,
                              message: "Subject must be longer than or equal to 2 characters"
                            }
                          })}
                          className={`form-control ${errors?.subject ? 'is-invalid' : ''}`}
                        />
                        {errors?.subject && <div className="invalid-feedback">{errors?.subject?.message}</div>}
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
                          className={`form-control ${errors?.start_date ? 'is-invalid' : ''}`}
                          min={today || startDate}
                        />
                        {errors.start_date && <div className="invalid-feedback">{errors?.start_date?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Due Date</label>
                        <input
                          type="date"
                          {...register('due_date', { required: "Due date is required" })}
                          className={`form-control ${errors.due_date ? 'is-invalid' : ''}`}
                          min={startDate}
                        />
                        {errors?.due_date && <div className="invalid-feedback">{errors?.due_date?.message}</div>}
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
                        {errors?.priority && <div className="invalid-feedback">{errors?.priority?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Assignees</label>
                        <Controller
                          name="assignees"
                          control={control}
                          defaultValue={[]}
                          render={({ field }) => (
                            <Select
                              {...field}
                              isMulti
                              options={AssigneeList}
                              closeMenuOnSelect={false}
                            />
                          )}
                        />
                        {errors?.assignees && <div className="invalid-feedback">{errors?.assignees?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <label className="mb-1 form-label">Type</label>
                        <Controller
                          name="type"
                          control={control}
                          defaultValue={null}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={typeOptions}
                              isClearable={true}
                            />
                          )}
                        />
                        {errors?.type && <div className="invalid-feedback">{errors?.type?.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="form-group pb-4">
                        <BsTagsFill /> <label className="mb-1 form-label">Tags</label>
                        <TagsInput tags={tags} setTags={setTags} />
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

                  </div>
                  <div className="text-end">
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                      {isSubmitting ? 'Saving...' : 'Create'}
                    </button>
                    {loading && (
                      <div className="mt-3">
                        <div className="spinner-border text-primary" role="status">
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateTask;
