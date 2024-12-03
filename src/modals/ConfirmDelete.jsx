import React from "react";
import { Modal, Button } from "react-bootstrap";

const ConfirmDelete = ({show, onCancel, onCinfirm, addressId, addressType}) => {
    return (
        <>
        {/* Delete Confirmation Modal */}
        <Modal show={show} onHide={onCancel}>
            <Modal.Header closeButton>
                <Modal.Title>Confirm Deletion</Modal.Title>
            </Modal.Header>
            <Modal.Body>Are you sure you want to delete the selected item?</Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                <Button 
                    variant="danger" 
                    onClick={(e) => {
                        e.preventDefault() 
                        onCinfirm(addressId, addressType)
                        }
                    }
                >Delete</Button>
            </Modal.Footer>
        </Modal>
        </>
    );
}
export default ConfirmDelete;