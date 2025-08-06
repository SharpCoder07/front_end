import { useEffect, useState, useCallback } from 'react'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import { useForm } from "react-hook-form";
import ConfigurationService from '../../services/ConfigurationsServices'
import {toast} from 'react-toastify';
import { FiInfo } from "react-icons/fi";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { RenewalSettings } from '../../utils/ConstantUtils';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';


const RenewalReminder = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [id, setId] = useState('');
  const settingName = RenewalSettings;
  const { showFullSidebar } = useSidebar();
  const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
  const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      Enter the number of days in advance you want to send a reminder email before a subscription expires.
    </Tooltip>
  );
  const onSubmit = async (data) => {
    console.log('data', data);
    try {
      setLoading(true);
      data.name = RenewalSettings;
      data.type = "Email Reminder";
      data.value = [data.value];
      const response = id ? await ConfigurationService.updateConfiguration(id, { data }) : await ConfigurationService.createConfiguration({ data });
      if (response.status === 200 || response.status === 201) {
        setLoading(false);
        toast.success(response?.data?.message);
        setId(response?.data?.data?.id);
        const value = Array.isArray(response?.data?.data?.value)
          ? response.data.data.value[0]
          : JSON.parse(response?.data?.data?.value)[0];

        reset({ value });
      } else {
        setLoading(false);
        toast.error(response?.data?.message);
      }
    } catch (error) {
      setLoading(false);
       toast.error(error?.response?.data?.message || error?.message || 'Error while updating or creating renewal remainder configuration');
       console.error('Error updating or creating renewal remainder configuration', error);
    }
  };

  const fetchConfiguration = useCallback(async () => {
    try {
      const response = await ConfigurationService.getAllConfiguration({
        name: settingName
      });
      if (response.status === 200) {
        const responseData = response?.data?.data?.configuration[0];
        setId(responseData?.id || "");
        reset({
          value: responseData?.value || "",
        });
      } else {
        toast.error(response?.data?.message || "An error occurred while getting configurations");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error while getting configurations.');
      console.error('Error in getting configurations.', error);
    }
  }, [reset, settingName]);
  useEffect(() => {
    fetchConfiguration();
  }, [fetchConfiguration]);
  return (
    <>
        <SidebarContainer />
        <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData}/>
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12">
              <PageHeader
                title="Renewal Settings"
                user={user}
                module="configuration"
              />
              <div className="row">
                <div className="col-12 col-xl-12">
                  <div className="card">
                    <div className="card-body">
                      <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="row">

                          {/* Name */}
                          {/* <div className="col-12 col-md-6 mb-2">
                            <input
                              type="hidden"
                              className={`form-control ${errors.name ? "is-invalid" : ""}`}
                              {...register("name", {
                                required: "Name is required",
                                maxLength: {
                                  value: 100,
                                  message: "Name cannot exceed 100 characters",
                                },
                              })}
                              placeholder="Enter Name"
                              value={RenewalSettings}
                              readOnly
                            />
                            {errors.name && (
                              <p className="text-danger">{errors.name.message}</p>
                            )}
                          </div> */}
                          {/* Type */}
                          {/* <div className="col-12 col-md-6 mb-2">
                            <input
                              type="hidden"
                              className={`form-control ${errors.type ? "is-invalid" : ""}`}
                              {...register("type", {
                                maxLength: {
                                  value: 100,
                                  message: "Type cannot exceed 100 characters",
                                },
                              })}
                              placeholder="Enter type"
                              value={"Email Reminder"}
                              readOnly

                            />
                            {errors.type && (
                              <p className="text-danger">{errors.type.message}</p>
                            )}
                          </div> */}
                        </div>
                        <div className="row">
                          {/* Value */}
                          <div className="col-12 mb-2">
                            <label className="form-label d-flex align-items-center">
                              No. of days
                              <OverlayTrigger placement="right" overlay={renderTooltip} delay={{ show: 200, hide: 100 }}>
                                <span className="ms-2">
                                  <FiInfo style={{ cursor: "pointer" }} />
                                </span>
                              </OverlayTrigger>
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              className={`form-control ${errors.value ? "is-invalid" : ""}`}
                              placeholder="Enter number of days"
                              {...register("value", {
                                required: "Number of days is required",
                                pattern: {
                                  value: /^[0-9]+$/,
                                  message: "Only numeric values are allowed",
                                },
                                maxLength: {
                                  value: 3,
                                  message: "Value cannot exceed 3 digits",
                                },
                              })}
                              onKeyDown={(e) => {
                                // Allow only digits and essential control keys
                                if (
                                  !/[0-9]/.test(e.key) &&
                                  !["Backspace", "Tab", "ArrowLeft", "ArrowRight", "Delete"].includes(e.key)
                                ) {
                                  e.preventDefault();
                                }
                              }}
                            />

                            {errors.value && (
                              <p className="text-danger">{errors.value.message}</p>
                            )}
                          </div>
                        </div>

                        <div className="text-end">
                          <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Saving...' : 'Save'}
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
          </div>
        </div>
      </div>
    </>

  )
}

export default RenewalReminder