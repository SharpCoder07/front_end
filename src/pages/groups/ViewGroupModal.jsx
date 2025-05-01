import { useEffect } from "react";
import { Modal } from "react-bootstrap";
import { useForm } from "react-hook-form";

const ViewGroupModal = ({ data, show, handleClose }) => {
  const { reset } = useForm();

  useEffect(() => {
    if (data && show) {
      reset(data);
    }
  }, [data, show, reset]); 
  return (
    <Modal show={show} onHide={handleClose} size="lg" aria-labelledby="viewGroupModalLabel">
      <Modal.Header closeButton>
        <Modal.Title id="viewGroupModalLabel" className="fs-4">
          View Group
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="row g-3">
          {/* Name Field */}
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <div className="form-control-plaintext">{data?.name}</div>
          </div>

          {/* Label */}
          <div className="col-md-6">
            <label className="form-label">Label</label>
            <div className="form-control-plaintext">{data?.label}</div>
          </div>

          {/* Status */}
          <div className="col-md-6">
            <label className="form-label">Status</label>
            <div className="form-control-plaintext">{data?.status}</div>
          </div>

          {/* Description */}
          <div className="col-md-6">
            <label className="form-label">Description</label>
            <div className="form-control-plaintext">{data?.description}</div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button type="button" className="btn btn-sm btn-danger" onClick={handleClose}>
          Cancel
        </button>
      </Modal.Footer>
    </Modal>
  );
};

export default ViewGroupModal;
