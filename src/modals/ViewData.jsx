import { Modal, Button } from "react-bootstrap";

const ViewData = ({
    show,
    onCancel,
    systemLogs,
    title = "Log Details",
    noRecordMessage = "No logs available."
}) => {
    return (
        <Modal show={show} onHide={onCancel} size="lg" scrollable>
            <Modal.Header closeButton>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {systemLogs ? (
                    <pre className="bg-light p-3 rounded small">
                        {JSON.stringify(systemLogs, null, 2)}
                    </pre>
                ) : (
                    <p className="text-center text-muted">{noRecordMessage}</p>
                )}
            </Modal.Body>

            <Modal.Footer>
                <Button variant="danger" size="sm" onClick={onCancel}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ViewData;
