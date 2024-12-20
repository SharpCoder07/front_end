import { useEffect } from "react";
import { useForm } from "react-hook-form";

const ViewProductModal = ({ data, show, handleClose }) => {
  const { setValue } = useForm();

  useEffect(() => {
    if (data) {
      setValue("name", data.name);
      setValue("category", data.category?.name);
      setValue("quantity", data.quantity);
      setValue("sku", data.sku);
      setValue("type", data.type);
      setValue("identification_code", data.identification_code);
      setValue("display_price", data.display_price);
      setValue("selling_price", data.selling_price);
      setValue("image", data.image);
      setValue("weight", data.weight);
      setValue("description", data.description);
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
                <h3 className="modal-title fs-2">View Product</h3>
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

                  {/* Category Field */}
                  <div className="col-md-6">
                    <label className="form-label">Category</label>
                    <div className="form-control-plaintext">{data?.category?.name}</div>
                  </div>

                  {/* Quantity */}
                  <div className="col-md-6">
                    <label className="form-label">Quantity</label>
                    <div className="form-control-plaintext">{data?.quantity}</div>
                  </div>

                  {/* SKU */}
                  <div className="col-md-6">
                    <label className="form-label">SKU</label>
                    <div className="form-control-plaintext">{data?.sku}</div>
                  </div>

                  {/* Identification Code */}
                  <div className="col-md-6">
                    <label className="form-label">Identification Code</label>
                    <div className="form-control-plaintext">{data?.identification_code}</div>
                  </div>

                  {/* Display Price */}
                  <div className="col-md-6">
                    <label className="form-label">Display Price</label>
                    <div className="form-control-plaintext">{data?.display_price}</div>
                  </div>

                  {/* Selling Price */}
                  <div className="col-md-6">
                    <label className="form-label">Selling Price</label>
                    <div className="form-control-plaintext">{data?.selling_price}</div>
                  </div>

                  {/* Image URL */}
                  <div className="col-md-6">
                    <label className="form-label">Image URL</label>
                    <div className="form-control-plaintext">{data?.image}</div>
                  </div>

                  {/* Weight */}
                  <div className="col-md-6">
                    <label className="form-label">Weight</label>
                    <div className="form-control-plaintext">{data?.weight}</div>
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

export default ViewProductModal;
