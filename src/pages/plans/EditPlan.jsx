import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import PlanService from "../../services/PlanService";
import GroupService from "../../services/GroupService";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import GroupChecklist from "../../components/GroupChecklist";
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const EditPlan = () => {
    const { register, handleSubmit, reset, formState: { errors }, control } = useForm();
    const [loading, setLoading] = useState(false);
    const [groupChecklist, setGroupChecklist] = useState([]);
    const [isBillingCycle, setIsBillingCycle] = useState(false);
    const { showFullSidebar } = useSidebar();
    const [user, setUser] = useState({});
    const handleUserData = (user) => {
        setUser(user);
    }

    const { id } = useParams();
    useEffect(() => {
        const fetchGroupsWithChecklists = async () => {
            try {
                const response = await GroupService.checklist();
                if (response.status === 200) {
                    setGroupChecklist(response?.data?.data);
                } else {
                    console.error("Error in fetching groups", response);
                    toast.error(response?.data?.message);
                }
            } catch (error) {
                console.error("Error in fetching groups", error);
                toast.error(error?.message || "An error occurred");
            }
        };
        fetchGroupsWithChecklists();
    }, []);
    const onSubmit = async (data) => {
        setLoading(true);
        const selectedChecklistIds = [];
        data.checklists.forEach(group => {
            group.checklists.forEach(checklist => {
                if (checklist.isChecked) {
                    selectedChecklistIds.push(checklist.id);
                }
            });
        });
        data.checklists = selectedChecklistIds;
        try {
            const response = await PlanService.update(id, { data });
            if (response.status === 200) {
                toast.success(response?.data?.message);
                const planData = response?.data?.data;
                const checklists = handleChecklistData(planData.checklists);
                reset({
                    label: planData.label,
                    name: planData.name,
                    price: planData.price,
                    status: planData.status,
                    level: planData.level,
                    duration: planData.duration,
                    no_of_tickets: planData.no_of_tickets,
                    description: planData.description,
                    checklists: checklists,
                });
            } else {
                console.error("Error in updating plan", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            console.error("Error in updating plan", error);
            toast.error(error?.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };
    const handleChecklistData = useCallback((checklists) => {
        const selectedChecklistIds = checklists.map(checklist => checklist.id);
        const updatedGroups = groupChecklist.map(group => {
            return {
                ...group,
                checklists: group.checklists.map(checklist => {
                    return {
                        ...checklist,
                        isChecked: selectedChecklistIds.includes(checklist.id),
                    };
                }),
            };
        });
        return updatedGroups;
    }, [groupChecklist]);

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const response = await PlanService.get(id);
                if (response.status === 200) {
                    const planData = response?.data?.data;
                    setIsBillingCycle(planData.is_billing_cycle);
                    const checklists = handleChecklistData(planData.checklists);
                    reset({
                        label: planData.label,
                        name: planData.name,
                        price: planData.price,
                        status: planData.status,
                        level: planData.level,
                        duration: planData.duration,
                        no_of_tickets: planData.no_of_tickets,
                        description: planData.description,
                        checklists: checklists,
                    });
                } else {
                    console.error("Error in fetching plan", response);
                    toast.error(response?.data?.message);
                }
            } catch (error) {
                console.error("Error in fetching plan", error);
                toast.error(error?.message || "An error occurred");
            }
        }

        fetchPlan();
    }, [groupChecklist, id, reset, handleChecklistData]);


    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <PageHeader
                                title="Edit Plan"
                                user={user}
                                module="plans"
                                buttons={[
                                    {
                                        label: "Back",
                                        to: "/plans",
                                        className: "btn btn-sm btn-primary"
                                    }
                                ]}
                            />
                            <div className="row mt-5">
                                <div className="col-12 col-xl-12">
                                    <div className="card">
                                        <div className="card-body">
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                <div className="row">
                                                    {/* Label */}
                                                    <div className="col-12 col-md-6 mb-3">
                                                        <label className="form-label">Label</label>
                                                        <input
                                                            type="text"
                                                            className={`form-control ${errors.label ? "is-invalid" : ""}`}
                                                            {...register("label", {
                                                                maxLength: {
                                                                    value: 100,
                                                                    message: "Plan label cannot exceed 100 characters",
                                                                },
                                                            })}
                                                            placeholder="Enter label"
                                                        />
                                                        {errors.label && (
                                                            <p className="text-danger">{errors.label.message}</p>
                                                        )}
                                                    </div>
                                                    {/* Name */}
                                                    <div className="col-12 col-md-6 mb-3">
                                                        <label className="form-label">Name</label>
                                                        <input
                                                            type="text"
                                                            className={`form-control ${errors.name ? "is-invalid" : ""}`}
                                                            {...register("name", {
                                                                required: "Plan name is required",
                                                                maxLength: {
                                                                    value: 60,
                                                                    message: "Plan name cannot exceed 60 characters",
                                                                },
                                                            })}
                                                            placeholder="Enter Plan name"
                                                        />
                                                        {errors.name && (
                                                            <p className="text-danger">{errors.name.message}</p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-12 col-md-6 mb-3">
                                                        <div className="d-flex align-items-center pt-2">
                                                            <label className="form-label">Is Billing Cycle</label>
                                                            <div className="w-25 d-flex justify-content-end">
                                                                <div className="form-check form-switch me-n3">
                                                                    <input type="checkbox" className="form-check-input"  {...register("is_billing_cycle")} checked={isBillingCycle} onChange={(e) => setIsBillingCycle(e.target.checked)} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {isBillingCycle && (
                                                    <div className="row">
                                                        {/* Price */}
                                                        <div className="col-12 col-md-6 mb-3">
                                                            <label className="form-label">Price</label>
                                                            <input
                                                                type="number"
                                                                className={`form-control ${errors.price ? "is-invalid" : ""}`}
                                                                {...register("price", {
                                                                    required: isBillingCycle ? "Price is required" : false,
                                                                    maxLength: {
                                                                        value: 20,
                                                                        message: "Plan price cannot exceed 20 characters",
                                                                    },
                                                                })}
                                                                min={0}
                                                                placeholder="Enter price"
                                                            />
                                                            {errors.price && <p className="text-danger">{errors.price.message}</p>}
                                                        </div>
                                                        {/* Duration */}
                                                        <div className="col-12 col-md-6 mb-3">
                                                            <label className="form-label">Duration</label>
                                                            <select
                                                                className={`form-select ${errors.duration ? "is-invalid" : ""}`}
                                                                {...register("duration", {
                                                                    required: isBillingCycle ? "Duration is required" : false,
                                                                })}
                                                            >
                                                                <option value="">Select Duration</option>
                                                                <option value="monthly">Monthly</option>
                                                                <option value="3 monthly">3 Monthly</option>
                                                                <option value="6 monthly">6 Monthly</option>
                                                                <option value="yearly">Yearly</option>
                                                            </select>
                                                            {errors.duration && <p className="text-danger">{errors.duration.message}</p>}
                                                        </div>
                                                    </div>
                                                )}
                                                <div className="row">
                                                    <div className="col-12 col-md-6 mb-3">
                                                        <label className="form-label">Level</label>
                                                        <select
                                                            className={`form-select ${errors.level ? "is-invalid" : ""}`}
                                                            defaultValue="0"
                                                            {...register("level")}
                                                        >
                                                            <option value="0">Select Level</option>
                                                            <option value="1">1</option>
                                                            <option value="2">2</option>
                                                            <option value="3">3</option>
                                                        </select>
                                                        {errors.level && (
                                                            <p className="text-danger">{errors.level.message}</p>
                                                        )}
                                                    </div>
                                                    <div className="col-12 col-md-6 mb-3">
                                                        <label className="form-label">Status</label>
                                                        <select
                                                            className={`form-select ${errors.status ? "is-invalid" : ""}`}
                                                            {...register("status")}
                                                        >
                                                            <option value="">Select Status</option>
                                                            <option value="active">Active</option>
                                                            <option value="inactive">Inactive</option>
                                                        </select>
                                                        {errors.status && (
                                                            <p className="text-danger">{errors.status.message}</p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col-12 col-md-6 mb-3">
                                                    <label className="form-label">No. of Tickets</label>
                                                    <input
                                                        id="no_of_tickets"
                                                        type="text"
                                                        className={`form-control ${errors.no_of_tickets ? "is-invalid" : ""}`}
                                                        {...register("no_of_tickets", {
                                                            required: "No. of tickets are required",
                                                        })}
                                                        placeholder="Enter no. of tickets"
                                                    />
                                                    {errors.no_of_tickets && (
                                                        <p className="text-danger">{errors.no_of_tickets.message}</p>
                                                    )}
                                                </div>
                                                <div className="row">
                                                    {/* Description */}
                                                    <div className="col-12 mb-3">
                                                        <label className="form-label">Description</label>
                                                        <textarea
                                                            className={`form-control ${errors.description ? "is-invalid" : ""}`}
                                                            {...register("description", {
                                                                maxLength: {
                                                                    value: 255,
                                                                    message: "Description cannot exceed 255 characters",
                                                                },
                                                            })}
                                                            rows="2"
                                                            placeholder="Enter description"
                                                        ></textarea>
                                                    </div>
                                                </div>
                                                <hr />
                                                <div className="row">
                                                    <GroupChecklist control={control} data={groupChecklist} register={register} />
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

export default EditPlan;
