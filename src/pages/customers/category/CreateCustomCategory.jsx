import React, { useState, useCallback, useEffect } from 'react'
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import SelectTag from '../../../components/SelectTag';
import { useForm } from 'react-hook-form';
import { useSidebar } from '../../../contexts/SidebarContext';
import CustomCategoryService from '../../../services/CustomCategoryService';
import ModulesService from '../../../services/ModuleService';
import { toast } from 'react-toastify';
import { handleApiError } from '../../../handlers/ValidationErrorHandler';
import { Controller } from 'react-hook-form';
import Select from 'react-select';
// import CustomMobileNumberInput from '../../../components/CustomMobileNumberInput';
import MobileNumberInput from '../../../components/MobileNumberInput';

const CreateCustomerCategory = () => {
    const { register, handleSubmit, formState: { errors }, control, reset } = useForm();
    const [user, setUser] = useState(null);
    const { showFullSidebar } = useSidebar();
    const [loading, setLoading] = useState(false);
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [image, setImage] = useState(null);
    const [moduleOptions, setModuleOptions] = useState([]);

    const fetchCustomerCategoryOptions = useCallback(async (inputValue) => {
        setLoading(true);
        try {
            const res = await CustomCategoryService.list({
                search: inputValue || '',
                type: 'customer'
            });
            if (res.status === 200) {
                const data = res?.data?.data || [];
                const options = data.map(category => ({
                    label: category.name,  // or `category.title` or whatever your field is
                    value: category.id
                }));
                setCategoryOptions(options);
            }
        } catch (error) {
            console.error("Error in fetch custom category in create-custom-category:", error);
        } finally {
            setLoading(false);
        }
    }, [])

    const fetchModuleOptions = useCallback(async (inputValue) => {
        setLoading(true);
        try {
            const res = await ModulesService.list();
            if (res.status === 200) {
                const data = res?.data?.data || [];
                const options = data.map(module => ({
                    label: module.name,  // or `module.title` or whatever your field is
                    value: module.name
                }));
                setModuleOptions(options);
            }
        } catch (error) {
            console.error("Error in fetch module options in create-custom-category:", error);
        } finally {
            setLoading(false);
        }
    }, [])

    useEffect(() => {
        fetchCustomerCategoryOptions()
        fetchModuleOptions()
    }, [fetchCustomerCategoryOptions, fetchModuleOptions]);

    const handleUserData = (data) => {
        setUser(data);
    };

    const onSubmit = async (data) => {
        try {
            console.log('Form submitted with data:', data);
            const formData = new FormData();
            formData.append('name', data?.name);
            formData.append('parent_id', data?.parent_id);
            formData.append('type', data?.type?.label);

            if (data.icon && data.icon.length > 0) {
                formData.append('icon', image);
            }

            const res = await CustomCategoryService.create(formData);
            if (res.status === 201) {
                toast.success(res?.data?.message);
                reset()
            }
        } catch (error) {
            handleApiError(error)
            console.error("Error in creating custom category:", error);
        }
    };

    const handleCategoryChange = (selectedOption) => {
        const selectedValue = selectedOption ? selectedOption.value : null;
        reset({ parent_id: selectedValue });
    }

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Create Custom Category"
                                button_label1="Back"
                                link_to1="/custom-categories"
                                className1="btn btn-sm btn-primary"
                                user={user}
                                module="custom-category"
                            />
                            <div className="row">
                                <div className="col-12 col-xl-12">
                                    <div className="card">
                                        <div className="card-body">
                                            <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
                                                <div className="mb-3">
                                                    <label className="form-label">Name</label>
                                                    <input
                                                        type="text"
                                                        className={`form-control ${errors.name ? "is-invalid" : ""
                                                            }`}
                                                        {...register("name", {
                                                            required: "Name is required",
                                                            maxLength: {
                                                                value: 50,
                                                                message: "Name cannot exceed 50 characters",
                                                            },
                                                        })}
                                                        placeholder="Enter name"
                                                    />
                                                    {errors.name && (
                                                        <p className="text-danger">{errors.name.message}</p>
                                                    )}
                                                </div>

                                                <div className="mb-3">
                                                    <label htmlFor="icon" className="form-label">Icon</label>
                                                    <input
                                                        type="file"
                                                        className={`form-control ${errors.icon ? "is-invalid" : ""
                                                            }`}
                                                        {...register("icon")}
                                                        accept="image/*"
                                                        onChange={(e) => {
                                                            setImage(e.target.files[0]);
                                                        }}
                                                    />
                                                    {errors.icon && (
                                                        <p className="text-danger">{errors.icon.message}</p>
                                                    )}
                                                </div>

                                                <div className="mb-3">
                                                    <label className="mb-1 form-label">Type</label>
                                                    <Controller
                                                        name="type"
                                                        control={control}
                                                        rules={{ required: 'Type is required.' }}
                                                        render={({ field }) => (
                                                            <Select
                                                                {...field}
                                                                options={moduleOptions}
                                                                classNamePrefix="react-select"
                                                                className={`react-select-container ${errors.type ? 'is-invalid' : ''}`}
                                                                isClearable
                                                                isSearchable
                                                                value={field?.value || null}
                                                                onChange={selectedOption => field.onChange(selectedOption)}
                                                                placeholder="Select"
                                                            />
                                                        )}
                                                    />
                                                    {errors.type && <div className="text-danger">{errors.type.message}</div>}
                                                </div>

                                                <div className="mb-3">
                                                    <label className="mb-1 form-label">Parent Category</label>
                                                    <SelectTag
                                                        name="parent_id"
                                                        control={control}
                                                        options={categoryOptions}
                                                        label="category"
                                                        onChange={handleCategoryChange}
                                                        isRequired={false}

                                                    />
                                                    {errors.parent_id && <div className="text-danger">{errors.parent_id.message}</div>}
                                                </div>

                                                <div className="mb-3">
                                                    <label className="form-label">Phone</label>
                                                    <MobileNumberInput
                                                        control={control}
                                                        name="phone"
                                                        placeholder="Enter description"
                                                    />
                                                    {errors.description && (
                                                        <p className="text-danger">{errors.description.message}</p>
                                                    )}
                                                </div>

                                                <div className="text-end">
                                                    <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
                                                        {loading ? 'Creating...' : 'Create'}
                                                    </button>
                                                    {loading && (
                                                        <div className="mt-3">
                                                            <div className="spinner-border text-primary" role="status">
                                                                <span className="sr-only">Loading...</span>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default CreateCustomerCategory