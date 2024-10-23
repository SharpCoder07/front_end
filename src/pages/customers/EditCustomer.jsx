import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import customersService from "../../services/CustomersService";
import 'react-toastify/dist/ReactToastify.css';

const EditCustomer = () => {
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        const response = await customersService.getCustomers(id);
        const customerData = response.data.data;
        reset(customerData);
      } catch (error) {
        console.error('Error fetching customer data', error);
        toast.error('Failed to load customer data');
      }
    };

    fetchCustomerData();
  }, [id, reset]);

  const onSubmit = async (data) => {
    const requestBody = {
      data: {
        company: data.company,
        vatNumber: data.vatNumber,
        phone: data.phone,
        website: data.website,
        groups: data.groups,
        currency: data.currency,
        address: data.address,
        zipCode: data.zipCode,
        city: data.city,
        state: data.state,
        country: data.country,
      },
    };

    try {
      const response = await customersService.updateCustomers(id, requestBody);
      if (response.status === 200) {
        toast.success('Customer data updated successfully');
      }

      
    } catch (error) {
      toast.error('Something went wrong');
    }
  };

    // Function to only allow numbers
    const handleInputChange = (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    };

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title="Edit Customer" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-6">
                      {/* Company Name */}
                      <div className="form-group">
                        <label className="form-label">Company Name</label>
                        <input
                          type="text"
                          {...register('company', { required: 'The company name field is required.', validate: value => typeof value === 'string' || 'Company must be a string.' })}
                          className={`form-control ${errors.company ? 'is-invalid' : ''}`}
                        />
                        {errors.company && <div className="text-danger">{errors.company.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* VAT Number */}
                      <div className="form-group">
                        <label className="mb-1">VAT Number</label>
                        <input
                          type="text"
                          {...register('vatNumber')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Phone no */}
                      <div className="form-group">
                        <label className="mb-1">Phone no</label>
                        <input
                            type="tel"
                            maxLength={10}
                            {...register('phone',{
                              required: "The phone number field is required.",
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
                          className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                          />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Website */}
                      <div className="form-group">
                        <label className="mb-1">Website</label>
                        <input
                          type="text"
                          {...register('website')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Group */}
                      <div className="form-group">
                        <label className="form-label">Group</label>
                        <textarea
                          {...register('groups')}
                          className="form-control"
                          rows={1}
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Currency */}
                      <div className="form-group">
                        <label className="form-label">Currency</label>
                        <input
                          type="text"
                          {...register('currency', {
                            required: 'The currency field is required.',
                            maxLength: {
                              value: 9,
                              message: 'The currency must be less than 10 characters.',
                            },
                            validate: value => typeof value === 'string' || 'Currency must be a string.',
                          })}
                          className={`form-control ${errors.currency ? 'is-invalid' : ''}`}
                        />
                        {errors.currency && <div className="text-danger">{errors.currency.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Address */}
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <input
                          type="text"
                          {...register('address')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Zipcode */}
                      <div className="form-group">
                        <label className="form-label">Zipcode</label>
                        <input
                          type="text"
                          maxLength={6}
                          {...register('zipCode')}
                          onInput={handleInputChange}
                          className={`form-control ${errors.phone ? 'is-invalid' : ''}`}                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-12 col-md-6">
                      {/* City */}
                      <div className="form-group">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          {...register('city', { required: 'City is required.' })}
                          className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                        />
                        {errors.city && <div className="text-danger">{errors.city.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* State */}
                      <div className="form-group">
                        <label className="form-label">State</label>
                        <input
                          type="text"
                          {...register('state')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      {/* Country */}
                      <div className="form-group">
                        <label className="form-label">Country</label>
                        <input
                          type="text"
                          {...register('country')}
                          className="form-control"
                        />
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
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

export default EditCustomer;
