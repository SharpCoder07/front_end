import { useEffect } from "react";
import { useForm } from "react-hook-form";

const ViewCheckListModal = ({ data, show, handleClose }) => {
  const { setValue } = useForm();

  useEffect(() => {
    if (data) {
      setValue("name", data?.name);
      setValue("label", data?.label);
      setValue("group", data?.group?.name)
      setValue("description", data?.description);
    }
  }, [data, setValue]);

  return (
    <>
      {show && (
        <div
          className={`modal ${show ? "show" : "fadeIn"} d-block`}
          style={{ display: "block" }}
          aria-modal="true"
          role="dialog"
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              {/* Header */}
              <div className="modal-header">
                <h3 className="modal-title fs-2">View CheckList</h3>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={handleClose}
                ></button>
              </div>

              {/* Body */}
              <div className="modal-body">
                <div className="row g-3">
                  {/* Name Field */}
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <div className="form-control-plaintext">{data?.name}</div>
                  </div>

                  {/* Label */}
                  <div className="col-md-6">
                    <label className="form-label">Label</label>
                    <div className="form-control-plaintext">{data?.label}</div>
                  </div>

                  {/* Group */}
                  <div className="col-md-6">
                    <label className="form-label">Group</label>
                    <div className="form-control-plaintext">{data?.group?.name}</div>
                  </div>

                  {/* Description */}
                  <div className="col-12">
                    <label className="form-label">Description</label>
                    <div className="form-control-plaintext">{data?.description}</div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleClose}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ViewCheckListModal;
