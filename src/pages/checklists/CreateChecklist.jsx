import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import GroupService from "../../services/GroupService";
import CheckListService from "../../services/CheckListService";
import { toast } from "react-toastify";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { handleApiError } from '../../handlers/ValidationErrorHandler';

const CreateChecklist = () => {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting }, setError } = useForm();
    const [groups, setGroups] = useState([]);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    const fetchGroups = async () => {
        try {
            const response = await GroupService.list();
            if (response.status === 200) {
                setGroups(response?.data?.data);
            } else {
                toast.error(response?.data?.message || "Error in fetching checklists");
                console.error("Error in fetching checklists", response);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error in fetching checklists');
            console.error('Error in fetching checklists', error);
        }
    };

    const onSubmit = async (data) => {
        try {
            const response = await CheckListService.create({ data });
            if (response.status === 201) {
                toast.success(response?.data?.message || "Checklist created successfully");
                reset();
            } else {
                toast.error(response?.data?.message || "Error in creating checklist");
                console.error("Error in creating checklist", response);
            }
        } catch (error) {
            handleApiError(error, setError);
            console.error('Error in creating checklist', error);
        }
    };

    useEffect(() => {
        fetchGroups();
    }, []);
    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Create CheckList"
                                user={user}
                                module="checklists"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/checklists",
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
                                                    <label className="form-label">Group</label>
                                                    <select
                                                        className={`form-select ${errors.group_id ? "is-invalid" : ""}`}
                                                        {...register("group_id", { required: "The Group field is required" })}
                                                    >
                                                        <option value="">Select Group</option>
                                                        {groups.map((group) => (
                                                            <option key={group.id} value={group.id}>
                                                                {group.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {errors.group_id && (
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
                                                            required: "The Checklist name field is required",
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
                                                <div className="text-end">
                                                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                                        {isSubmitting ? 'Saving...' : 'Save'}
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

export default CreateChecklist;
