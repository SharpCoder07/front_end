import React from "react";

const CallLog = () => {
    return (
        <>
            <div className="modal fade" id="exampleModal" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-3" id="exampleModalLabel">Call Logs</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <form>
                                <div className="mb-3">
                                    <select className="form-select" aria-label="Default select example">
                                        <option defaultValue={''}>-- Select Call Status --</option>
                                        <option value="1">Connected</option>
                                        <option value="2">Disconnected</option>
                                        <option value="3">Not Reachable</option>
                                        <option value="4">Invalid No</option>
                                    </select>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-primary">Save</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )             
}
export default CallLog;