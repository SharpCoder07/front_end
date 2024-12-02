import React from "react";

const Assign = () => {
    return (
        <>
            <div className="modal fade" id="assignModal" aria-labelledby="assignModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-3" id="assignModalLabel">Assign</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="searchInput" className="form-label">Search:</label>
                                    <input type="text" className="form-control" id="searchInput" placeholder="Search..." />
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-primary">Assign</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Assign;