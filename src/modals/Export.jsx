import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Controller } from 'react-hook-form';
import Loader from '../components/Loader';

const Export = ({ show, handleClose, handleSubmit, control, onSubmit, errors, setValue, watch, loading }) => {

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Export Leads</Modal.Title>
      </Modal.Header>
      {loading && <Loader />}
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Label>Start Date</Form.Label>
              <Controller
                control={control}
                name="start_date"
                rules={{ required: 'Start date is required' }}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Select start date"
                    className={`form-control ${errors.start_date ? 'is-invalid' : ''}`}
                    selected={field.value}
                    onChange={field.onChange}
                    dateFormat="yyyy-MM-dd"
                  />
                )}
              />
              {errors?.start_date && (
                <div className="invalid-feedback">{errors.start_date.message}</div>
              )}
            </Col>

            <Col md={6}>
              <Form.Label>End Date</Form.Label>
              <Controller
                control={control}
                name="end_date"
                rules={{ required: 'End date is required' }}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Select end date"
                    className={`form-control ${errors.end_date ? 'is-invalid' : ''}`}
                    selected={field.value}
                    onChange={field.onChange}
                    dateFormat="yyyy-MM-dd"
                  />
                )}
              />
              {errors?.end_date && (
                <div className="invalid-feedback">{errors.end_date.message}</div>
              )}
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={12}>
              <Form.Label>Export Format</Form.Label>
              <Controller
                control={control}
                name="type"
                rules={{ required: 'Export format is required' }}
                render={({ field }) => (
                  <Form.Select {...field} className={errors.type ? 'is-invalid' : ''} defaultValue={watch('type') || 'excel'}>
                    <option value="">Select format</option>
                    <option value="xlsx">Excel (.xlsx)</option>
                    <option value="csv">CSV (.csv)</option>
                    <option value="json">JSON (.json)</option>
                    <option value="pdf">PDF (.pdf)</option>
                  </Form.Select>
                )}
              />
              {errors?.type && (
                <div className="invalid-feedback">{errors.type.message}</div>
              )}
            </Col>
          </Row>

          <div className="modal-footer">
            <Button variant="secondary" size="sm" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="success"
              size="sm"
              disabled={loading}
            >
              {loading ? 'Exporting...' : 'Export'}
            </Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default Export;
