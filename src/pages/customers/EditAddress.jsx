import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import billingShippingService from '../../services/BillingShippingService';
import 'react-toastify/dist/ReactToastify.css';

const EditAddress = () => {
  const { id } = useParams();
  const location = useLocation();
  const addressId = location.state?.addressId;
  const addressType = location.state?.addressType;
  const companyId = parseInt(id);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAddress = async () => {
      setLoading(true);
      try {
        if (!addressId || !addressType) {
          setError('Address ID and type are required to fetch the address.');
          return;
        }

        let response;
        if (addressType === 'billing') {
          response = await billingShippingService.getBillingAddress(companyId);
          const billingAddress = response.data.data.find(addr => addr.id === addressId);
          if (billingAddress) {
            reset(billingAddress);
          } else {
            setError('Billing address not found.');
          }
        } else if (addressType === 'shipping') {
          response = await billingShippingService.getShippingAddress(companyId);
          const shippingAddress = response.data.data.find(addr => addr.id === addressId);
          if (shippingAddress) {
            reset(shippingAddress);
          } else {
            setError('Shipping address not found.');
          }
        }
      } catch (err) {
        setError(`Failed to fetch address: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchAddress();
  }, [companyId, addressId, addressType, reset]);

  const onSubmit = async (data) => {
    try {
      const payload = {
        data: [{
          company_id: companyId,
          id: addressId,
          ...data,
        }]
      };

      if (addressType === 'billing') {
        await billingShippingService.updateBillingAddress(payload);
      } else if (addressType === 'shipping') {
        await billingShippingService.updateShippingAddress(payload);
      }

      toast.success('Address updated successfully!');
    } catch (error) {
      toast.error(`Error saving address: ${error.message}`);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <ToastContainer />
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title={`Edit ${addressType === 'billing' ? 'Billing' : 'Shipping'} Address`} />
              <div className="card row p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row">
                    {['address', 'zipcode', 'city', 'state', 'country'].map((field) => (
                      <div key={field} className="col-12 col-md-6 mb-4">
                        <div className="form-group">
                          <label className="form-label">
                            {field.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
                          </label>
                          <input
                            type="text"
                            maxLength={6}
                            {...register(field, {
                              required: {
                                value: true,
                                message: `${field.charAt(0).toUpperCase() + field.slice(1)} field is required.`
                              },
                              ...(field === 'zipcode' && {
                                
                                minLength: {
                                  value: 6,
                                  message: 'The zipcode must be a 6-digit number.',
                                },
                                pattern: {
                                  value: /^\d+$/,
                                  message: 'Zipcode must be a number conforming to the specified constraints',
                                }
                              })
                            })}
                            className={`form-control ${errors[field] ? 'is-invalid' : ''}`}
                          />
                          {errors[field] && <span className="text-danger">{errors[field].message}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save {addressType === 'billing' ? 'Billing' : 'Shipping'} Address
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditAddress;
