import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import GroupService from "../../services/GroupService";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const EditGroup = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    useEffect(() => {
        const fetchGroup = async () => {
            try {
                const response = await GroupService.get(id);
                if (response.status === 200) {
                    reset(response?.data?.data);
                } else {
                    console.error("Error in fetching group", response);
                    toast.error(response?.data?.message);
                }
            } catch (error) {
                console.error("Error in fetching group", error);
                toast.error(error?.message || "An error occurred");
            }
        };
        fetchGroup();
    }, [id, reset]);

    const onSubmit = async (data) => {
        setLoading(true);

        try {
            const response = await GroupService.update(id, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                reset(response?.data?.data);
            } else {
                console.error("Error in creating group", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            console.error("Error in creating group", error);
            toast.error(error?.message || "An error occurred");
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
                                title="Edit Group"
                                user={user}
                                module="groups"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/groups",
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
                                                    <label className="form-label">Label</label>
                                                    <input
                                                        type="text"
                                                        className={`form-control ${errors.label ? "is-invalid" : ""
                                                            }`}
                                                        {...register("label", {
                                                            maxLength: {
                                                                value: 20,
                                                                message: "Group label cannot exceed 20 characters",
                                                            },
                                                        })}
                                                        placeholder="Enter label"
                                                    />
                                                    {errors.label && (
                                                        <p className="text-danger">{errors.label.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Name</label>
                                                    <input
                                                        type="text"
                                                        className={`form-control ${errors.name ? "is-invalid" : ""
                                                            }`}
                                                        {...register("name", {
                                                            required: "Group name is required",
                                                            maxLength: {
                                                                value: 50,
                                                                message: "Group name cannot exceed 50 characters",
                                                            },
                                                        })}
                                                        placeholder="Enter group name"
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
                                                    <label className="form-label">Status</label>
                                                    <select
                                                        className="form-select"
                                                        {...register("status", { required: "Status is required" })}
                                                    >
                                                        <option value="">-- Select Status --</option>
                                                        <option value="active">Active</option>
                                                        <option value="inactive">Inactive</option>
                                                    </select>
                                                    {errors.status && (
                                                        <p className="text-danger">{errors.status.message}</p>
                                                    )}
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

export default EditGroup;
