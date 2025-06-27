import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

const FvAssign = ({ show, handleClose, handleSubmit, control, fvAssigneeList, onSubmit, errors, isMulti=false }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Fied Visit Assign</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 col-md-12">
            <div className="form-group pb-4">
              <Controller
                name="fvAssignee"
                control={control}
                defaultValue={[]}
                rules={{ required: "At least one field visit assignee is required" }}
                render={({ field }) => (
                  <Select
                    {...field}
                    isMulti={isMulti}
                    options={fvAssigneeList}
                  />
                )}
              />
              {errors.assignee && <div className="invalid-feedback">{errors.assignee.message}</div>}
            </div>
          </div>
          <div className="modal-footer">
            <Button variant="danger" size="sm" onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="primary" size="sm">Assign</Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default FvAssign;
