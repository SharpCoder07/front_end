import { Button, Modal } from "react-bootstrap";

const ViewFieldData = ({ show, onCancel, fieldData, fieldName }) => {
    return (
        <Modal show={show} onHide={onCancel} size="lg" scrollable>
            <Modal.Header closeButton>
                <Modal.Title>Field Data for {fieldName}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            {fieldData.length === 0 && <p className="text-muted">No data available for this field.</p>}

            {fieldData.map((product, index) => (
                <p key={index} className="badge bg-primary me-1">{product.name} <span className="badge bg-danger me-1">QTY: {product.LeadProduct?.quantity} </span></p>
            ))}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="danger" size="sm" onClick={onCancel}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
}
export default ViewFieldData;