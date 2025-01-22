import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import AppSidebar from "../../components/AppSidebar";
import PageHeader from "../../components/PageHeader";
import CheckListService from "../../services/CheckListService";
import GroupService from "../../services/GroupService";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

// const EditCheckList = () => {
//     const { register, handleSubmit, reset, formState: { errors } } = useForm();
//     const navigate = useNavigate();
//     const [loading, setLoading] = useState(false);
//     const { id } = useParams();
//     const [groups, setGroups] = useState([]);

//     const fetchGroups = async () => {
//         setLoading(true);
//         try {
//             const response = await GroupService.list();
//             if (response.status === 200) {
//                 setGroups(response?.data?.data);
//             } else {
//                 console.error("Error in fetching checklists", response);
//                 toast.error(response?.data?.message);
//             }
//         } catch (error) {
//             console.error("Error in fetching checklists", error);
//             toast.error(error?.message || "An error occurred");
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         const fetchCheckList = async () => {
//             try {
//                 const response = await CheckListService.get(id);
//                 if (response.status === 200) {
//                     reset(response?.data?.data);
//                 } else {
//                     console.error("Error in fetching checklist", response);
//                     toast.error(response?.data?.message);
//                 }
//             } catch (error) {
//                 console.error("Error in fetching checklist", error);
//                 toast.error(error?.message || "An error occurred");
//             }
//         };
//         fetchCheckList();
//         fetchGroups();
//     }, [id, reset]);

//     const onSubmit = async (data) => {
//         setLoading(true);

//         try {
//             const response = await CheckListService.update(id, { data });
//             if (response.status === 200) {
//                 reset(response?.data?.data);
//                 toast.success(response?.data?.message);
//             } else {
//                 console.error("Error in updating checklist", response);
//                 toast.error(response?.data?.message);
//             }
//         } catch (error) {
//             console.error("Error in updating checklist", error);
//             toast.error(error?.message || "An error occurred");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <>
//             <AppSidebar />
//             <div className="main-content">
//                 <AppHeader
//                     title="Update CheckList"
//                     button_label="Update CheckList"
//                     link_to="update"
//                 />
//                 <div className="container-fluid">
//                     <div className="row justify-content-center">
//                         <div className="col-12">
//                             <PageHeader
//                                 title="Update CheckList"
//                                 button_label1="Back"
//                                 link_to1="/checklists"
//                                 button_disabled=""
//                             />
//                             <div className="row mt-5">
//                                 <div className="col-12 col-xl-12">
//                                     <div className="card">
//                                         <div className="card-body">
//                                             <form onSubmit={handleSubmit(onSubmit)}>
//                                             <div className="mb-3">
//                                                     <label className="form-label">Group</label>
//                                                     <select
//                                                         className={`form-select ${errors.group_id ? "is-invalid" : ""}`}
//                                                         {...register("group_id", { required: "Group is required" })}
//                                                     >
//                                                         <option value="" selected disabled>Select Group</option>
//                                                         {groups.map((group) => (
//                                                             <option key={group.id} value={group.id}>
//                                                                 {group.name}
//                                                             </option>
//                                                         ))}
//                                                     </select>
//                                                     {errors.label && (
//                                                         <p className="text-danger">{errors.group_id.message}</p>
//                                                     )}
//                                                 </div>
//                                                 <div className="mb-3">
//                                                     <label className="form-label">Label</label>
//                                                     <input
//                                                         type="text"
//                                                         className={`form-control ${errors.label ? "is-invalid" : ""
//                                                             }`}
//                                                         {...register("label", {
//                                                             maxLength: {
//                                                                 value: 20,
//                                                                 message: "Checklist label cannot exceed 20 characters",
//                                                             },
//                                                         })}
//                                                         placeholder="Enter label"
//                                                     />
//                                                     {errors.label && (
//                                                         <p className="text-danger">{errors.label.message}</p>
//                                                     )}
//                                                 </div>
//                                                 <div className="mb-3">
//                                                     <label className="form-label">Name</label>
//                                                     <input
//                                                         type="text"
//                                                         className={`form-control ${errors.name ? "is-invalid" : ""
//                                                             }`}
//                                                         {...register("name", {
//                                                             required: "CheckList is required",
//                                                             maxLength: {
//                                                                 value: 50,
//                                                                 message: "CheckList cannot exceed 50 characters",
//                                                             },
//                                                         })}
//                                                         placeholder="Enter category name"
//                                                     />
//                                                     {errors.name && (
//                                                         <p className="text-danger">{errors.name.message}</p>
//                                                     )}
//                                                 </div>

//                                                 <div className="mb-3">
//                                                     <label className="form-label">Description</label>
//                                                     <textarea
//                                                         className="form-control"
//                                                         {...register("description")}
//                                                         rows="3"
//                                                         placeholder="Enter description"
//                                                     ></textarea>
//                                                 </div>
//                                                 <button type="submit" className="btn btn-primary" disabled={loading}>
//                                                     {loading ? 'Updating...' : 'Update'}
//                                                 </button>
//                                                 {loading && (
//                                                     <div className="mt-3">
//                                                         <div className="spinner-border text-primary" role="status">
//                                                             <span className="sr-only">Loading...</span>
//                                                         </div>
//                                                     </div>
//                                                 )}
//                                                 <button
//                                                     type="button"
//                                                     className="btn btn-danger ms-2"
//                                                     onClick={() => navigate(-1)}
//                                                 >
//                                                     Cancel
//                                                 </button>
//                                             </form>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//             <ToastContainer />
//         </>
//     );
// };

// export default EditCheckList;

const EditCheckList = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const [groups, setGroups] = useState([]);

    const fetchGroups = async () => {
        setLoading(true);
        try {
            const response = await GroupService.list();
            if (response.status === 200) {
                setGroups(response?.data?.data);
            } else {
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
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
                    toast.error(response?.data?.message);
                }
            } catch (error) {
                toast.error(error?.message || "An error occurred");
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
                toast.error(response?.data?.message);
            }
        } catch (error) {
            toast.error(error?.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader
                    title="Edit CheckList"
                    button_label="Edit CheckList"
                    link_to="edit"
                />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Edit CheckList"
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
                                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                                    {loading ? 'Updating...' : 'Update'}
                                                </button>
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

export default EditCheckList;
