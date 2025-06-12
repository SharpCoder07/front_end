import { useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

const UpdateFeedbackSettings = ({ show, handleClose, onSubmit, data }) => {
    const { register, handleSubmit, formState: { errors }, setValue } = useForm();

    useEffect(() => {
        if (data) {
            setValue("name", data?.name);
            setValue("value", Array.isArray(data.value) ? data.value.join(", ") : data.value);
        }
    }, [data, setValue]);

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Modal.Header closeButton>
                    <Modal.Title>Update Feedback Settings</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form.Group className="mb-3" controlId="feedbackName">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter name"
                            {...register("name", { required: "Name is required" })}
                            isInvalid={!!errors.name}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.name?.message}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="feedbackValue">
                        <Form.Label>Value</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter value"
                            {...register("value", { required: "Value is required" })}
                            isInvalid={!!errors.value}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.value?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Modal.Body>

                <div className="modal-footer">

                    <Button variant="danger" size="sm" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="primary" size="sm" type="submit">
                        Save
                    </Button>
                </div>

            </Form>
        </Modal>
    );
};

export default UpdateFeedbackSettings;
