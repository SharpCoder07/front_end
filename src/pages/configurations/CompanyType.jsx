import { useEffect, useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import {toast} from 'react-toastify';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import configurationService from '../../services/ConfigurationsServices';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { companyTypeOptions } from '../../utils/OptionUtils';

const CompanyType = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [id, setId] = useState('');
  const { showFullSidebar } = useSidebar();
  const [user, setUser] = useState({});
  const handleUserData = (userData) => {
    setUser(userData);
  };

  const fetchConfiguration = useCallback(async () => {
    try {
      const response = await configurationService.getAllConfiguration({
        name: "Company Type",
        type: "configurations",
      });

      if (response.status === 200) {
        const config = response?.data?.data?.configuration?.[0];
        if (config) {
          setId(config.id || '');

          const industryTypeObj = Array.isArray(config.value)
            ? config.value.find(item => item.name === 'company_type')
            : null;

          reset({ company_type: industryTypeObj?.value || '' });
        }
      } else {
        toast.error(response?.data?.message || "Error fetching company type configuration");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error fetching company type configuration');
      console.error('Fetch company type config error:', error);
    }
  }, [reset]);

  useEffect(() => {
    fetchConfiguration();
  }, [fetchConfiguration]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const requestBody = {
        name: "Company Type",
        type: "configurations",
        value: [
          {
            name: "company_type",
            value: data.company_type
          }
        ],
      };

      let response;
      if (id) {
        response = await configurationService.updateConfiguration(id, { data: requestBody });
      } else {
        response = await configurationService.createConfiguration({ data: requestBody });
      }

      if (response.status === 200 || response.status === 201) {
        toast.success(response?.data?.message || 'Company Type configuration saved successfully');
        setId(response?.data?.data?.id || id);
        reset({ company_type: data.company_type });
      } else {
        toast.error(response?.data?.message || 'Error saving company type configuration');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error saving company type configuration');
      console.error('Save company type config error:', error);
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
              <PageHeader title="Company Type" user={user} module="configuration" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row">
                    <div className="col-12 col-md-12">
                      <div className="form-group">
                        <label className="form-label">Default Company Type</label>
                        <select
                          {...register('company_type', { required: "Company Type is required" })}
                          className={`form-select ${errors.company_type ? 'is-invalid' : ''}`}
                          disabled={loading}
                        >
                          <option value="">Select Company Type</option>
                          {companyTypeOptions.map(({ value, label }) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                        {errors.company_type && (
                          <div className="text-danger">{errors.company_type.message}</div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-end mt-3">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? 'Saving...' : 'Save'}
                    </button>
                    {loading && (
                      <div className="mt-3">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      </div>
                    )}
                  </div>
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

export default CompanyType;
