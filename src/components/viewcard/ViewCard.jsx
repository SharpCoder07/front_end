import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaRegEdit, FaEye, FaEyeSlash } from 'react-icons/fa';

const ViewCard = ({ data, fields, handleShowStatusModal, handleShowPriorityModal }) => {
  const [isUnmasked, setIsUnmasked] = useState(null);

  const toggleMask = (key) => {
    setIsUnmasked((prev) => (prev === key ? null : key));
  };

  return (
    <div className="col-12 col-md-12 col-lg-12">
      <div className="container-fluid card p-4 d-flex">
        <div className="row">
          {fields?.map((field, index) => {
            const value = data?.[field.key];
            const displayValue = isUnmasked === field.key || !field.mask ? value : field.mask(value);
            const isAttachment = field.key === 'attachment' || field.key === 'description';
            const onEdit =
              field.key === 'status'
                ? handleShowStatusModal
                : field.key === 'priority'
                ? handleShowPriorityModal
                : null;

            return (
              <div
                key={`field-${index}`}
                className={`d-flex justify-content-between col-sm-6 custom-card-border ${isAttachment ? 'flex-wrap' : ''}`}
              >
                <label className="form-label custom-font-color">
                  <strong>{field.label}:</strong>
                </label>
                &nbsp;
                <span className="d-flex align-items-center gap-1">
                  <label className="mb-0">
                    {field.render ? field.render(value) : displayValue || 'N/A'}
                  </label>

                  {field.mask && value && value !== 'N/A' && (
                    <button
                      type="button"
                      className="btn btn-sm btn-link p-0"
                      onClick={() => toggleMask(field.key)}
                    >
                      {isUnmasked === field.key ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                    </button>
                  )}

                  {onEdit && (
                    <Button size="sm" className="btnC ms-2" onClick={onEdit}>
                      <FaRegEdit size={15} />
                    </Button>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ViewCard;
