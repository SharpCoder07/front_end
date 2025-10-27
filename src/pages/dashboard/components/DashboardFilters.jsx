import React, { useState, useEffect } from "react";
import { Row, Col, Form, Offcanvas, Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { customerStatusOptions, leadStatusOptions, profilingStatusOptions, actionRoleOptions } from "../../../utils/OptionUtils";

const statusOptionsByModule = {
    all: [{ value: "All", label: "All" }],
    Lead: leadStatusOptions,
    Customer: customerStatusOptions,
    Profiling: profilingStatusOptions,
};

const DashboardFilter = ({ onFilterChange, show, handleClose, moduleOptions, setActionRole, handleResetDateRange }) => {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
    } = useForm({
        defaultValues: {
            module: "",
            status: "",
        },
    });

    const [statusOptions, setStatusOptions] = useState(statusOptionsByModule["all"]);

    const selectedModule = watch("module"); // watch module changes

    // Update status options whenever module changes
    useEffect(() => {
        const newStatusOptions =
            statusOptionsByModule[selectedModule] || [{ value: "All", label: "All" }];
        setStatusOptions(newStatusOptions);

        // Reset status to first option when module changes, but if module is empty, don't set anything
        if (selectedModule) {
            setValue("status", newStatusOptions[0]?.value || ""); // Reset status to first option (if any)
        }
    }, [selectedModule, setValue]);

    const onSubmit = (data) => {
        setActionRole(data?.actionRole || "");
        onFilterChange(data);
        handleClose();
    };

    const handleReset = () => {
        // // Reset to empty values, meaning no filters selected
        reset({ module: "", status: "" });
        handleResetDateRange();
    };

    return (
        <Offcanvas show={show} onHide={handleClose} placement="end" scroll>
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>Filters</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    {moduleOptions && moduleOptions.length > 0 && (
                        <Row className="g-3">
                            {/* Module Filter */}
                            <Col xs={12} md={6}>
                                <Form.Group controlId="filterModule">
                                    <Form.Label className="fw-semibold">Module</Form.Label>
                                    <Form.Select {...register("module")}>
                                        <option value="">Select Module</option> {/* Empty value for no module filter */}
                                        {moduleOptions?.map((mod) => (
                                            <option key={mod.value} value={mod.value}>
                                                {mod.label}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>

                            {/* Status Filter */}
                            <Col xs={12} md={6}>
                                <Form.Group controlId="filterStatus">
                                    <Form.Label className="fw-semibold">Status</Form.Label>
                                    <Form.Select {...register("status")} disabled={!selectedModule}>
                                        <option value="">Select Status</option> {/* Empty value for no status filter */}
                                        {statusOptions.map((s) => (
                                            <option key={s.value} value={s.value}>
                                                {s.label}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>
                    )}

                    <Row className="g-3">
                        {/* Module Filter */}
                        <Col xs={12} md={12}>
                            <Form.Group controlId="filterActionRole">
                                <Form.Label className="fw-semibold">Choose Action Role</Form.Label>
                                <Form.Select {...register("actionRole")}>
                                    <option value="">Select</option> {/* Empty value for no module filter */}
                                    {actionRoleOptions?.map((mod) => (
                                        <option key={mod.value} value={mod.value}>
                                            {mod.label}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                    </Row>

                    {/* Apply & Reset Buttons */}
                    <div className="mt-4">
                        <Button type="submit" variant="primary" className="btn-sm me-2">
                            Apply Filters
                        </Button>
                        <Button
                            variant="danger"
                            className="btn-sm me-2"
                            type="button"
                            onClick={handleReset}
                        >
                            Reset
                        </Button>
                    </div>
                </Form>
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default DashboardFilter;
