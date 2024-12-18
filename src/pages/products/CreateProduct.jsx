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
import { useDropzone } from 'react-dropzone';



const CreateProduct = () => {
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, control, formState: { errors }, reset, } = useForm();
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedType, setSelectedType] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState(null);
    const [files, setFiles] = useState([]);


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
        console.log('data', data);
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("quantity", data.quantity);
            formData.append("sku", data.sku);
            formData.append("identification_code", data.identification_code);
            formData.append("weight", data.weight);
            formData.append("description", data.description);
            formData.append("display_price", data.display_price);
            formData.append("selling_price", data.selling_price);
            formData.append("status", data.status);
            formData.append("type", data.type);
            formData.append("category_id", data.category_id?.value);
            files.forEach(file => formData.append('images', file));
            const response = await ProductService.create({ data: data });
            toast.success(response?.data?.message);
            reset();
        } catch (error) {
            console.error("Error creating product:", error);
            toast.error(error.response?.data?.message || "An error occurred!");
        } finally {
            setLoading(false);
        }
    };

    const onDrop = (acceptedFiles) => {
        const newFiles = Array.from(acceptedFiles);
        setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    };
    const { getRootProps, getInputProps } = useDropzone({
        onDrop,
        multiple: true,
        accept: {
            'image/jpeg': [],
            'image/png': [],
            'image/jpg': [],
        },
    });
    const handleRemoveFile = (index) => {
        setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <PageHeader title='Create Product' button_label4="" link_to1="" button_disabled="" />
                    <div className="row mt-5">
                        <div className="col-12 col-xl-8">
                            <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
                                <div className="card">
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-12 col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="name">Name</label>
                                                    <input type="text" {...register("name", { required: true })} className="form-control" placeholder="Enter product name" />
                                                    {errors.name && <span className="text-danger">Name is required</span>}
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="quantity">Quantity</label>
                                                    <input type="number" {...register("quantity", { required: true })} className="form-control" placeholder="Enter product quantity" />
                                                    {errors.quantity && <span className="text-danger">Quantity is required</span>}
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="sku">SKU</label>
                                                    <input type="text" {...register("sku", { required: true })} className="form-control" placeholder="Enter product SKU" />
                                                    {errors.sku && <span className="text-danger">SKU is required</span>}
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="identification_code">ID Code</label>
                                                    <input type="text" {...register("identification_code", { required: true })} className="form-control" placeholder="Enter identification code" />
                                                    {errors.identification_code && <span className="text-danger">ID Code is required</span>}
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="weight">Weight</label>
                                                    <input type="text" {...register("weight", { required: true })} className="form-control" placeholder="Enter product weight" />
                                                    {errors.weight && <span className="text-danger">Weight is required</span>}
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="description">Description</label>
                                                    <textarea className="form-control" rows={4} placeholder="Enter product description"></textarea>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card">
                                    <div className="card-body">
                                        <div className="form-group">
                                            <label className="mb-1">
                                                Image
                                            </label>
                                            <small className="form-text text-body-secondary">
                                                Upload any files you want to start the product with.
                                            </small>
                                            <div className="card">
                                                <div className="card-body">
                                                    <div {...getRootProps()} className="dropzone dropzone-multiple dz-clickable" data-dropzone="{&quot;url&quot;: &quot;https://&quot;}">
                                                        <ul className="dz-preview dz-preview-multiple list-group list-group-lg list-group-flush"></ul>
                                                        <div className="dz-default dz-message">
                                                            <input {...getInputProps()} />
                                                            <button className="dz-button" type="button">
                                                                Drop files here to upload
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="file-preview">
                                                        {files.length > 0 ? (
                                                            files.map((file, index) => (
                                                                <div key={index} className="file-item" style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                                                                    <img
                                                                        src={URL.createObjectURL(file)}
                                                                        alt={file.name}
                                                                        style={{ width: "90px", height: "90px", objectFit: "cover", marginRight: "10px" }}
                                                                    />
                                                                    <button
                                                                        type="button"
                                                                        style={{
                                                                            background: "none",
                                                                            border: "none",
                                                                            color: "red",
                                                                            cursor: "pointer",
                                                                        }}
                                                                        onClick={() => handleRemoveFile(index)}
                                                                    >
                                                                        Remove
                                                                    </button>
                                                                </div>
                                                            ))
                                                        ) : (
                                                            <p></p>
                                                        )}
                                                    </div>

                                                </div>
                                            </div>
                                        </div>
                                        <button type="submit" className="btn btn-primary" disabled={loading}>
                                            {loading ? 'Creating...' : 'Create Product'}
                                        </button>
                                        {loading && (
                                            <div className="mt-3">
                                                <div className="spinner-border text-primary" role="status">
                                                    <span className="sr-only">Loading...</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="col-12 col-xl-4">
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-header-title">
                                        Pricing
                                    </h4>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-12 col-md-12 mb-3">
                                            <div className="form-group">
                                                <label htmlFor="display_price">Display Price</label>
                                                <input type="number" {...register("display_price", { required: true })} className="form-control" min={0} placeholder="Enter display price" />
                                                {errors.display_price && <span className="text-danger">Display price is required</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-12 col-md-12 mb-3">
                                            <div className="form-group">
                                                <label htmlFor="selling_price">Selling Price</label>
                                                <input type="number" {...register("selling_price", { required: true })} className="form-control" min={0} placeholder="Enter selling price" />
                                                {errors.price && <span className="text-danger">Selling price is required</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-footer">
                                    <div className="d-flex justify-content-between align-items-center pt-2">
                                        <span className="mb-0">In stock</span>
                                        <div className="w-25 d-flex justify-content-end">
                                            <div className="form-check form-switch me-n3">
                                                <input type="checkbox" className="form-check-input" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card">
                                <div className="card-header">
                                    <h4 className="card-header-title">
                                        Organize
                                    </h4>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-12 col-md-12 mb-3">
                                            <div className="form-group">
                                                <label htmlFor="status">Status</label>
                                                {/* <Controller
                                                    name="status"
                                                    control={control}
                                                    value={selectedStatus}
                                                    render={({ field }) => (
                                                        <Select
                                                            {...field}
                                                            options={statusOptions}
                                                        />
                                                    )}
                                                    placeholder="Select status"
                                                    rules={{ required: "Status is required" }}
                                                /> */}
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
                                                            placeholder="Select a status"
                                                        />
                                                    )}
                                                />
                                                {errors.status && <span className="text-danger">Status is required</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-12 col-md-12 mb-3">
                                            <div className="form-group">
                                                <label htmlFor="type">Type</label>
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
                                                {errors.type && <span className="text-danger">Type is required</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mt-3">
                                        <div className="col-12 col-md-12 mb-3">
                                            <div className="form-group">
                                                <label htmlFor="category_id">Category</label>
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
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
};

export default CreateProduct;
