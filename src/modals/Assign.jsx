import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

const Assign = ({ show, handleClose, handleSubmit, control, assigneeList, onSubmit, errors, isMulti=true, title="Assign", fieldName="assignee" }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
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
                    options={assigneeList}
                    className={errors.assignee ? 'is-invalid' : ''}
                  />
                )}
              />
              {errors.assignee && <div className="invalid-feedback d-block">{errors.assignee.message}</div>}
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

export default Assign;
