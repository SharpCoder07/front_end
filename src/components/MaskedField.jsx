import React from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const MaskedField = ({ value, isUnmasked, onToggle, maskFn, showToggle = true }) => {
  const displayValue = isUnmasked ? value : maskFn(value);

  return (
    <span>
      {displayValue}{' '}
      {showToggle && value !== 'N/A' && onToggle && (
        <button className="btn btn-sm btn-link p-0" onClick={onToggle}>
          {isUnmasked ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
        </button>
      )}
    </span>
  );
};

export default MaskedField;
