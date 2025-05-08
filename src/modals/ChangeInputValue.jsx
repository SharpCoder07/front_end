import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const ChangeInputValue = ({ show }) => {
  return (
    <Modal show={show} >
      <Modal.Header closeButton>
        <Modal.Title>Assign</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form >
          <div className="col-12 col-md-12">
            <div className="form-group pb-4">

            </div>
          </div>
          <div className="modal-footer">
            <Button variant="danger" size="sm">Cancel</Button>
            <Button type="submit" variant="primary" size="sm">Change</Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default ChangeInputValue;
