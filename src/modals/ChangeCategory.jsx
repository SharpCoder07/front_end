import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

const ChangeCategory = ({ show, handleClose, handleSubmit, control, categoryList, onSubmit, errors }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Select Category</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 col-md-12">
            <div className="form-group pb-4">
              <Controller
                name="category_id"
                control={control}
                defaultValue={[]}
                rules={{ required: "At least one category is required" }}
                render={({ field }) => (
                  <Select
                    {...field}
                    isMulti
                    options={categoryList}
                  />
                )}
              />
              {errors.category_id && <div className="invalid-feedback">{errors.category_id.message}</div>}
            </div>
          </div>
          <div className="modal-footer">
            <Button variant="danger" size="sm" onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="primary" size="sm">Save</Button>
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default ChangeCategory;
