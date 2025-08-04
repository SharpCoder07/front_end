import { useEffect, useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import {toast} from 'react-toastify';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import configurationService from '../../services/ConfigurationsServices';
import { AllCurrency } from '../../utils/AllCurrency';
import SidebarContainer from '../../components/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const Currency = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [id, setId] = useState('');
  const { showFirstSidebar } = useSidebar();
  const [user, setUser] = useState({});
  const handleUserData = (userData) => {
    setUser(userData);
  };

  const fetchConfiguration = useCallback(async () => {
    try {
      const response = await configurationService.getAllConfiguration({
        name: "Currency",
        type: "configurations",
      });

      if (response.status === 200) {
        const config = response?.data?.data?.configuration?.[0];
        if (config) {
          setId(config.id || '');

          const currencyObj = Array.isArray(config.value)
            ? config.value.find(item => item.name === 'currency')
            : null;

          reset({ currency: currencyObj?.value || '' });
        }
      } else {
        toast.error(response?.data?.message || "Error fetching currency configuration");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error fetching currency configuration');
      console.error('Fetch currency config error:', error);
    }
  }, [reset]);

  useEffect(() => {
    fetchConfiguration();
  }, [fetchConfiguration]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const requestBody = {
        name: "Currency",
        type: "configurations",
        value: [
          {
            name: "currency",
            value: data.currency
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
        toast.success(response?.data?.message || 'Currency configuration saved successfully');
        setId(response?.data?.data?.id || id);
        reset({ currency: data.currency });
      } else {
        toast.error(response?.data?.message || 'Error saving currency configuration');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error saving currency configuration');
      console.error('Save currency config error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
        <SidebarContainer />
        <div className={`main-content ${showFirstSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title="Currency" user={user} module="configuration" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row">
                    <div className="col-12 col-md-12">
                      <div className="form-group">
                        <label className="form-label">Default Currency</label>
                        <select
                          {...register('currency', { required: "Currency is required" })}
                          className={`form-select ${errors.currency ? 'is-invalid' : ''}`}
                          disabled={loading}
                        >
                          <option value="">Select Currency</option>
                          {AllCurrency.map(({ value, label }) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                        {errors.currency && (
                          <div className="text-danger">{errors.currency.message}</div>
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

export default Currency;
