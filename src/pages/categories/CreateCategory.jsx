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

const CreateCategory = () => {
    const { register, handleSubmit, reset, control, formState: { errors } } = useForm({
        defaultValues: {
            type: categoryTypeOptions.find(option => option.is_default)?.value || "",
            status: statusOptionsForSelect.find(option => option.is_default)?.value || ""
        }
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
    const onSubmit = async (data) => {
        setLoading(true);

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
            toast.error(error?.response?.data.message || error?.message || "Error in creating category");
            console.error("Error in creating category", error);
        } finally {
            setLoading(false);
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
                                                            required: "Category name is required",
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
                                                    <button type="submit" className="btn btn-primary" disabled={loading}>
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
};

export default CreateCategory;
