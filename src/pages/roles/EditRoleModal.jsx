import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Modal } from 'react-bootstrap';

const EditModal = ({data, show, handleSave, handleClose }) => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    if (data) {
      setValue('name', data.name);
      setValue('label', data.label);
    }
  }, [data, setValue, show]);

  const onSubmit = (data) => {
    handleSave(data);
    handleClose();
  };
  return (
    <>
      {show && (
      <Modal show={show} onHide={handleClose} >
        <Modal.Header closeButton>
          <Modal.Title>Assign Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form id="row g-3" onSubmit={handleSubmit(onSubmit)}>
              <div className="row">
                  <div className="col-12 col-md-12 mb-4">
                      <div className="form-group">
                      <label className="form-label">Name</label>
                      <input
                          type="text"
                          {...register('name', {
                          required: 'The name field is required.',
                          validate: value => typeof value === 'string' || 'Name must be a string'
                          })}
                          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      />
                      {errors.name && <div className="text-danger">{errors.name.message}</div>}
                      </div>
                  </div>
                  <div className="col-12 col-md-12">
                      <div className="form-group pb-4">
                      <label className="mb-1 form-label">Label</label>
                      <input type="text" {...register('label' )} className={`form-control ${errors.label ? 'is-invalid' : ''}`}/>
                      {errors.label && <div className="invalid-feedback">{errors.label.message}</div>}
                      </div>
                  </div>
              </div>
              <button type="submit" className="btn btn-primary">
              Save
              </button>
          </form>
        </Modal.Body>
      </Modal>
      )}
    </>
  );
};

export default EditModal;
