import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';
import { useEffect, useState } from 'react';

const EditTicketModal = ({ show, handleClose, handleSubmit, control, options, onSubmit, errors, type, register, stage = '', setValue }) => {
   const [selectedStage, setSelectedStage] = useState(stage?.stage || '');
   useEffect(() => {
    if (stage?.reason) {
      setValue('reason', stage?.reason);
    }
  }, [stage?.reason, setValue]);
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Change { type }</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 col-md-12">
            <div className="form-group pb-4">
              <Controller
                name={type}
                control={control}
                defaultValue={[]}
                rules={{ required: "At least one option is required" }}
                render={({ field }) => (
                  <Select
                      {...field}
                      options={options}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      value={options.find(option => option.value === field.value) || ''}
                      onChange={(selectedOption) => {
                        field.onChange(selectedOption ? selectedOption?.value : null);
                        setSelectedStage(selectedOption.value);

                      }}
                    />
                  )}
                />
              {errors.type && <div className="invalid-feedback">{errors.type.message}</div>}
            </div>
          </div>
           {selectedStage === 'lost' && type === 'stage' && (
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
          <div className="modal-footer">
            <Button variant="danger" onClick={handleClose} size='sm'>Cancel</Button>
            <Button type="submit" variant="primary" size='sm'>Save</Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default EditTicketModal;
