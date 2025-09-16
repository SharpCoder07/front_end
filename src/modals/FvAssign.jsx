import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

const FvAssign = ({ show, handleClose, handleSubmit, control, fvAssigneeList, onSubmit, errors, isMulti = false, fieldName = "fvAssignee" }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Field Visit Assign</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 col-md-12">
            <div className="form-group pb-4">
              <Controller
                name={fieldName}
                control={control}
                defaultValue={[]}
                rules={{ required: `${fieldName} field is required` }}
                render={({ field }) => (
                  <Select
                    {...field}
                    isMulti={isMulti}
                    options={fvAssigneeList}
                    className={errors.fvAssignee ? 'is-invalid' : ''}
                  />
                )}
              />
              {errors.fvAssignee && <div className="invalid-feedback d-block">{errors.fvAssignee.message}</div>}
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
