import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const DeleteModal = ({ selectedRows, setShowConfirmModal, handleDelete }) => {
  
  const handleConfirmDelete = () => {
    handleDelete(selectedRows);
    setShowConfirmModal(false);
  };

  return (
    <Modal show={true} onHide={() => setShowConfirmModal(false)}>
      <Modal.Header closeButton>
        <Modal.Title>Confirm Deletion</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Are you sure you want to delete the selected tasks?</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>
          Cancel
        </Button>
        <Button variant="danger" onClick={handleConfirmDelete}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DeleteModal;