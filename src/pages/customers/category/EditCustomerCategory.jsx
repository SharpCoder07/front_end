import React, { useEffect, useState, useCallback } from 'react'
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import SelectTag from '../../../components/SelectTag';
import { categoryStatusOptions } from '../../../utils/OptionUtils';
import { useSidebar } from '../../../contexts/SidebarContext';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import CustomerCategoryService from '../../../services/CustomerCategoryService';
import { toast } from 'react-toastify';

const EditCustomerCategory = () => {
    const { register, handleSubmit, formState: { errors }, control, reset } = useForm();
    const [user, setUser] = useState(null);
    const { showFullSidebar } = useSidebar();
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const [categoryOptions, setCategoryOptions] = useState([]);

    const fetchCustomerCategory = useCallback(async (id) => {
        setLoading(true);
        try {
            const res = await CustomerCategoryService.get(id);
            if (res.status === 200) {
                setLoading(false);
                const { parent, ...filteredData } = res?.data?.data || [];
                reset(filteredData);
            }
        } catch (error) {
            setLoading(false);
            console.error("Error in fetch customer category in view-customer-category:", error);
        }
    }, [reset])

    const fetchCustomerCategoryOptions = useCallback(async () => {
        setLoading(true);
        try {
            const res = await CustomerCategoryService.list();
            if (res.status === 200) {
                const data = res?.data?.data || [];
                const options = data.map(category => ({
                    label: category.name,  // or `category.title` or whatever your field is
                    value: category.id
                }));
                setCategoryOptions(options);
            }
        } catch (error) {
            console.error("Error in fetch customer category in view-customer-category:", error);
        } finally {
            setLoading(false);
        }
    }, [])
    useEffect(() => {
        if (id) {
            fetchCustomerCategory(id);
        }
        fetchCustomerCategoryOptions()
    }, [fetchCustomerCategory, id, fetchCustomerCategoryOptions]);
    const handleUserData = (data) => {
        setUser(data);
    };

    const onSubmit = async(data) => {
       try {
        const res = await CustomerCategoryService.update(id, {data});
        if (res.status === 200) {
            toast.success(res?.data?.message);
        }
       } catch (error) {
        console.error("Error in updating customer category:", error);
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
                                title="Edit Customer Category"
                                button_label1="Back"
                                link_to1="/customer-categories"
                                className1="btn btn-sm btn-primary"
                                user={user}
                                module="customer-category"
                            />
                            <div className="row">
                                <div className="col-12 col-xl-12">
                                    <div className="card">
                                        <div className="card-body">
                                            <form onSubmit={handleSubmit(onSubmit)}>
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
                                                    <label className="mb-1 form-label">Category</label>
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
                                                        options={categoryStatusOptions}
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