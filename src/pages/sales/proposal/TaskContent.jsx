import React from 'react';

const TaskContent = () => {
    return (
            <div className="tab-content">
                <div className="tab-pane fade show active" id="list" role="tabpanel" aria-labelledby="list-tab">
                    <div className="row mb-3">
                        <div className="col-12 d-flex justify-content-between align-items-center">
                            <button className="btn btn-primary btn-sm"> +New Task</button>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="card">
                                <div className="card-body">
                                    <div className="table-responsive table-sm">
                                        <table className="table table-hover align-middle">
                                            <thead className="table-light">
                                                <tr>
                                                    <th>#</th>
                                                    <th>Title</th>
                                                    <th>Status</th>
                                                    <th>Assignee</th>
                                                    <th>Start Date</th>
                                                    <th>Due Date</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>1</td>
                                                    <td>Design Homepage</td>
                                                    <td><span className="badge bg-success">Completed</span></td>
                                                    <td>John Doe</td>
                                                    <td>2024-02-28</td>
                                                    <td>2024-02-28</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    );
};

export default TaskContent;
