import { useState } from "react";
import { useForm, Controller } from 'react-hook-form';
import ProductService from "../../services/ProductService";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppHeader from "../../components/AppHeader";
import AppSidebar from "../../components/AppSidebar";
import PageHeader from "../../components/PageHeader";
import CategoryService from "../../services/CategoryService";
import AsyncSelect from 'react-select/async';


const CreateProduct = () => {
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, control, formState: { errors }, reset, } = useForm();
    const [selectedCategory, setSelectedCategory] = useState(null);
    const categoryOptions = async () => {
        try {
            const categoryList = await CategoryService.listAll();
            console.log("categoryList", categoryList.data.data)
            if(categoryList && Array.isArray(categoryList.data.data)){
                return categoryList.data.data.map(category => ({
                  value: category.id,
                  label:category.name
                }));
              }else{
                console.error('Expected an array in categoryList.data.data, but got:', categoryList.data);
                return [];
              }
        } catch (error) {
            console.error("Error fetching categories:", error);
            return [];
        }
    }
    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const response = await ProductService.create(data);
            console.log("Product created:", response);
            toast.success("Product created successfully!");
            reset();
        } catch (error) {
            console.error("Error creating product:", error);
            toast.error(error.response?.data?.message || "An error occurred!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Sidebar and Header */}
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Products' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        {/* <div className="col-12"> */}
                        <PageHeader
                            title='Create Products'
                            button_label4=""
                            link_to1=""
                            button_disabled=""
                        />
                        <div className="card p-4">
                            <form id="row g-3" onSubmit={handleSubmit(onSubmit)}>
                                <div className="row">
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("name", { required: true })}
                                            />
                                            {errors.name && (
                                                <span className="text-danger">Name is required</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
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
                                            {errors.category_id && <div className="text-danger">{errors.category_id.message}</div>}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Quantity</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                {...register("quantity", { required: true })}
                                            />
                                            {errors.quantity && (
                                                <span className="text-danger">Quantity is required</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Price</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                {...register("price", { required: true })}
                                            />
                                            {errors.price && (
                                                <span className="text-danger">Price is required</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Description</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("description", { required: true })}
                                            />
                                            {errors.description && (
                                                <span className="text-danger">Description is required</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <button
                                                type="submit"
                                                className="btn btn-primary"
                                                disabled={loading}
                                            >
                                                {loading ? "Creating..." : "Create Product"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                        {/* </div> */}
                    </div>
                </div>
            </div>

            {/* Main Content */}


            {/* Toast Notifications */}
            <ToastContainer />
        </>
    );
};

export default CreateProduct;
