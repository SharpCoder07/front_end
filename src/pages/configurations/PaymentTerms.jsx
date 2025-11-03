import { useEffect, useState, useCallback } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { toast } from 'react-toastify';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import configurationService from '../../services/ConfigurationsServices';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const PaymentTerms = () => {
  const { register, handleSubmit, formState: { errors }, reset, control } = useForm({
    defaultValues: {
      paymentTermsArray: [{ paymentTerms: '', paymentTermsValue: '' }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'paymentTermsArray'
  });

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
        name: "PaymentTerms",
        type: "configurations",
      });

      if (response.status === 200) {
        const config = response?.data?.data?.configuration?.[0];
        if (config && Array.isArray(config.value)) {
          setId(config.id || '');

          const termsArray = config.value.map(term => ({
            paymentTerms: term?.name || '',
            paymentTermsValue: term?.value || ''
          }));

          reset({
            paymentTermsArray: termsArray.length ? termsArray : [{ paymentTerms: '', paymentTermsValue: '' }]
          });
        }
      } else {
        toast.error(response?.data?.message || "Error fetching paymentTerms configuration");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error fetching paymentTerms configuration');
      console.error('Fetch paymentTerms config error:', error);
    }
  }, [reset]);

  useEffect(() => {
    fetchConfiguration();
  }, [fetchConfiguration]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const requestBody = {
        name: "PaymentTerms",
        type: "configurations",
        value: data.paymentTermsArray.map(term => ({
          name: term.paymentTerms,
          value: term.paymentTermsValue
        }))
      };

      let response;
      if (id) {
        response = await configurationService.updateConfiguration(id, { data: requestBody });
      } else {
        response = await configurationService.createConfiguration({ data: requestBody });
      }

      if (response.status === 200 || response.status === 201) {
        toast.success(response?.data?.message || 'PaymentTerms configuration saved successfully');
        setId(response?.data?.data?.id || id);
        reset({ paymentTermsArray: data.paymentTermsArray });
      } else {
        toast.error(response?.data?.message || 'Error saving paymentTerms configuration');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error saving paymentTerms configuration');
      console.error('Save paymentTerms config error:', error);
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
              <PageHeader title="Payment Terms" user={user} module="configuration" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {fields.map((field, index) => (
                    <div className="row align-items-end mb-3" key={field.id}>
                      <div className="col-md-5">
                        <input
                          type="text"
                          className={`form-control ${errors.paymentTermsArray?.[index]?.paymentTerms ? 'is-invalid' : ''}`}
                          placeholder="Enter Payment Term Name"
                          {...register(`paymentTermsArray.${index}.paymentTerms`, {
                            required: 'Payment Term is required'
                          })}
                        />
                        {errors.paymentTermsArray?.[index]?.paymentTerms && (
                          <div className="invalid-feedback">
                            {errors.paymentTermsArray[index].paymentTerms.message}
                          </div>
                        )}
                      </div>
                      <div className="col-md-5">
                        <input
                          type="text"
                          className={`form-control ${errors.paymentTermsArray?.[index]?.paymentTermsValue ? 'is-invalid' : ''}`}
                          placeholder="Enter Payment Term Value"
                          {...register(`paymentTermsArray.${index}.paymentTermsValue`, {
                            required: 'Payment Term value is required'
                          })}
                        />
                        {errors.paymentTermsArray?.[index]?.paymentTermsValue && (
                          <div className="invalid-feedback">
                            {errors.paymentTermsArray[index].paymentTermsValue.message}
                          </div>
                        )}
                      </div>
                      <div className="col-md-2 d-flex gap-2 mb-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-success"
                          onClick={() => append({ paymentTerms: '', paymentTermsValue: '' })}
                        >
                          Add
                        </button>
                        {fields.length > 1 && index === fields.length - 1 && (
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => remove(index)}
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <hr className="mt-5" />

                  <div className="text-end">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentTerms;
