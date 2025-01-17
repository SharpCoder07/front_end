import React from "react";
import { Modal, Button } from "react-bootstrap";

const ViewData = ({ show, onCancel, systemLogs, currentLogIndex }) => {
    const previousLog = systemLogs && currentLogIndex > 0 ? systemLogs[currentLogIndex - 1] : null;

    return (
        <>
            <Modal show={show} onHide={onCancel} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Previous Record</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {previousLog ? (
                        <pre>{JSON.stringify(previousLog, null, 2)}</pre>
                    ) : (
                        <p>No previous record available.</p>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={onCancel}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
export default ViewData;