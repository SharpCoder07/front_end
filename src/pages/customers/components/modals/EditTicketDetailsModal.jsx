import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Controller } from 'react-hook-form';

const EditTicketDetailsModal = ({
    show,
    handleClose,
    handleSubmit,
    control,
    handleUpdate,
    errors,
    planData,
    usersList
}) => {
    const priorityOptions = [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' },
        { value: 'urgent', label: 'Urgent' },
    ];
    const statusOptions = [
        { value: 'open', label: 'Open' },
        { value: 'closed', label: 'Closed' },
        { value: 'disputed', label: 'Disputed' },
        { value: 'reopened', label: 'Reopened' },
    ];
    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Update Ticket</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={handleSubmit(handleUpdate)}>
                    {planData?.map((plan) => (
                        <div key={plan.id} className="mb-4">
                            <h4 className="text-primary mb-3">{plan.name}</h4>

                            {plan.groups?.map((group) => (
                                <div key={group.id} className="mb-3">
                                    <label className="fw-bold">{group.name}</label>
                                    <div className="ps-3">
                                        {group.checklists?.map((checklist) => (
                                            <div key={checklist.id} className="form-check">
                                                <input
                                                    type="radio"
                                                    className="form-check-input"
                                                    id={`checklist-${checklist.id}`}
                                                    value={checklist.id}
                                                    defaultChecked={checklist.id.isChecked}
                                                    {...control.register('checklist_id', { required: true })}
                                                />
                                                <label
                                                    htmlFor={`checklist-${checklist.id}`}
                                                    className="form-check-label"
                                                >
                                                    {checklist.name}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                    {errors.checklist_id && (
                                        <p className="text-danger mt-3">Please select a checklist to proceed.</p>
                                    )}
                                </div>
                            ))}

                            <div className="row mt-3">
                                <div className="col-6">
                                    <label className="fw-bold">Priority</label>
                                    <Controller
                                        name="priority"
                                        control={control}
                                        render={({ field }) => (
                                            <select
                                                {...field}
                                                className="form-select"
                                                value={field.value || ''}
                                                onChange={(e) => field.onChange(e.target.value)}
                                            >
                                                <option value="" disabled>
                                                    Select a priority
                                                </option>
                                                {priorityOptions.map((option) => (
                                                    <option key={option.value} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    />
                                    {errors.priority && (
                                        <p className="text-danger mt-2">Priority is required.</p>
                                    )}
                                </div>
                                <div className="col-6">
                                    <label className="fw-bold">Status</label>
                                    <Controller
                                        name="status"
                                        control={control}
                                        render={({ field }) => (
                                            <select
                                                {...field}
                                                className="form-select"
                                                value={field.value || ''}
                                                onChange={(e) => field.onChange(e.target.value)}
                                            >
                                                <option value="" disabled>
                                                    Select a status
                                                </option>
                                                {statusOptions.map((option) => (
                                                    <option key={option.value} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    />
                                    {errors.status && (
                                        <p className="text-danger mt-2">Status is required.</p>
                                    )}
                                </div>
                            </div>

                            <div className="row mt-3">
                                <div className="col-6">
                                    <label className="fw-bold">Assign</label>
                                    <Controller
                                        name="assigned_to"
                                        control={control}
                                        render={({ field }) => (
                                            <select
                                                {...field}
                                                className="form-select"
                                                value={field.value || ''}
                                                onChange={(e) => field.onChange(e.target.value)}
                                            >
                                                <option value="" disabled>
                                                    Select a Assignee
                                                </option>
                                                {usersList.map((option) => (
                                                    <option key={option.value} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    />
                                    {errors.assigned_to && (
                                        <p className="text-danger mt-2">Assign field is required.</p>
                                    )}
                                </div>
                                <div className="col-6">
                                    {/* Placeholder for another 6-column field */}
                                </div>
                            </div>
                            <div className="row mt-3">
                                <div className="col-12">
                                    <label className="fw-bold">Title</label>
                                    <textarea
                                        className="form-control"
                                        placeholder="Title"
                                        {...control.register('title', { required: true, maxLength: 100 })}
                                    />
                                    {errors?.title && (
                                        <p className="text-danger mt-2">Title is required.</p>
                                    )}
                                </div>
                            </div>
                            <div className="row mt-3">
                                <div className="col-12">
                                    <label className="fw-bold">Description</label>
                                    <textarea
                                        className="form-control"
                                        placeholder="Enter description"
                                        {...control.register('description', { required: true, maxLength: 255 })}
                                    />
                                    {errors.description && (
                                        <p className="text-danger mt-2">Description is required.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="modal-footer">
                        <Button variant="danger" onClick={handleClose}>
                            Close
                        </Button>
                        <Button type="submit" variant="primary">
                            Save
                        </Button>
                    </div>
                </form>
            </Modal.Body>
        </Modal>
    );
};

export default EditTicketDetailsModal;
