import React, { useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';
import { billingCycleOptions } from '../../../../utils/OptionUtils';
import { ConvertToInputDate } from '../../../../utils/DateFormat';
const CreateUpdateProductModal = ({
    show,
    handleClose,
    handleSubmit,
    onSubmit,
    errors,
    productList,
    control,
    register,
    setValue,
    reset,
    initialValues = {},
}) => {
    const today = new Date().toISOString().split('T')[0];
    const [startDate, setStartDate] = React.useState(today);

    const statusOptions = [
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' },
    ];
    const options = productList.map(product => ({ value: product.id, label: product.name }));

    useEffect(() => {
        if (initialValues?.id) {
            setValue('product_id', initialValues.product_id ? [initialValues.product_id] : []);
            setValue('quantity', initialValues.quantity || '');
            setValue('purchase_date', ConvertToInputDate(initialValues.purchase_date) || '');
            setValue('start_date', ConvertToInputDate(initialValues.start_date) || '');
            setValue('expiry_date', ConvertToInputDate(initialValues.expiry_date) || '');
            setValue('licence_no', initialValues.licence_no || '');
            setValue('proposal_no', initialValues.proposal_no || '');
            setValue('invoice_no', initialValues.invoice_no || '');
            setValue('billing_cycle', initialValues.billing_cycle || '');
            setValue('status', initialValues.status || '');
        } else {
            reset();
            setValue('status', 'active');
        }
    }, [initialValues, setValue, reset, today]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'start_date') {
            setStartDate(value);
        }
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>{initialValues?.id ? 'Update Product' : 'Add Product'}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={handleSubmit(data => onSubmit(data, initialValues?.id))}>
                    <div className="row mt-3">
                        <div className="col">
                            <label className="fw-bold">Product</label>
                            <Controller
                                name="product_id"
                                control={control}
                                rules={{ required: 'At least one product is required' }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={options}
                                        placeholder="Select products"
                                        isMulti
                                        onChange={(selectedOptions) =>
                                            field.onChange(selectedOptions ? selectedOptions.map(option => option.value) : [])
                                        }
                                        value={options.filter(option => field.value?.includes(option.value))}
                                    />
                                )}
                            />
                            {errors.product_id && <span className="text-danger mt-2">The product field is required</span>}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Quantity</label>
                            <input type="text"
                                {...register('quantity', {
                                    required: 'The quantity field is required.',
                                })}
                                className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
                                placeholder="Enter quantity"
                            />
                            {errors.quantity && (
                                <span className="text-danger mt-2">{errors.quantity.message}</span>
                            )}
                        </div>
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Purchase Date</label>
                            <input type="date"
                                {...register('purchase_date', {
                                    required: 'The purchase date field is required.',
                                },
                                )}
                                min={today} // ✅ Sets today's date as the minimum
                                className={`form-control ${errors.purchase_date ? 'is-invalid' : ''}`}
                            />
                            {errors.purchase_date && (
                                <span className="text-danger mt-2">{errors.purchase_date.message}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Start Date</label>
                            <input type="date"
                                {...register('start_date', {
                                    required: 'The start date field is required.',
                                })}
                                min={today}
                                onChange={handleChange}
                                className={`form-control ${errors.start_date ? 'is-invalid' : ''}`}
                            />
                            {errors.start_date && (
                                <span className="text-danger mt-2">{errors.start_date.message}</span>
                            )}
                        </div>
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Expiry Date</label>
                            <input type="date"
                               {...register("expiry_date", {
                                required: "The expiry date field is required.",
                                validate: (value) =>
                                  value >= startDate || "Expiry date cannot be earlier than start date.",
                              })}
                              min={startDate}
                              onChange={handleChange}
                                className={`form-control ${errors.expiry_date ? 'is-invalid' : ''}`}
                            />
                            {errors.expiry_date && (
                                <span className="text-danger mt-2">{errors.expiry_date.message}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Licence No</label>
                            <input type="text"
                                {...register('licence_no', {
                                    required: 'The licence no field is required.',
                                })}
                                placeholder='Enter licence no'
                                className={`form-control ${errors.licence_no ? 'is-invalid' : ''}`}
                            />
                            {errors.licence_no && (
                                <span className="text-danger mt-2">{errors.licence_no.message}</span>
                            )}
                        </div>
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Proposal No</label>
                            <input type="text"
                                {...register('proposal_no', {
                                    required: 'The proposal no field is required.',
                                })}
                                placeholder='Enter proposal no'
                                className={`form-control ${errors.proposal_no ? 'is-invalid' : ''}`}
                            />
                            {errors.proposal_no && (
                                <span className="text-danger mt-2">{errors.proposal_no.message}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Billing Cycle</label>
                            <Controller
                                name="billing_cycle"
                                control={control}
                                rules={{ required: "The billing cycle field is required" }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={billingCycleOptions}
                                        placeholder="Select billing cycle"
                                        isSearchable
                                        classNamePrefix="react-select"
                                        value={billingCycleOptions.find(option => option.value === field.value) || null}
                                        onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                                    />
                                )}
                            />
                            {errors.billing_cycle && (
                                <span className="text-danger mt-2">{errors.billing_cycle.message}</span>
                            )}
                        </div>
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Status</label>
                            <Controller
                                name="status"
                                control={control}
                                rules={{ required: "The status field is required" }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={statusOptions}
                                        placeholder="Select status"
                                        isSearchable
                                        classNamePrefix="react-select"
                                        value={statusOptions.find(option => option.value === field.value) || null}
                                        onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                                    />
                                )}
                            />
                            {errors.status && (
                                <span className="text-danger mt-2">{errors.status.message}</span>
                            )}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 col-md-6">
                            <label className="fw-bold">Invoice No</label>
                            <input type="text"
                                {...register('invoice_no', {
                                    required: 'The invoice no field is required.',
                                })}
                                placeholder='Enter invoice no'
                                className={`form-control ${errors.invoice_no ? 'is-invalid' : ''}`}
                            />
                            {errors.status && (
                                <span className="text-danger mt-2">{errors.status.message}</span>
                            )}
                        </div>
                    </div>
                    <input type="hidden" name="id" value={initialValues?.id || ''} />

                    <div className="modal-footer">
                        <Button variant="danger" size='sm' onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary" size='sm'>
                            {initialValues?.id ? 'Save' : 'Save'}
                        </Button>
                    </div>
                </form>
            </Modal.Body>
        </Modal>
    );
};

export default CreateUpdateProductModal;
