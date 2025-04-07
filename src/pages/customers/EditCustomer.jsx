import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import CustomersService from "../../services/CustomersService";
import 'react-toastify/dist/ReactToastify.css';
import ProductService from '../../services/ProductService';
import Select from 'react-select'
import { industryOptions, currencyOptions, empoyeeCountOptions } from '../../utils/OptionUtils';

const EditCustomer = () => {
  const { id } = useParams();
  const { register, handleSubmit, reset, control, formState: { errors }, setValue } = useForm();
  const [productList, setProductList] = useState([]);
  const [showOtherInput, setShowOtherInput] = useState(false);


  useEffect(() => {
    const fetchProductList = async () => {
      try {
        const response = await ProductService.list();
        if (response.status === 200) {
          const productData = response.data.data.map(product => ({ value: product.id, label: product.name }));
          setProductList(productData);
        }
      } catch (error) {
        console.error('Error fetching product list', error);
        toast.error('Failed to load product list');
      }
    };

    fetchProductList();
  }, []);

  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        const response = await CustomersService.get(id);
        const customerData = response?.data?.data;
        reset(customerData);
        setValue("product_id", customerData.products.map(p => p.product_id));
        if (customerData.industry_type === "other") {
          setShowOtherInput(true);
        }
      } catch (error) {
        console.error('Error fetching customer data', error);
        toast.error('Failed to load customer data');
      }
    };

    fetchCustomerData();
  }, [id, reset, setValue]);

  const onSubmit = async (data) => {
    try {
      const response = await CustomersService.update(id, { data });
      if (response.status === 200) {
        toast.success('Customer data updated successfully');
      }
    } catch (error) {
      console.log(error)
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
              <PageHeader title="Edit Customer" button_label1="Back"
                link_to1="/customers" className1="btn btn-primary btn-sm" />
              <div className="card p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="row justify-content-between align-items-center">
                    <div className="col-12 col-md-6 mb-3">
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
                    <div className="col-12 col-md-6 mb-3">
                      {/* VAT Number */}
                      <div className="form-group">
                        <label className="mb-1">GST Number</label>
                        <input
                          type="text"
                          {...register('gst_no')}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* Phone no */}
                      <div className="form-group">
                        <label className="mb-1">Phone no</label>
                        <input
                          type="tel"
                          maxLength={10}
                          {...register('phone', {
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
                    <div className="col-12 col-md-6 mb-3">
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
                    <div className="col-12 col-md-6 mb-3">
                      {/* Group */}
                      <div className="form-group">
                        <label className="form-label">Industry Type</label>
                        <Controller
                          name="industry_type"
                          {...register('industry_type')}
                          control={control}
                          rules={{ required: "The industry field is required" }}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={industryOptions}
                              placeholder="Select an industry"
                              isSearchable
                              classNamePrefix="react-select"
                              value={industryOptions.find(option => option.value === field.value) || null}
                              onChange={(selectedOption) => {
                                field.onChange(selectedOption?.value);
                                setShowOtherInput(selectedOption?.value === 'other');
                                if (selectedOption?.value !== "Other") {
                                  setValue("specify_other", "");
                                }
                              }}
                            />
                          )}
                        />
                      </div>
                      {showOtherInput && (
                        <div className="form-group mt-2">
                          <input
                            type="text"
                            {...register('specify_other')}
                            className="form-control"
                            placeholder="Please specify the industry"
                          />
                        </div>
                      )}
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      {/* Currency */}
                      <div className="form-group">
                        <label className="form-label">Currency</label>
                        <Controller
                          name="currency"
                          control={control}
                          rules={{ required: "The currency field is required" }}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={currencyOptions}
                              placeholder="Select a currency"
                              isSearchable
                              classNamePrefix="react-select"
                              value={currencyOptions.find(option => option.value === field.value) || null}
                              onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                            />
                          )}
                        />
                        {errors.currency && <div className="text-danger">{errors.currency.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      <div className="form-group">
                        <label className="form-label">Employee Count</label>
                        <Controller
                          name="employee_count"
                          control={control}
                          rules={{ required: "The employee_count field is required" }}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={empoyeeCountOptions}
                              placeholder="Select employee count"
                              isSearchable
                              classNamePrefix="react-select"
                              value={empoyeeCountOptions.find(option => option.value === field.value) || null}
                              onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                            />
                          )}
                        />
                        {errors.employee_count && <div className="text-danger">{errors.employee_count.message}</div>}
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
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
                   
                  </div>
                  <div className="row">
                    <div className="col-12 col-md-6 mb-3">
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
                    <div className="col-12 col-md-6 mb-3">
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
                    <div className="col-12 col-md-6 mb-3">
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
                    <div className="col-12 col-md-6 mb-3">
                      <div className="form-group">
                        <label className="form-label">Product</label>
                        <Controller
                          name="product_id"
                          control={control}
                          rules={{ required: "Product is required" }}
                          render={({ field }) => (
                            <Select
                              {...field}
                              options={productList}
                              placeholder="Select a product"
                              isSearchable
                              isMulti
                              classNamePrefix="react-select"
                              value={productList.filter(option => field.value?.includes(option.value))} // Fix: Supports multiple selected values
                              onChange={(selectedOptions) => field.onChange(selectedOptions.map(opt => opt.value))} // Fix: Handles multiple selections properly
                            />
                          )}
                        />
                        {errors.product_id && <span className="text-danger">Product is required</span>}
                      </div>
                    </div>

                    {/* <div className="col-12 col-md-6 mb-3">
                      <div className="form-group">
                        <label className="mb-1 form-label">Quantity</label>
                        <input
                          type="text"
                          {...register('quantity', {
                            required: "Quantity is required",
                            pattern: {
                              value: /^[0-9]+$/,
                              message: "Quantity must contain only digits"
                            }
                          })}
                          className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
                        />
                        {errors.quantity && <span className="text-danger">Quantity is required</span>}

                      </div>
                    </div> */}
                     <div className="col-12 col-md-6 mb-3">
                      {/* Zipcode */}
                      <div className="form-group">
                        <label className="form-label">Zipcode</label>
                        <input
                          type="text"
                          maxLength={6}
                          {...register('zipCode')}
                          onInput={handleInputChange}
                          className={`form-control ${errors.phone ? 'is-invalid' : ''}`} />
                      </div>
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      <div className="form-group">
                        <label className="mb-1 form-label">Official Email</label>
                        <input
                          type="text"
                          {...register('official_email', {
                            required: "Official email is required",
                            pattern: {
                              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                              message: "Invalid email format"
                            }
                          })}
                          className={`form-control ${errors.official_email ? 'is-invalid' : ''}`}
                        />
                        {errors.official_email && <span className="text-danger">Official email is required</span>}
                      </div>
                    </div>
                  </div>
                  <div className="text-end">
                    <button type="submit" className="btn btn-primary">
                      Save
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

export default EditCustomer;
