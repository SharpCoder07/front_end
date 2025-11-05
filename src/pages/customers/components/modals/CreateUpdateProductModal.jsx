import { useEffect, useRef, useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';
import AsyncSelect from 'react-select/async';
import SelectTag from '../../../../components/SelectTag';
import { ConvertToInputDate } from '../../../../utils/DateFormat';
import usePaymentTerms from '../../../../hooks/usePaymentTerms';
import { formatLabel } from '../../../../utils/FormatLabel';

const CreateUpdateProductModal = ({ show, handleClose, handleSubmit, onSubmit, errors, productList, vendorList, control, register, setValue, reset, billingAddresses, initialValues = {}, watch, flag, product = {} }) => {
    const initialized = useRef(false);
    const startDate = watch('start_date');
    const [selectedVendor, setSelectedvendor] = useState([]);
    const [categoryHasSubscription, setCategoryHasSubscription] = useState(false);
    const statusOptions = [
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' },
        { value: 'renewed', label: 'Renewed' },
        { value: 'expired', label: 'Expired' },
    ];
    const productTypeOptions = [
        { value: 'fresh', label: 'Fresh' },
        { value: 'addon', label: 'Addon' },
        { value: 'renewal', label: 'Renewal' },
    ];
    const productOptions = flag === 'renewal' || flag === 'addon'
        ? product ? [{ value: product.value, label: product.label }] : []
        : productList.map(product => ({ value: product.id, label: product.name, category: product.category }));

    const billingAddressOptions = billingAddresses?.map(address => ({ value: address.id, label: address.address + ', ' + address.city + ', ' + address.zipcode + ' (' + address.gst_no + ')' }));


    const fetchVendorOptions = async (inputValue) => {
        if (!Array.isArray(vendorList)) return [];

        const filtered = vendorList.filter(v =>
            v.company?.toLowerCase().includes(inputValue.toLowerCase())
        );
        return filtered.map(vendor => ({
            value: vendor.company,
            label: vendor.company
        }));
    };

    const { paymentTerms, fetchPaymentTerms } = usePaymentTerms();

    const paymentTermsOptions = paymentTerms
        ?.flatMap(config => config.value || [])
        .map(term => ({
            value: term.value,
            label: formatLabel(term.name)
        })) || [];

    useEffect(() => {
        fetchPaymentTerms();
    }, [fetchPaymentTerms]);

    useEffect(() => {
        if (!initialValues) {
            reset();
            setValue('product_id', []);
            setValue('parent_id', null);
            setValue('renewal_id', null);
            setValue('product_type', '');
            setValue('billing_address_id', null);
            setValue('vendor', '');
            setValue('domain_tenant', '');
            return;
        }
        if (initialValues?.id) {
            reset();
            setValue('product_id', initialValues.product_id ? [initialValues.product_id] : []);
            setValue('parent_id', initialValues.parent_id || null);
            setValue('renewal_id', initialValues.renewal_id || null);
            setValue('billing_address_id', initialValues.billing_address_id || null);
            setValue('quantity', initialValues.quantity || '');
            setValue('vendor', initialValues.vendor || '');
            setValue('payment_terms', initialValues.payment_terms || '');
            if (initialValues.vendor) {
                // set selectedVendor to { value, label } for AsyncSelect
                setSelectedvendor({
                    value: initialValues.vendor,
                    label: initialValues.vendor
                });
            }
            setValue('domain_tenant', initialValues.domain_tenant || '');
            setValue('start_date', ConvertToInputDate(initialValues.start_date) || null);
            setValue('expiry_date', ConvertToInputDate(initialValues.expiry_date) || null);
            setValue('invoice_no', initialValues.invoice_no || '');
            setValue('product_type', initialValues.product_type || '');
            setValue('status', initialValues.status || 'active');
            setValue('description', initialValues.description || '');
            setCategoryHasSubscription(initialValues?.product?.category?.type === 'subscription' ? true : false);
        }
    }, [initialValues, product?.category?.name, reset, setValue, product?.expiry_date]);

    useEffect(() => {
        if (!initialized.current && (flag === 'renewal' || flag === 'addon') && product?.value) {
            setValue('product_id', [product.value]);
            setValue('parent_id', product.parent_id || '');
            setValue('renewal_id', product.renewal_id || '');
            setValue('billing_address_id', product.billing_address_id || '');
            setValue('vendor', product.vendor || '');
            setValue('payment_terms', product.payment_terms || '');
            if (product.vendor) {
                setSelectedvendor({
                    value: product.vendor,
                    label: product.vendor
                });
            }
            setValue('domain_tenant', product.domain_tenant || '');
            setValue('product_type', flag);
            setValue('status', flag === 'renewal' ? 'renewed' : 'active');
            setValue('expiry_date', ConvertToInputDate(product?.expiry_date));
            setCategoryHasSubscription(product?.categoryType === 'subscription' ? true : false);
            initialized.current = true;
        }
    }, [flag, product, setValue]);

    const handleProductChange = (selectedOptions) => {
        const selectedCategoryType = selectedOptions?.[0]?.category?.type;
        setCategoryHasSubscription(selectedCategoryType === 'subscription' ? true : false);
    };

    const getExpiryDate = (dateStr) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        date.setDate(date.getDate() + 1);
        return date.toISOString().split('T')[0]; // format to YYYY-MM-DD
    };


    const modalTitle =
        flag === 'renewal' ? 'Renewal Order' :
            flag === 'addon' ? 'Add-on Order' :
                initialValues?.id ? 'Update Order' : 'Add Order';

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>  {modalTitle} </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={handleSubmit(data => onSubmit(data, initialValues?.id))}>
                    <div className="row mt-3">
                        <div className="col">
                            <input type="hidden" name='parent_id' value={product?.parent_id || ''} />
                            <input type="hidden" name='renewal_id' value={product?.renewal_id || ''} />
                            <Controller
                                name="product_id"
                                control={control}
                                rules={{ required: 'At least one product is required' }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={productOptions}
                                        placeholder="Select products"
                                        isMulti
                                        onChange={(selectedOptions) => {
                                            field.onChange(selectedOptions ? selectedOptions.map(option => option.value) : []);
                                            handleProductChange(selectedOptions);
                                        }}
                                        value={productOptions.filter(option => field.value?.includes(option.value))}
                                    />
                                )}
                            />
                            {errors.product_id && <span className="text-danger mt-2">{errors.product_id.message}</span>}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 col-md-6">
                            <input
                                type="number"
                                {...register('quantity', {
                                    required: 'Quantity is required.',
                                    min: { value: 1, message: 'Quantity must be at least 1' }
                                })}
                                className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
                                placeholder="Enter quantity"
                            />
                            {errors.quantity && <span className="text-danger mt-2">{errors.quantity.message}</span>}
                        </div>
                        <div className="col-12 col-md-6">
                            <input
                                type="text"
                                {...register('invoice_no', {
                                    required: 'PO Number is required.',
                                })}
                                placeholder='Enter PO Number'
                                className={`form-control ${errors.invoice_no ? 'is-invalid' : ''}`}
                            />
                            {errors.invoice_no && <span className="text-danger mt-2">{errors.invoice_no.message}</span>}
                        </div>
                    </div>
                    {categoryHasSubscription && (
                        <div className="row mt-3">
                            <div className="col-12 col-md-6">
                                <input
                                    type="date"
                                    {...register('start_date', {
                                        required: categoryHasSubscription ? 'Start date is required.' : false,
                                        validate: (value) => {
                                            if (product?.categoryType === 'subscription' && flag === 'addon') {
                                                const selectedDate = new Date(value);
                                                const today = new Date();
                                                const maxDate = new Date();
                                                maxDate.setDate(today.getDate() + 7); // Add 7 days
                                                if (selectedDate > maxDate) {
                                                    return 'Start date can be up to 7 days from today.';
                                                }
                                            }
                                            return true;
                                        },
                                    })}
                                    // min={ConvertToInputDate(new Date())}
                                    className={`form-control ${errors.start_date ? 'is-invalid' : ''}`}
                                />
                                {errors.start_date && <span className="text-danger mt-2">{errors.start_date.message}</span>}
                            </div>
                            <div className="col-12 col-md-6">
                                <input
                                    type="date"
                                    {...register("expiry_date", {
                                        required: categoryHasSubscription ? "Expiry date is required." : false,
                                        validate: (value) => {
                                            return !startDate || value > startDate || "Expiry date must be after start date";
                                        },
                                    })}
                                    min={getExpiryDate(startDate)}
                                    readOnly={product?.categoryType === 'subscription' && flag === 'addon' ? true : false}
                                    className={`form-control ${errors.expiry_date ? 'is-invalid' : ''}`}
                                />
                                {errors.expiry_date && <span className="text-danger mt-2">{errors.expiry_date.message}</span>}
                            </div>
                        </div>)}
                    <div className="row mt-3">
                        <div className="col-12 col-md-6">
                            <SelectTag
                                name="status"
                                control={control}
                                options={statusOptions}
                                label={'status'}
                                defaultValue={statusOptions[0]?.value}
                            />
                            {errors.status && <span className="text-danger mt-2">{errors.status.message}</span>}
                        </div>
                        <div className="col-12 col-md-6">
                            {flag === 'renewal' ? (
                                <input
                                    type="text"
                                    {...register('product_type', {
                                        required: 'Product type is required.',
                                    })}
                                    readOnly
                                    className={`form-control ${errors.product_type ? 'is-invalid' : ''}`}
                                />
                            ) : flag === 'addon' ? (
                                <input
                                    type="text"
                                    {...register('product_type', {
                                        required: 'Product type is required.',
                                    })}
                                    placeholder="Enter addon product type"
                                    readOnly
                                    className={`form-control ${errors.product_type ? 'is-invalid' : ''}`}
                                />
                            ) : (
                                <Controller
                                    name="product_type"
                                    control={control}
                                    rules={{ required: "Product type is required" }}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            options={productTypeOptions}
                                            placeholder="Select product type"
                                            isSearchable
                                            classNamePrefix="react-select"
                                            value={productTypeOptions.find(option => option.value === field.value) || null}
                                            onChange={(selectedOption) => field.onChange(selectedOption?.value)}
                                        />
                                    )}
                                />
                            )}
                            {errors.product_type && <span className="text-danger mt-2">{errors.product_type.message}</span>}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 col-md-6">
                            <input
                                type="text"
                                {...register('domain_tenant', {
                                    min: { value: 1, message: 'Domain/Tenant must be at least 1' },
                                    maxLength: { value: 100, message: 'The domain tenant must be less than 100 characters.' }
                                })}
                                className={`form-control ${errors.domain_tenant ? 'is-invalid' : ''}`}
                                placeholder="Enter domain tenant"
                            />
                            {errors.domain_tenant && <span className="text-danger mt-2">{errors.domain_tenant.message}</span>}
                        </div>
                        <div className="col-12 col-md-6">
                            <Controller
                                name="vendor"
                                control={control}
                                rules={{ required: "Vendor is required" }}
                                render={({ field }) => (
                                    <AsyncSelect
                                        {...field}
                                        cacheOptions
                                        defaultOptions
                                        loadOptions={fetchVendorOptions}
                                        onChange={(selectedOption) => {
                                            setSelectedvendor(selectedOption);
                                            field.onChange(selectedOption?.value || '');
                                        }}
                                        value={selectedVendor}
                                        placeholder="Select vendor"
                                        isMulti={false}
                                    />
                                )}
                            />
                            {errors.vendor && <span className="text-danger mt-2">{errors.vendor.message}</span>}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col">
                            <Controller
                                name="billing_address_id"
                                control={control}
                                rules={{ required: 'Billing address is required' }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={billingAddressOptions}
                                        placeholder="Select address"
                                        onChange={(selectedOptions) => {
                                            field.onChange(selectedOptions ? selectedOptions.value : null);
                                            handleProductChange(selectedOptions);
                                        }}
                                        value={billingAddressOptions?.find(option => option.value === field.value) || null}
                                    />
                                )}
                            />
                            {errors.billing_address_id && <span className="text-danger mt-2">{errors.billing_address_id.message}</span>}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12 col-md-12">
                            <SelectTag
                                name="payment_terms"
                                control={control}
                                options={paymentTermsOptions}
                                label={'Payment Terms'}
                                isRequired={true}
                                defaultValue={paymentTermsOptions[0]?.value}
                            />
                            {errors.payment_terms && <span className="text-danger mt-2">{errors.payment_terms.message}</span>}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-12">
                            <textarea
                                {...register('description', {
                                    minLength: { value: 3, message: 'The description must be greater than 3 characters.' }
                                })}
                                placeholder="Enter description"
                                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                            />
                            {errors.description && <span className="text-danger mt-2">{errors.description.message}</span>}
                        </div>
                    </div>
                    <input type="hidden" name="id" value={initialValues?.id || ''} />

                    <div className="modal-footer">
                        <Button variant="danger" size='sm' onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary" size='sm'>
                            {initialValues?.id ? 'Save Changes' : 'Save'}
                        </Button>
                    </div>
                </form>
            </Modal.Body>
        </Modal>
    );
};

export default CreateUpdateProductModal;
