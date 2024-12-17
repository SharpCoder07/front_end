import React from 'react'
import { Modal, Button } from 'react-bootstrap';


const CallLog = ({show, handleClose,handleSubmit,onSubmit,register,errors,selectedStatus,handleCallLog,statusData}) => {
    return (
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Call Logs</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <select
                                className="form-select"
                                {...register('status', { required: 'Status is required' })}
                                value={selectedStatus}
                                onChange={handleCallLog}
                            >
                                <option value="">-- Select Call Status --</option>
                                <option value="connected">Connected</option>
                                <option value="disconnected">Disconnected</option>
                                <option value="not_reachable">Not Reachable</option>
                                <option value="invalid_no">Invalid No</option>
                            </select>
                            {errors.status && <p className="text-danger">{errors.status.message}</p>}
                        </div>
                        <div className="mt-3">
                            {statusData}
                        </div>
                        <div className="modal-footer">
                            <Button variant="secondary" onClick={handleClose}>Close</Button>
                            <Button type="submit" variant="primary">Save</Button>
                        </div>
                        
                    </form>
                    

                </Modal.Body>
            </Modal>
    )
}

export default CallLog;