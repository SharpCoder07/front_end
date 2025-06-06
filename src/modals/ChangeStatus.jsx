import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

const ChangeStatusModal = ({ show, handleClose, handleSubmit, control, status, onSubmit, errors }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Change Status</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 col-md-12">
            <div className="form-group pb-4">
              <Controller
                name="status"
                control={control}
                rules={{ required: "Status is required" }}
                render={({ field }) => (
                  <>
                    <Select
                      {...field}
                      options={status}
                      value={field.value}
                      onChange={(selected) => field.onChange(selected)}
                      classNamePrefix="react-select"
                      className={errors.status ? 'is-invalid' : ''}
                    />
                    {errors.status && (
                      <div className="invalid-feedback d-block">
                        {errors.status.message}
                      </div>
                    )}
                  </>
                )}
              />

            </div>
          </div>
          <div className="modal-footer">
            <Button variant="danger" size='sm' onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="primary" size='sm'>Save</Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default ChangeStatusModal;
