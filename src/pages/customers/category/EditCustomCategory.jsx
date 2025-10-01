import React, { useEffect, useState, useCallback } from 'react'
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import SelectTag from '../../../components/SelectTag';
import {activeInactiveStatusOptions} from '../../../utils/OptionUtils';
import { useSidebar } from '../../../contexts/SidebarContext';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import CustomCategoryService from '../../../services/CustomCategoryService';
import { toast } from 'react-toastify';
import { handleApiError } from '../../../handlers/ValidationErrorHandler';
import { Controller } from 'react-hook-form';
import Select from 'react-select';
import ModulesService from '../../../services/ModuleService';



const EditCustomerCategory = () => {
    const { register, handleSubmit, formState: { errors }, control, reset } = useForm();
    const [user, setUser] = useState(null);
    const { showFullSidebar } = useSidebar();
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [image, setImage] = useState(null);
    const [icon, setIcon] = useState(null);
    const [moduleOptions, setModuleOptions] = useState([]);


    const fetchCustomerCategory = useCallback(async (id) => {
        setLoading(true);
        try {
            const res = await CustomCategoryService.get(id);
            if (res.status === 200) {
                setLoading(false);
                const data = res?.data?.data || [];
                const { parent, ...filteredData } = data;
                if (data.type) {
                    filteredData.type = {
                        label: data.type,
                        value: data.type
                    }
                }
                reset(filteredData);
                setIcon(res?.data?.data?.icon);
            }
        } catch (error) {
            setLoading(false);
            console.error("Error in fetch custom category in view-custom-category:", error);
        }
    }, [reset])

    const fetchCustomerCategoryOptions = useCallback(async () => {
        setLoading(true);
        try {
            const res = await CustomCategoryService.list({
                search: '',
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
            console.error("Error in fetch custom category in view-custom-category:", error);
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
        if (id) {
            fetchCustomerCategory(id);
            fetchModuleOptions();
        }
        fetchCustomerCategoryOptions()
    }, [fetchCustomerCategory, id, fetchCustomerCategoryOptions, fetchModuleOptions]);
    const handleUserData = (data) => {
        setUser(data);
    };

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();
            formData.append('name', data.name);
            formData.append('parent_id', data.parent_id);
            formData.append('type', data?.type?.label);

            if (data.icon && data.icon.length > 0) {
                formData.append('icon', image);
            }
            const res = await CustomCategoryService.update(id, formData);
            if (res.status === 200) {
                const resData = res?.data?.data;
                if (resData.type) {
                    resData.type = {
                        label: resData.type,
                        value: resData.type
                    }
                }
                reset(resData);
                setIcon(res?.data?.data?.icon);
                toast.success(res?.data?.message);
            }
        } catch (error) {
            handleApiError(error);
            console.error("Error in updating custom category:", error);
        }
    };
    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Edit Custom Category"
                                user={user}
                                module="custom-category"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/custom-categories",
                                        className: "btn btn-sm btn-primary"
                                    }
                                ]}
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
                                                        className={`form-control ${errors.name ? "is-invalid" : ""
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
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        {icon ? (
                                                            <img
                                                                src={`${process.env.REACT_APP_IMAGE_URL}/${icon}`}
                                                                alt={icon}
                                                                style={{
                                                                    width: 40,
                                                                    height: 40,
                                                                    borderRadius: '50%',
                                                                    objectFit: 'cover'
                                                                }}
                                                            />
                                                        ) : (
                                                            <img
                                                                src={`/assets/img/no-picture-available.jpg`}
                                                                alt="Default"
                                                                style={{
                                                                    width: 40,
                                                                    height: 40,
                                                                    borderRadius: '50%',
                                                                    objectFit: 'cover'
                                                                }}
                                                            />
                                                        )
                                                        }
                                                    </div>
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
                                                    />
                                                    {errors.parent_id && <div className="text-danger">{errors.parent_id.message}</div>}
                                                </div>

                                                <div className="mb-3">
                                                    <label className="mb-1 form-label">Status</label>
                                                    <SelectTag
                                                        name="status"
                                                        control={control}
                                                        options={activeInactiveStatusOptions}
                                                        label="category"
                                                        onChange={(selectedOption) => {
                                                            console.log("Selected Status:", selectedOption);
                                                        }
                                                        }
                                                    />
                                                    {errors.status && <div className="text-danger">{errors.status.message}</div>}
                                                </div>

                                                <div className="text-end">
                                                    <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
                                                        {loading ? 'Saving...' : 'Save'}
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
    )
}

export default EditCustomerCategory