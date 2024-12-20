import { useEffect, useState } from "react";
import { useForm, Controller } from 'react-hook-form';
import ProductService from "../../services/ProductService";
import { toast, ToastContainer } from "react-toastify";
import AppHeader from "../../components/AppHeader";
import AppSidebar from "../../components/AppSidebar";
import PageHeader from "../../components/PageHeader";
import CategoryService from "../../services/CategoryService";
import AsyncSelect from 'react-select/async';
import { useNavigate } from "react-router-dom";
import UploadFile from "../../components/UploadFile";
import { WithContext as ReactTags } from 'react-tag-input';



const CreateProduct = () => {
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, control, setValue, watch, formState: { errors }, reset, } = useForm({
        defaultValues: {
            in_stock: true,
        },
    });
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedType, setSelectedType] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState(null);
    const [uploadedUrls, setUploadedUrls] = useState([]);
    const [tags, setTags] = useState([]);
    const navigate = useNavigate();
    const name = watch("name");

    const productTypeOptions = [
        { value: 'product', label: 'Product' },
        { value: 'service', label: 'Service' }
    ]

    const statusOptions = [
        { value: 'drafted', label: 'Drafted' },
        { value: 'published', label: 'Published' }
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
    const handleFileUpload = (urls) => {
        setUploadedUrls(urls);
    };

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            data.image = uploadedUrls ?? '';
            const response = await ProductService.create({ data: data });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                setSelectedCategory(null);
                setSelectedType(null);
                setSelectedStatus(null);
                setUploadedUrls([]);
                reset();
            } else {
                console.error("Error in creating product:", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            console.error("Error creating product:", error);
            toast.error(error?.message || "An error occurred!");
        } finally {
            setLoading(false);
        }
    };
    const handleDelete = (index) => {
        if (index < 0 || index >= tags.length) {
            console.error('Invalid tag index:', index);
            return;
        }
        const updatedTags = tags.filter((_, i) => i !== index);
        console.log('Updated Tags after Delete:', updatedTags); 
        setTags(updatedTags);
    };

    const handleAddition = (tag) => {
        console.log("Adding new tag:", tag);
        if (!tags.some(existingTag => existingTag.text === tag.text)) {
            const newTag = { id: new Date().getTime().toString(), text: tag.text };
            setTags(prevTags => [...prevTags, newTag]);
        } else {
            console.log("Tag already exists:", tag); // Log duplicate tag
        }
    };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <PageHeader title='Create Product' button_label1="Back" link_to1="/products" button_disabled="" />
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
                                                    <input type="text" {...register("sku", { required: true })} className="form-control" placeholder="Enter product SKU"/>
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
                                                    <input type="text" {...register("weight")} className="form-control" placeholder="Enter product weight" maxLength={10} />
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="tags">Tags</label>
                                                    <ReactTags
                                                        tags={tags}
                                                        handleDelete={handleDelete}
                                                        handleAddition={handleAddition}
                                                        allowNew={true}
                                                        classNames={{
                                                            tags: "react-tags-wrapper",
                                                            tagInputField: "form-control mt-2",
                                                        }}
                                                        placeholder="Add tags..."
                                                    />
                                                </div>
                                                <label htmlFor="tags">Tags</label>
                                                <ReactTags
                                                    tags={tags}
                                                    handleDelete={handleDelete}
                                                    handleAddition={handleAddition}
                                                    allowNew={true}
                                                    classNames={{
                                                    tags: 'mt-3',
                                                    selected: 'pe',
                                                    tagInputField: 'form-control mt-2',
                                                    remove: 'btn btn-danger btn-sm mx-2',
                                                    }}
                                                    placeholder="Add tags..."
                                                />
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
                                                    <UploadFile folderName="products" onFileUpload={handleFileUpload} />
                                                </div>
                                            </div>
                                        </div>
                                        <button type="submit" className="btn btn-primary" disabled={loading}>
                                            {loading ? 'Saving...' : 'Save'}
                                        </button>
                                        {loading && (
                                            <div className="mt-3">
                                                <div className="spinner-border text-primary" role="status">
                                                    <span className="sr-only">Loading...</span>
                                                </div>
                                            </div>
                                        )}
                                        <button type="button" className="btn btn-danger ms-2" onClick={() => navigate(-1)}> Cancel </button>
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
                                                <input type="checkbox" className="form-check-input"  {...register("in_stock")} />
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
                                                <Controller
                                                    name="status"
                                                    control={control}
                                                    render={({ field }) => (
                                                        <select
                                                            {...field}
                                                            className="form-select"
                                                            value={field.value || ""}
                                                            onChange={(e) => field.onChange(e.target.value)}
                                                        >
                                                            <option value="" disabled>Select a status</option>
                                                            {statusOptions.map((option) => (
                                                                <option key={option.value} value={option.value}>
                                                                    {option.label}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    )}
                                                />
                                                {errors.status && <span className="text-danger">Status is required</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-12 col-md-12 mb-3">
                                            <div className="form-group">
                                                <label htmlFor="type">Product Type</label>
                                                <Controller
                                                    name="type"
                                                    control={control}
                                                    rules={{ required: "Product type is required" }}
                                                    render={({ field }) => (
                                                        <select
                                                            {...field}
                                                            className="form-select"
                                                            value={field.value || ""}
                                                            onChange={(e) => field.onChange(e.target.value)}
                                                        >
                                                            <option value="" disabled>Select a type</option>
                                                            {productTypeOptions.map((option) => (
                                                                <option key={option.value} value={option.value}>
                                                                    {option.label}
                                                                </option>
                                                            ))}
                                                        </select>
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
