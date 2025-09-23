import { useState } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import GroupService from "../../services/GroupService";
import { toast } from "react-toastify";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { handleApiError } from '../../handlers/ValidationErrorHandler';

const CreateGroup = () => {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting }, setError } = useForm();
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
    const onSubmit = async (data) => {
        try {
            const response = await GroupService.create({ data });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                reset();
            } else {
                console.error("Error in creating group", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            handleApiError(error, setError);
            console.error("Error in creating group", error);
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
                                title="Create Group"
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
                                                                value: 100,
                                                                message: "Group label cannot exceed 100 characters",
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
                                                            required: "The Group name field is required",
                                                            maxLength: {
                                                                value: 100,
                                                                message: "Group name cannot exceed 100 characters",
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
                                                        {...register("description", {
                                                            maxLength: {
                                                                value: 255,
                                                                message: "Description cannot exceed 255 characters",
                                                            },
                                                        })}
                                                        rows="3"
                                                        placeholder="Enter description"
                                                    ></textarea>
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

export default CreateGroup;
