import { useState } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import CategoryService from "../../services/CategoryService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import SelectTag from "../../components/SelectTag";
import { categoryTypeOptions, statusOptionsForSelect } from "../../utils/OptionUtils";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { handleApiError } from '../../handlers/ValidationErrorHandler';

const CreateCategory = () => {
    const { register, handleSubmit, reset, control, formState: { errors, isSubmitting }, setError } = useForm({
        defaultValues: {
            type: categoryTypeOptions.find(option => option.is_default)?.value || "",
            status: statusOptionsForSelect.find(option => option.is_default)?.value || ""
        }
    });
    const navigate = useNavigate();
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
    const onSubmit = async (data) => {
        try {
            const response = await CategoryService.create({ data });
            if (response.status === 201) {
                toast.success(response?.data?.message || "Category created successfully");
                reset();
                setTimeout(() => {
                    navigate("/categories");
                }
                    , 2000);
            } else {
                toast.error(response?.data?.message || "Error in creating category");
            }
        } catch (error) {
            handleApiError(error, setError);
            console.error("Error in creating category", error);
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
                                title="Create Category"
                                user={user}
                                module="category"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/categories",
                                        className: "btn btn-sm btn-primary"
                                    }
                                ]}
                            />
                            <div className="row mt-5">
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
                                                            required: "The Category name field is required",
                                                            maxLength: {
                                                                value: 50,
                                                                message: "Category name cannot exceed 50 characters",
                                                            },
                                                        })}
                                                        placeholder="Enter category name"
                                                    />
                                                    {errors.name && (
                                                        <p className="text-danger">{errors.name.message}</p>
                                                    )}
                                                </div>

                                                <div className="mb-3">
                                                    <label className="form-label">Description</label>
                                                    <textarea
                                                        className="form-control"
                                                        {...register("description", {
                                                            maxLength: {
                                                                value: 255,
                                                                message: "Description cannot exceed 255 characters",
                                                            }
                                                        })}
                                                        rows="3"
                                                        placeholder="Enter description"
                                                    ></textarea>
                                                    {errors.description && (
                                                        <p className="text-danger">{errors.description?.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="mb-1 form-label">Type</label>
                                                    <SelectTag
                                                        name="type"
                                                        control={control}
                                                        options={categoryTypeOptions}
                                                        label="Type"
                                                        onChange={(selectedOption) => {
                                                            console.log("Selected Type:", selectedOption);
                                                        }
                                                        }
                                                        isRequired={true}
                                                    />
                                                    {errors.type && <div className="text-danger">{errors.type.message}</div>}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="mb-1 form-label">Status</label>
                                                    <SelectTag
                                                        name="status"
                                                        control={control}
                                                        options={statusOptionsForSelect}
                                                        label="Status"
                                                        onChange={(selectedOption) => {
                                                            console.log("Selected Status:", selectedOption);
                                                        }
                                                        }
                                                    />
                                                    {errors.status && <div className="text-danger">{errors.status.message}</div>}
                                                </div>
                                                <div className="text-end">
                                                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                                        {isSubmitting ? 'Creating...' : 'Create'}
                                                    </button>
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
};

export default CreateCategory;
