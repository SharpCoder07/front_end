import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const CreateTicketModal = ({ show, handleClose, handleSubmit, control, options, onSubmit, errors, planData }) => {
  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Create Ticket</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 col-md-12">
            <div className="form-group pb-4">
              {planData.plan}
              {errors.type && <div className="invalid-feedback">{errors.type.message}</div>}
            </div>
          </div>
          <div className="modal-footer">
            <Button variant="danger" onClick={handleClose}>Close</Button>
            <Button type="submit" variant="primary">Save</Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  )
}

export default CreateTicketModal
