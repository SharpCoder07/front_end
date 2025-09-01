import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaRegEdit, FaEye, FaEyeSlash } from 'react-icons/fa';

const ViewCard = ({ data, profileData, fieldBox1, fieldBox2, fieldBox3, fieldBox4, fieldBox1Heading, fieldBox2Heading, fieldBox3Heading, fieldBox4Heading, handleShowStatusModal, handleShowPriorityModal, isFullWidth }) => {
  const [isUnmasked, setIsUnmasked] = useState(null);

  const toggleMask = (key) => {
    setIsUnmasked((prev) => (prev === key ? null : key));
  };

  const renderField = (field, index) => {

    let value;

    // Handle where to read the value from
    if (field.getValue) {
      value = field.getValue({ data, profile: profileData });
    } else if (field.source === 'profile') {
      value = profileData?.[field.key];
    } else {
      value = data?.[field.key];
    }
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
    <>
      <div>
        <div className="row">
          {/* Left Column: Box 1 & Box 2 */}
          <div className={isFullWidth ? "col-12 col-md-12" : "col-12 col-md-6"}>
            {/* Company Information Card */}
            {fieldBox1?.length > 0 && (
              <div className="card p-4 mb-3">
                <h3 className="mb-4">{fieldBox1Heading}</h3>
                <div className="row">
                  {fieldBox1.map(renderField)}
                </div>
              </div>
            )}

            {/* Status Information Card */}
            {fieldBox2?.length > 0 && (
              <div className="card p-4 mb-3">
                <h3 className="mb-4">{fieldBox2Heading}</h3>
                <div className="row">
                  {fieldBox2.map(renderField)}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Box 3 & Box 4 */}
          <div className="col-12 col-md-6">
            {/* Profiling Information Card */}
            {fieldBox3?.length > 0 && (
              <div className="card p-4 mb-3">
                <h3 className="mb-4">{fieldBox3Heading}</h3>
                <div className="row">
                  {fieldBox3.map(renderField)}
                </div>
              </div>
            )}

            {/* Product Information Card */}
            {fieldBox4?.length > 0 && (
              <div className="card p-4 mb-3">
                <h3 className="mb-4">{fieldBox4Heading}</h3>
                <div className="row">
                  {fieldBox4.map(renderField)}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>



    </>);
};

export default ViewCard;
