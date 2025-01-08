 import React from 'react';
 import { Modal, Button } from 'react-bootstrap';


 const CreateSupportTicketModal = ({ show, handleClose, handleSubmit, onSupportTicketSubmit }) => {
   return (
    <Modal show={show} onHide={handleClose}>
    <Modal.Header closeButton>
      <Modal.Title>Create Support Ticket</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <form onSubmit={handleSubmit(onSupportTicketSubmit)}>
        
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
   )
 }
 export default CreateSupportTicketModal
