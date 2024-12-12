import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

const AssignModal = ({ show, handleClose, handleSubmit, control, AssigneeList, onSubmit, errors }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Assign Task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 col-md-12">
            <div className="form-group pb-4">
              <Controller
                name="assignee"
                control={control}
                defaultValue={[]}
                rules={{ required: "At least one assignee is required" }}
                render={({ field }) => (
                  <Select
                    {...field}
                    isMulti
                    options={AssigneeList}
                  />
                )}
              />
              {errors.assignee && <div className="invalid-feedback">{errors.assignee.message}</div>}
            </div>
          </div>
          <div className="modal-footer">
            <Button variant="secondary" onClick={handleClose}>Close</Button>
            <Button type="submit" variant="primary">Assign</Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default AssignModal;
