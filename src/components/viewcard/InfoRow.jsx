import { Button } from 'react-bootstrap';
import { FaRegEdit } from "react-icons/fa";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const InfoRow = ({ label, value, onEdit, isAttachment, render, mask, isUnmasked, onToggle }) => {
  const displayValue = isUnmasked || !mask ? value : mask(value);

  return (
    <div className={`d-flex justify-content-between col-sm-6 custom-card-border ${isAttachment ? 'flex-wrap' : ''}`}>
      <label className="form-label custom-font-color"><strong>{label}:</strong></label>
      &nbsp;
      <span className="d-flex align-items-center gap-1">
        <label className="mb-0">
          {render ? render(value) : displayValue || 'N/A'}
        </label>

        {mask && value && value !== 'N/A' && onToggle && (
          <button type="button" className="btn btn-sm btn-link p-0" onClick={() => onToggle()}>
            {isUnmasked ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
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

export default InfoRow;
