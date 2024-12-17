import { useEffect } from "react";
import { useForm } from "react-hook-form";

const EditProductModal = ({ data, show, handleSave, handleClose }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  // Pre-populate form values when `data` changes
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

  // Form submission handler
  const onSubmit = (formData) => {
    handleSave(formData); // Save updated data
    handleClose(); // Close modal
  };

  return (
    <>
      {show && (
        <div
          className={`modal fade show`}
          style={{ display: "block" }}
          aria-modal="true"
          role="dialog"
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              {/* Header */}
              <div className="modal-header">
                <h3 className="modal-title fs-2">Edit Product</h3>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={handleClose}
                ></button>
              </div>

              {/* Body */}
              <div className="modal-body">
                <form onSubmit={handleSubmit(onSubmit)} className="row g-3">
                  {/* Name Field */}
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("name", { required: "Name is required" })}
                    />
                    {errors.name && (
                      <p className="text-danger">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Category Field */}
                  <div className="col-md-6">
                    <label className="form-label">Category</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("category")}
                    />
                  </div>

                  {/* Quantity */}
                  <div className="col-md-6">
                    <label className="form-label">Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      {...register("quantity")}
                    />
                  </div>

                  {/* SKU */}
                  <div className="col-md-6">
                    <label className="form-label">SKU</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("sku")}
                    />
                  </div>

                  {/* Identification Code */}
                  <div className="col-md-6">
                    <label className="form-label">Identification Code</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("identification_code")}
                    />
                  </div>

                  {/* Display Price */}
                  <div className="col-md-6">
                    <label className="form-label">Display Price</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("display_price")}
                    />
                  </div>

                  {/* Selling Price */}
                  <div className="col-md-6">
                    <label className="form-label">Selling Price</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("selling_price")}
                    />
                  </div>

                  {/* Image */}
                  <div className="col-md-6">
                    <label className="form-label">Image URL</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("image")}
                    />
                  </div>

                  {/* Weight */}
                  <div className="col-md-6">
                    <label className="form-label">Weight</label>
                    <input
                      type="number"
                      className="form-control"
                      {...register("weight")}
                    />
                  </div>

                  {/* Description */}
                  <div className="col-12">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      {...register("description")}
                    ></textarea>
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
                    <button type="submit" className="btn btn-primary">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditProductModal;
