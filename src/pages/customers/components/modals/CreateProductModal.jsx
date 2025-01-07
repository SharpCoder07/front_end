import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select'

const CreateProductModal = ({
    show,
    handleClose,
    handleSubmit,
    control,
    onSubmit,
    errors,
    productList,
    register
}) => {
    const options = productList.map(product => ({
        value: product.id,
        label: product.name
    }));


    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Add Product</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="row mt-3">
                        <div className="col">
                            <label className="fw-bold">Product</label>
                            <Controller
                                name="product_id"
                                control={control}
                                rules={{ required: "At least one product is required" }}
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
                            {...register('quantity' , {
                                required: 'The quantity field is required.',
                            })}
                            className={`form-control ${errors.quantity ? 'is-invalid' : ''}`}
                            placeholder='Enter quantity'
                            />
                            {errors.quantity && <span className="text-danger mt-2">The quantity field is required</span>}
                        </div>
                    </div>

                    <div className="modal-footer">
                        <Button variant="danger" onClick={handleClose}>
                            Close
                        </Button>
                        <Button type="submit" variant="primary">
                            Save
                        </Button>
                    </div>
                </form>
            </Modal.Body>
        </Modal>
    );
};

export default CreateProductModal;
