import { Modal } from 'react-bootstrap'
import { FormatForDatetimeLocal } from '../../../utils/DateFormat';
import { useEffect } from 'react';

const TechVisitModal = ({
  show,
  onClose,
  handleSubmit,
  onSubmit,
  register,
  errors,
  visitId,
  ticket = {},
  setValue,
  techVisitData
}) => {
  console.log(visitId, techVisitData);
  useEffect(() => {
    if (visitId && techVisitData) {
      setValue("visited_at", FormatForDatetimeLocal(techVisitData.visited_at));
      setValue("destination", techVisitData.destination || "");
      setValue("remark", techVisitData.remark || "");
      setValue("is_approved", techVisitData.is_approved || "");
    }
  }, [visitId, ticket, setValue, techVisitData]);

  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {visitId ? 'Update Technician Visit' : 'Request Technician Visit'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label">Visit Date</label>
            <input
              type="datetime-local"
              className="form-control"
              {...register('visited_at', { required: 'Visit date is required' })}
            />
            {errors?.visited_at?.message && (
              <small className="text-danger">{errors.visited_at.message}</small>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Destination</label>
            <input
              type="text"
              className="form-control"
              {...register('destination', {
                required: 'Destination is required',
                maxLength: {
                  value: 255,
                  message: 'Destination must be less than 255 characters',
                }
              })}
            />
            {errors?.destination?.message && (
              <small className="text-danger">{errors.destination.message}</small>
            )}
          </div>
          {visitId && (
            <div className="mb-3">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="is_approved"
                  {...register('is_approved')}
                />
                <label className="form-check-label" htmlFor="is_approved">
                  Approved
                </label>
              </div>
              {errors?.is_approved?.message && (
                <small className="text-danger">{errors.is_approved.message}</small>
              )}
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Remark</label>
            <textarea
              className="form-control"
              rows="3"
              {...register('remark', {
                required: 'Remark is required',
                maxLength: {
                  value: 255,
                  message: 'Remark must be less than 255 characters',
                }
              })}
            />
            {errors?.remark?.message && (
              <small className="text-danger">{errors.remark.message}</small>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-100">
            {visitId ? 'Update Visit' : 'Request Visit'}
          </button>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default TechVisitModal;
