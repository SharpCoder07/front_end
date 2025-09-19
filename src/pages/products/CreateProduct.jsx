import { useEffect, useState, useCallback, useRef } from "react";
import { useForm, Controller } from 'react-hook-form';
import ProductService from "../../services/ProductService";
import { toast } from "react-toastify";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import CategoryService from "../../services/CategoryService";
import AsyncSelect from 'react-select/async';
import UploadFile from "../../components/UploadFile";
import TagsInput from "../../components/TagsInput";
import SelectTag from "../../components/SelectTag";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { handleApiError } from '../../handlers/ValidationErrorHandler';
import debounce from 'lodash.debounce';

const CreateProduct = () => {
    const { register, handleSubmit, control, setValue, watch, formState: { errors, isSubmitting }, reset, setError } = useForm({
        defaultValues: {
            in_stock: true,
        },
    });
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [uploadedUrls, setUploadedUrls] = useState([]);
    const [tags, setTags] = useState([]);
    const [skuAvailable, setSkuAvailable] = useState(false);
    const [isChecking, setIsChecking] = useState(false);
    const { showFullSidebar } = useSidebar();
    const name = watch("name");
    const selectedProductType = watch("type") || "goods";
    const gstSearchUrl = "https://services.gst.gov.in/services/searchhsnsac";

    const productTypeOptions = [
        { value: 'goods', label: 'Goods' },
        { value: 'service', label: 'Service' }
    ]

    const statusOptions = [
        { value: 'drafted', label: 'Drafted' },
        { value: 'published', label: 'Published' }
    ]

    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
    const nameValue = watch('name');

    useEffect(() => {
        if (!nameValue) {
            setValue('sku', '');
            setSkuAvailable(false);
        }
    }, [nameValue, setValue]);

    const debouncedValidateSku = useRef(
        debounce(async (sku, currentSku) => {
            setIsChecking(true);
            try {
                const response = await ProductService.getSku(sku);
                if (response?.data?.success && currentSku === sku) {
                    const generatedSku = generateSku(sku);
                    setValue('sku', generatedSku);
                    setSkuAvailable(true);
                } else {
                    setSkuAvailable(false);
                }
            } catch (error) {
                console.error("SKU check error:", error);
                setSkuAvailable(false);
            } finally {
                setIsChecking(false);
            }
        }, 500) // delay in ms
    ).current;

    const validateSku = useCallback((sku) => {
        if (!sku) return;
        const currentSku = watch('sku');
        debouncedValidateSku(sku, currentSku);
    }, [watch]);



    function generateSku(productName) {
        const trimmedName = productName.trim().replace(/\s+/g, '-').substring(0, 44);
        const uniqueSuffix = Date.now().toString().slice(-5);
        const sku = `${trimmedName}-${uniqueSuffix}`.toUpperCase();
        return sku;
    }

    useEffect(() => {
        if (name) {
            const slug = name.toLowerCase().replace(/\s+/g, '-');
            setValue("sku", slug);
            validateSku(slug);
        }
    }, [name, setValue, validateSku]);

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
        try {
            data.image = uploadedUrls ?? '';
            const tagsText = tags.map(tag => tag.text);
            const response = await ProductService.create({ data: { ...data, tags: tagsText } });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                reset();
                setSelectedCategory(null);
                setUploadedUrls([]);
                setTags([]);
                setSkuAvailable(false);
            } else {
                console.error("Error in creating product:", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            handleApiError(error, setError);
            console.error("Error creating product:", error);
        }
    };

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <PageHeader
                        title="Create Product"
                        user={user}
                        module="product"
                        buttons={[
                            {
                                label: "Back",
                                to: "/products",
                                className: "btn btn-sm btn-primary"
                            }
                        ]}
                    />
                    <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
                        <div className="row mt-5">
                            <div className="col-12 col-xl-8">
                                <div className="card">
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-12 col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="name">Name</label>
                                                    <input type="text" {...register("name", { required: "The name field is required" })} className="form-control" placeholder="Enter product name" onBlur={e => validateSku(e.target.value)} max={45} />
                                                    {errors.name && <span className="text-danger">{errors.name.message}</span>}
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="quantity">Quantity</label>
                                                    <input type="number" {...register("quantity", {
                                                        required: "The quantity field is required",
                                                    })}
                                                        className="form-control" placeholder="Enter product quantity" min={0} />
                                                    {errors.quantity && <span className="text-danger">{errors.quantity.message}</span>}
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="sku">SKU</label>
                                                    <input type="text" {...register("sku", { required: "The sku field is required" })} className="form-control" placeholder="Enter product SKU" onBlur={e => validateSku(e.target.value)}
                                                        min={45} />
                                                    {errors.sku && <span className="text-danger">{errors.sku.message}</span>}
                                                    {isChecking && <div className="text-info">Checking SKU...</div>}
                                                    {skuAvailable ? (
                                                        <div className="text-success">Available</div>
                                                    ) : (
                                                        <div className="text-danger"></div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-6 mb-3">
                                                {selectedProductType === 'goods' && (
                                                    <div className="form-group">
                                                        <label htmlFor="identification_code">HSN Code</label>
                                                        <input
                                                            type="text"
                                                            {...register("identification_code", { required: "HSN Code is required" })}
                                                            className="form-control"
                                                            placeholder="Enter HSN code"
                                                        />
                                                        {errors.identification_code && <span className="text-danger">HSN Code is required</span>}
                                                    </div>
                                                )}
                                                {selectedProductType === 'service' && (
                                                    <div className="form-group">
                                                        <label htmlFor="identification_code">SAC Code</label>
                                                        <input
                                                            type="text"
                                                            {...register("identification_code", { required: "SAC Code is required" })}
                                                            className="form-control"
                                                            placeholder="Enter SAC code"
                                                        />
                                                        {errors.identification_code && <span className="text-danger">SAC Code is required</span>}
                                                    </div>
                                                )}
                                                <div className="mt-1 d-flex" style={{ fontSize: '12px' }}>
                                                    <span className="me-2">Check here: </span> <a href={gstSearchUrl} target="_blank" rel="noopener noreferrer">
                                                        {gstSearchUrl}
                                                    </a>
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
                                                    <TagsInput tags={tags} setTags={setTags} />
                                                </div>
                                            </div>
                                            <div className="col-12 col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="description">Description</label>
                                                    <textarea className="form-control" rows={4} placeholder="Enter product description" {...register("description")}></textarea>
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
                                        <div className="text-end">
                                            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                                {isSubmitting ? 'Creating...' : 'Create'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-xl-4">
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
                                                    <label htmlFor="type">Product Type</label>
                                                    <SelectTag
                                                        name="type"
                                                        control={control}
                                                        options={productTypeOptions}
                                                        label="type"
                                                        defaultValue={productTypeOptions[0]}
                                                        isRequired={true}
                                                    />
                                                    {errors.type && <span className="text-danger">{errors.type.message}</span>}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-12 col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="status">Status</label>
                                                    <SelectTag
                                                        name="status"
                                                        control={control}
                                                        options={statusOptions}
                                                        label="Status"
                                                        defaultValue={statusOptions[0]}
                                                        isRequired={true}
                                                    />
                                                    {errors.status && <span className="text-danger">{errors.status.message}</span>}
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
                                                        rules={{ required: "The Category field is required" }}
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
                                                    {/* <SelectTag 
                                                    name="category_id" 
                                                    control={control} 
                                                    options={categoryOptions} 
                                                    label="category"
                                                    /> */}
                                                    {errors.category_id && <span className="text-danger">{errors.category_id.message}</span>}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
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
                                                    <input type="number" {...register("display_price")} className="form-control" min={0} placeholder="Enter display price" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-12 col-md-12 mb-3">
                                                <div className="form-group">
                                                    <label htmlFor="selling_price">Selling Price</label>
                                                    <input type="number" {...register("selling_price")} className="form-control" min={0} placeholder="Enter selling price" />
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
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default CreateProduct;
