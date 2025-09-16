import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';
import { useState } from 'react';

const ChangeStatusModal = ({ show, handleClose, handleSubmit, control, status, onSubmit, errors, register }) => {
  const [selectedStatus, setSelectedStatus] = useState('');
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Change Status</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="row">
            {/* Status Select */}
            <div className="col-12 mb-3">
              <div className="form-group">
                <Controller
                  name="status"
                  control={control}
                  rules={{ required: "Status field is required" }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={status}
                      className={errors.status ? 'is-invalid' : ''}
                      onChange={(selectedOption) => {
                        field.onChange(selectedOption ? selectedOption?.value : null);
                        setSelectedStatus(selectedOption.value);

                      }}
                      value={status.find((option) => option.value === field.value) || null}
                      placeholder="Select status"
                    />
                  )}
                />
                {errors?.status && (
                  <div className="invalid-feedback d-block">
                    {errors?.status?.message}
                  </div>
                )}
              </div>
            </div>

            {/* Reason Textarea */}
            {selectedStatus === 'invalid' && (
            <div className="col-12 mb-3">
              <div className="form-group">
                <textarea
                  id="reason"
                  {...register("reason", { required: "Reason is required" })}
                  className={`form-control ${errors?.reason ? 'is-invalid' : ''}`}
                  placeholder="Reason"
                />
                {errors?.reason && (
                  <div className="invalid-feedback">
                    {errors?.reason?.message}
                  </div>
                )}
              </div>
            </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="modal-footer">
            <Button variant="danger" size="sm" onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="primary" size="sm">Save</Button>
          </div>
        </form>

      </Modal.Body>
    </Modal>
  );
};

export default ChangeStatusModal;
