import React, { useState, useEffect } from "react";
import PlanService from "../../../services/PlanService";
import { toast } from "react-toastify";

const Subscription = (props) => {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [validities, setValidities] = useState({}); // Store validity for each plan

    const validityOptions = ["Monthly", "3-Monthly", "Yearly"];

    const fetchPlansWithGroupsAndChecklists = async () => {
        setLoading(true);
        try {
            const response = await PlanService.subscriptionPlan();
            if (response.status === 200) {
                setPlans(response?.data?.data);

                // Initialize validities state for all plans
                const initialValidities = {};
                response?.data?.data.forEach((plan) => {
                    initialValidities[plan.id] = "Monthly";
                });
                setValidities(initialValidities);
            } else {
                console.error("Error in fetching plans", response);
                toast.error(response?.data?.message);
            }
        } catch (error) {
            console.error("Error in fetching plans", error);
            toast.error(error?.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPlansWithGroupsAndChecklists();
    }, []);

    const handlePlanSelection = (planId) => {
        setSelectedPlan(planId);
        toast.success(
            `Plan ${planId} selected with ${validities[planId]} validity`
        );
    };

    const handleValidityChange = (planId, value) => {
        setValidities((prevValidities) => ({
            ...prevValidities,
            [planId]: value,
        }));
    };

    return (
        <div className="tab-content">
            <div
                className="tab-pane fade show active"
                id="subscriptionListPane"
                role="tabpanel"
                aria-labelledby="subscriptionListTab"
            >
                <div className="card">
                    <div className="card-header">
                        <div className="card-title">
                            <div className="row align-items-end">
                                <div className="col">
                                    <h2 className="header-title">{props.company}</h2>
                                </div>
                                <div className="col-auto">
                                    <button className="btn btn-primary btn-sm">Subscription</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card-body">
                        {loading ? (
                            <div className="d-flex justify-content-center align-items-center">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </div>
                        ) : (
                            <div className="row">
                                {plans
                                    .filter((plan) =>
                                        plan.groups.some((group) => group.checklists.length > 0)
                                    )
                                    .map((plan) => (
                                        <div key={plan.id} className="col-md-6 col-lg-4 mb-4">
                                            <div className="card h-100">
                                                <div className="card-header d-flex justify-content-between align-items-center">
                                                    <h4>{plan.name}</h4>
                                                </div>
                                                <div className="card-body">
                                                    {plan.groups.map((group) => (
                                                        <div key={group.id} className="mb-3">
                                                            <h5 className="text-primary">{group.name}</h5>
                                                            {group.checklists.length > 0 ? (
                                                                <ul>
                                                                    {group.checklists.map((checklist) => (
                                                                        <li
                                                                            key={checklist.id}
                                                                            className="text-muted"
                                                                        >
                                                                            {checklist.name}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            ) : (
                                                                <p className="text-muted">
                                                                    No checklists available
                                                                </p>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="card-footer">
                                                    <select
                                                        className="form-select mb-2"
                                                        value={validities[plan.id] || "Monthly"}
                                                        onChange={(e) =>
                                                            handleValidityChange(plan.id, e.target.value)
                                                        }
                                                    >
                                                        {validityOptions.map((option, index) => (
                                                            <option key={index} value={option}>
                                                                {option}
                                                            </option>
                                                        ))}
                                                    </select>

                                                    <button
                                                        className={`btn btn-sm ${
                                                            selectedPlan === plan.id
                                                                ? "btn-success"
                                                                : "btn-primary"
                                                        } w-100`}
                                                        onClick={() => handlePlanSelection(plan.id)}
                                                    >
                                                        {selectedPlan === plan.id ? "Selected" : "Select Plan"}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Subscription;
