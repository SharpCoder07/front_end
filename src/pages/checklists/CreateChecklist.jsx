import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import AppSidebar from "../../components/AppSidebar";
import PageHeader from "../../components/PageHeader";
import GroupService from "../../services/GroupService";
import CheckListService from "../../services/CheckListService";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CreateChecklist = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchGroups = async () => {
        setLoading(true);
        try {
            const response = await GroupService.list();
            if (response.status === 200) {
                setGroups(response?.data?.data);
            } else {
                console.error("Error in fetching checklists", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            console.error("Error in fetching checklists", error);
            toast.error(error?.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const response = await CheckListService.create({ data });
            if (response.status === 201) {
                toast.success(response?.data?.message);
                reset();
            } else {
                console.error("Error in creating checklist", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            console.error("Error in creating checklist", error);
            toast.error(error?.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGroups();
    }, []);
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader
                    title="Create CheckList"
                    button_label="Create CheckList"
                    link_to="create"
                />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Create CheckList"
                                button_label1="Back"
                                link_to1="/checklists"
                                button_disabled=""
                            />
                            <div className="row mt-5">
                                <div className="col-12 col-xl-12">
                                    <div className="card">
                                        <div className="card-body">
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                            <div className="mb-3">
                                                    <label className="form-label">Group</label>
                                                    <select
                                                        className={`form-select ${errors.group_id ? "is-invalid" : ""}`}
                                                        {...register("group_id", { required: "Group is required" })}
                                                    >
                                                        <option value="">Select Group</option>
                                                        {groups.map((group) => (
                                                            <option key={group.id} value={group.id}>
                                                                {group.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {errors.label && (
                                                        <p className="text-danger">{errors?.group_id.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Label</label>
                                                    <input
                                                        type="text"
                                                        className={`form-control ${errors.label ? "is-invalid" : ""
                                                            }`}
                                                        {...register("label", {
                                                            maxLength: {
                                                                value: 100,
                                                                message: "Checklist label cannot exceed 100 characters",
                                                            },
                                                        })}
                                                        placeholder="Enter label"
                                                    />
                                                    {errors.label && (
                                                        <p className="text-danger">{errors?.label.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Name</label>
                                                    <input
                                                        type="text"
                                                        className={`form-control ${errors.name ? "is-invalid" : ""
                                                            }`}
                                                        {...register("name", {
                                                            required: "Checklist is required",
                                                            maxLength: {
                                                                value: 100,
                                                                message: "Checklist cannot exceed 100 characters",
                                                            },
                                                        })}
                                                        placeholder="Enter Checklist name"
                                                    />
                                                    {errors.name && (
                                                        <p className="text-danger">{errors?.name.message}</p>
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
                                                <button
                                                    type="button"
                                                    className="btn btn-danger ms-2"
                                                    onClick={() => navigate(-1)}
                                                >
                                                    Cancel
                                                </button>
                                            </form>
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

export default CreateChecklist;
