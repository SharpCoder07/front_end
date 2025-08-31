import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import CheckListService from "../../services/CheckListService";
import GroupService from "../../services/GroupService";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const EditCheckList = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const [groups, setGroups] = useState([]);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }
    const fetchGroups = async () => {
        setLoading(true);
        try {
            const response = await GroupService.list();
            if (response.status === 200) {
                setGroups(response?.data?.data);
            } else {
                toast.error(response?.data?.message || "An error occurred fetching groups");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while fetching groups');
            console.error('Error fetching groups', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const fetchCheckList = async () => {
            try {
                const response = await CheckListService.get(id);
                if (response.status === 200) {
                    reset(response?.data?.data);
                } else {
                    toast.error(response?.data?.message || "An error occurred fetching checklists");
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Error while fetching checklists');
                console.error('Error fetching checklists', error);
            }
        };

        fetchCheckList();
        fetchGroups();
    }, [id, reset]);

    const onSubmit = async (data) => {
        setLoading(true);

        try {
            const response = await CheckListService.update(id, { data });
            if (response.status === 200) {
                reset(response?.data?.data);
                toast.success(response?.data?.message);
            } else {
                toast.error(response?.data?.message || "An error occurred updating checklists");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || 'Error while updating checklists');
            console.error('Error updating checklists', error);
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
                                title="Edit CheckList"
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
                                                        {...register("group_id", { required: "Group is required" })}
                                                    >
                                                        <option value="" disabled>
                                                            Select Group
                                                        </option>
                                                        {groups.map((group) => (
                                                            <option key={group.id} value={group.id}>
                                                                {group.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {errors.group_id && (
                                                        <p className="text-danger">{errors.group_id.message}</p>
                                                    )}
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Label</label>
                                                    <input
                                                        type="text"
                                                        className={`form-control ${errors.label ? "is-invalid" : ""}`}
                                                        {...register("label", {
                                                            maxLength: {
                                                                value: 100,
                                                                message: "Checklist label cannot exceed 100 characters",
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
                                                        className={`form-control ${errors.name ? "is-invalid" : ""}`}
                                                        {...register("name", {
                                                            required: "CheckList name is required",
                                                            maxLength: {
                                                                value: 100,
                                                                message: "CheckList name cannot exceed 100 characters",
                                                            },
                                                        })}
                                                        placeholder="Enter name"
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
                                                <div className="mb-3">
                                                    <label className="form-label">Status</label>
                                                    <select
                                                        className="form-select"
                                                        {...register("status", { required: "Status is required" })}
                                                    >
                                                        <option value="" disabled>Select Status</option>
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

export default EditCheckList;
