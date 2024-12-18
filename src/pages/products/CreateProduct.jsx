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
import Select from "react-select";


const CreateProduct = () => {
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, control, formState: { errors }, reset, } = useForm();
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedType, setSelectedType] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState(null);

    const productTypeOptions = [
        { value: 'product', label: 'Product' },
        { value: 'service', label: 'Service' }
    ]

    const statusOptions = [
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' }
    ]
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
    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const response = await ProductService.create({data});
            toast.success(response?.data?.message);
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
                                            <label className="form-label">Type</label>
                                            <Controller
                                                name="type"
                                                control={control}
                                                rules={{ required: "Product type is required" }}
                                                render={({ field }) => (
                                                    <Select
                                                        {...field}
                                                        options={productTypeOptions}
                                                        onChange={(selectedOption) => {
                                                            setSelectedType(selectedOption);
                                                            field.onChange(selectedOption ? selectedOption.value : null);
                                                        }}
                                                        value={selectedType}
                                                        placeholder="Select a product type"
                                                    />
                                                )}
                                            />
                                            {errors.type && <div className="text-danger">{errors.type.message}</div>}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">SKU</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("sku", { required: true })}
                                            />
                                            {errors.sku && (
                                                <span className="text-danger">SKU is required</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Identification Code</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("identification_code", { required: true })}
                                            />
                                            {errors.identification_code && (
                                                <span className="text-danger">ID Code is required</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Quantity</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                name="quantity"
                                                min={0}
                                                {...register("quantity", { required: true })}
                                            />
                                            {errors.quantity && (
                                                <span className="text-danger">Quantity is required</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Display Price</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("display_price", { required: true })}
                                            />
                                            {errors.display_price && (
                                                <span className="text-danger">Display Price is required</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Selling Price</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("selling_price", { required: true })}
                                            />
                                            {errors.selling_price && (
                                                <span className="text-danger">Selling Price is required</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Weight</label>
                                            <input
                                                type="number"
                                                name="weight"
                                                min={0}
                                                className="form-control"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Status</label>
                                            <Controller
                                                name="status"
                                                control={control}
                                                render={({ field }) => (
                                                    <Select
                                                        {...field}
                                                        options={statusOptions}
                                                        onChange={(selectedOption) => {
                                                            setSelectedStatus(selectedOption);
                                                            field.onChange(selectedOption ? selectedOption.value : null);
                                                        }}
                                                        value={selectedStatus}
                                                        placeholder="Select status"
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                   
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Image</label>
                                            <input
                                                type="file"
                                                name="image"
                                                className="form-control"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Image</label>
                                            <input
                                                type="file"
                                                className="form-control"
                                            />
                                        </div>
                                    </div>
                                    <div className="row">
                                    <div className="col-12 col-md-12 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">Description</label>
                                            <textarea
                                                className="form-control"
                                                name="description"
                                                rows={3}
                                                cols={6}
                                            />
                                        </div>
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
