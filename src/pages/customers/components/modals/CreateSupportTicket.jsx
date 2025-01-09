import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import UploadFile from '../../../../components/UploadFile';

const CreateSupportTicketModal = ({
  show,
  handleClose,
  handleSubmit,
  onSupportTicketSubmit,
  control,
  register,
  errors,
  priorityOptions = [],
  statusOptions = [],
}) => {
  const [uploadedUrls, setUploadedUrls] = useState([]);

  const handleFileUpload = (urls) => {
    setUploadedUrls(urls);
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Create Support Ticket</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit((data) => onSupportTicketSubmit({ ...data, document: uploadedUrls }))}>
          <div className="row">
            <div className="col-md-6">
              <label className="fw-bold">Priority</label>
              <Controller
                name="priority"
                control={control}
                rules={{ required: 'Priority is required.' }}
                render={({ field }) => (
                  <select
                    {...field}
                    className="form-select"
                  >
                    <option value="">
                      Select a priority
                    </option>
                    {priorityOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}
              />
              {errors.priority && (
                <p className="text-danger mt-2">{errors.priority.message}</p>
              )}
            </div>
            <div className="col-md-6">
              <label className="fw-bold">Status</label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="form-select"
                  >
                    <option value="">
                      Select a status
                    </option>
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}
              />
              {errors.status && (
                <p className="text-danger mt-2">{errors.status.message}</p>
              )}
            </div>
          </div>
          <div className="row mt-3">
            <div className="col">
              <label className="fw-bold">Description</label>
              <textarea
                className="form-control"
                placeholder="Enter description"
                {...register('description', {
                  required: 'Description is required.',
                  maxLength: {
                    value: 255,
                    message: 'Description must not exceed 255 characters.',
                  },
                })}
              />
              {errors.description && (
                <p className="text-danger mt-2">{errors.description.message}</p>
              )}
            </div>
          </div>
          <div className="row mt-3">
            <div className="col">
              <label className="fw-bold">Document</label>
              <UploadFile folderName="support-ticket" onFileUpload={handleFileUpload} />
            </div>
          </div>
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
  );
};

export default CreateSupportTicketModal;
