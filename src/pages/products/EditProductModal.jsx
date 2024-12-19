import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import CategoryService from "../../services/CategoryService";
import AsyncSelect from 'react-select/async';


const EditProductModal = ({ data, show, handleSave, handleClose }) => {
  const { register, handleSubmit, setValue, formState: { errors }, control } = useForm();
  const [selectedCategory, setSelectedCategory] = useState(null);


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

      if (data.category) {
        setSelectedCategory({
          value: data.category.id,
          label: data.category.name,
        });
      }
    }
  }, [data, setValue]);

  const onSubmit = (formData) => {
    handleSave(formData); // Save updated data
    handleClose();
  };

  const categoryOptions = async () => {
    try {
      const categoryList = await CategoryService.listAll();
      if (categoryList && Array.isArray(categoryList.data.data)) {
        return categoryList.data.data.map(category => ({
          value: category.id,
          label: category.name
        }));
      } else {
        console.error('Expected an array in categoryList.data.data, but got:', categoryList.data);
        return [];
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      return [];
    }
  }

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
                    <Controller
                      name="category_id"
                      control={control}
                      rules={{ required: "Category is required" }}
                      render={({ field }) => (
                        <AsyncSelect
                          {...field}
                          cacheOptions
                          defaultOptions
                          loadOptions={categoryOptions}
                          onChange={(selectedOption) => {
                            setSelectedCategory(selectedOption);
                            field.onChange(selectedOption ? selectedOption.value : null);
                          }}
                          value={selectedCategory}
                          placeholder="Select a category" />
                      )}
                    />
                    {errors.category_id && <span className="text-danger">Category is required</span>}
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
                      Update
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
