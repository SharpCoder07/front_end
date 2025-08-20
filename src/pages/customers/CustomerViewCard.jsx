import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaRegEdit, FaEye, FaEyeSlash } from 'react-icons/fa';
import { GoOrganization } from "react-icons/go";

const CustomerViewCard = ({
  data,
  contactFields,
  companyFields,
  handleShowStatusModal,
  handleShowPriorityModal,
}) => {
  const [isUnmasked, setIsUnmasked] = useState(null);

  const toggleMask = (key) => {
    setIsUnmasked((prev) => (prev === key ? null : key));
  };

  const renderField = (field, index) => {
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
        key={`field-${field.key}-${index}`}
        className={`d-flex justify-content-between ${isAttachment ? 'flex-wrap' : ''}`}
      >
        <label className="form-label text-secondary" style={{ fontFamily: "sans-serif" }}>
          {field.label}:
        </label>
        &nbsp;
        <span className="d-flex align-items-center gap-1">
          <label className="mb-0">
            {field.render ? field.render(value) : displayValue || 'N/A'}
          </label>

          {field.mask && value && value !== 'N/A' && (
            <button
              type="button"
              className="btn btn-sm btn-link p-0 text-body"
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
  };

  return (
    <div className="row mt-5 mx-4">

      <div className="d-flex align-items-center mb-4">
        <GoOrganization size={25} />
        <h2 className="ms-3 mb-0">{data.company}</h2>
      </div>

      {/* Card 1: Company Info */}
      <div className="col-md-6">
        <div className="card p-4">

          <h3 className="mb-4">Company Details</h3>
          <div className="row">
            {companyFields?.map(renderField)}
          </div>
        </div>
      </div>

      {/* Card 2: Personal Info */}
      <div className="col-md-6">
        <div className="card p-4">
          <h3 className="mb-4">Contact Information</h3>
          <div className="row">
            {contactFields?.map(renderField)}
          </div>
        </div>
      </div>


    </div>
  );
};

export default CustomerViewCard;
