import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import CategoryService from "../../services/CategoryService";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import SelectTag from "../../components/SelectTag";
import { categoryTypeOptions, statusOptionsForSelect } from "../../utils/OptionUtils";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const EditCategory = () => {
    const { register, handleSubmit, reset, control, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const response = await CategoryService.get(id);
                if (response.status === 200) {
                    reset(response?.data?.data);
                } else {
                    toast.error(response?.data?.message || "Error in fetching category");
                    console.error("Error in fetching category", response);
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error in fetching category');
                console.error('Error in fetching category', error);
            }
        };
        fetchCategory();
    }, [id, reset]);

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const response = await CategoryService.update(id, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                setTimeout(() => {
                    navigate("/categories");
                }, 2000);
            } else {
                toast.error(response?.data?.message || "An error occurred in updating category");
                console.error("Error in updating category", response);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error in updating category');
            console.error('Error in updating category', error);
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
                                title="Edit Category"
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
                                                        {...register("description")}
                                                        rows="3"
                                                        placeholder="Enter description"
                                                    ></textarea>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="mb-1 form-label">Type</label>
                                                    <SelectTag
                                                        name="type"
                                                        control={control}
                                                        options={categoryTypeOptions}
                                                        label="Type"
                                                        onChange={(selectedOption) => {
                                                            if (selectedOption) {
                                                                console.log("Selected Type:", selectedOption);
                                                            }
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
                                                            if (selectedOption) {
                                                                console.log("Selected Status:", selectedOption);
                                                            }
                                                        }
                                                        }
                                                    />
                                                    {errors.status && <div className="text-danger">{errors.status.message}</div>}
                                                </div>
                                                <div className="text-end">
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

export default EditCategory;
