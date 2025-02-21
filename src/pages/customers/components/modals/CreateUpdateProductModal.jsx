import React, { useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

const CreateProductModal = ({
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
    initialValues = {}, // Default to empty object for "create" mode
}) => {

    const options = productList.map(product => ({
        value: product.id,
        label: product.name,
    }));

    useEffect(() => {
        if (initialValues?.id) {
            setValue('product_id', initialValues.product_id ? [initialValues.product_id] : []);
            setValue('quantity', initialValues.quantity || '');
        } else {
            reset();
        }
    }, [initialValues, setValue, reset]);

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
                        <div className="col">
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

export default CreateProductModal;
