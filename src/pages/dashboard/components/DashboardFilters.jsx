import { Row, Col, Form, Offcanvas, Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { actionRoleOptions } from "../../../utils/OptionUtils";

const DashboardFilter = ({ onFilterChange, show, handleClose, handleReset, setFilters }) => {
    const { register, handleSubmit } = useForm();

    const onSubmit = (data) => {
        setFilters(prev => ({ ...prev, actionRole: data?.actionRole }));
        onFilterChange(data);
        handleClose();
    };

    return (
        <Offcanvas show={show} onHide={handleClose} placement="end" scroll>
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>Filters</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>
                <Form onSubmit={handleSubmit(onSubmit)}>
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
