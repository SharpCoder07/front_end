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
}) => {
    const options = productList.map(product => ({
        value: product.id,
        label: product.name
      }));
    

console.log(productList)
    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Create Product</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="row mt-3">
                        <div className="col">
                            <label className="fw-bold">Product</label>
                            <Controller
                                name="product_id"
                                control={control}
                                rules={{ required: "Product is required" }}
                                render={({ field }) => (
                                    <Select
                                    {...field}
                                    options={options}
                                    placeholder="Select a product"
                                    onChange={selectedOption => field.onChange(selectedOption?.value)}
                                    value={options.find(option => option.value === field.value) || null}
                                    />
                                )}
                                />
                            {errors.product_id && <span className="text-danger mt-2">Product is required</span>}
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
