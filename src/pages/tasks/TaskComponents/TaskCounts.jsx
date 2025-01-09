import React, { useState, useEffect } from 'react';
import TasksService from '../../../services/TasksService';
const TaskCounts = () => {

    const [taskCounts, setTaskCounts] = useState({
        not_started: 0,
        in_progress: 0,
        completed: 0,
        on_hold: 0,
        canceled: 0,
        awaiting_feedback: 0,
        testing: 0,
    });

    const fetchTaskCounts = async () => {
        try {
            const response = await TasksService.getTaskCount();
            if (response.status === 200 && response.data.success) {
                const counts = response.data.data.reduce((acc, { status, count }) => {
                    acc[status] = count;
                    return acc;
                }, {});
                setTaskCounts(counts);
            } else {
                console.error('Error fetching task counts:', response);
            }
        } catch (error) {
            console.error('Error in fetching task counts:', error);
        }
    };

    useEffect(() => {
        fetchTaskCounts();
    }, []);
    return (
        <>

            <div className="card p-4">
                <div className="row">
                    {/* Task Not Started */}
                    <div className="col-md-3 col-sm-4 col-6 mb-3">
                        <div className='border-end '>
                            <h3 className='text-muted'><span className='text-secondary'>{taskCounts?.not_started || 'No records'}</span> Not Started</h3>
                        </div>
                    </div>
                    {/* Task In Progress */}
                    <div className="col-md-3 col-sm-4 col-6 mb-3">
                        <div className='border-end'>
                            <h3 className='text-info'><span className='text-secondary'>{taskCounts?.in_progress || 'No records'}</span> In Progress</h3>
                        </div>
                    </div>
                    {/* Task Testing */}
                    <div className="col-md-3 col-sm-4 col-6 mb-3">
                        <div className='border-end'>
                            <h3 className='text-success'><span className='text-secondary'>{taskCounts?.testing || 'No records'}</span> Testing</h3>
                        </div>
                    </div>
                    {/* Task Cancelled */}
                    <div className="col-md-3 col-sm-4 col-6 mb-3">
                        <div className='border-end'>
                            <h3 className='text-danger'><span className='text-secondary'>{taskCounts?.canceled || 'No records'}</span> Canceled</h3>
                        </div>
                    </div>
                    {/* Task Completed */}
                    <div className="col-md-3 col-sm-4 col-6">
                        <div className='border-end'>
                            <h3 className='text-success'><span className='text-secondary'>{taskCounts?.completed || 'No records'}</span> Completed</h3>
                        </div>
                    </div>
                    {/* Task On hold */}
                    <div className="col-md-3 col-sm-4 col-6">
                        <div className='border-end'>
                            <h3 className=' text-primary'><span className='text-secondary'>{taskCounts?.on_hold || 'No records'}</span> On Hold</h3>
                        </div>
                    </div>
                    {/* Task Awaiting Feedback */}
                    <div className="col-md-3 col-sm-4 col-6">
                        <div className='border-end'>
                            <h3 className='text-warning'><span className='text-secondary'>{taskCounts?.awaiting_feedback || 'No records'}</span> Awaiting Feedback</h3>
                        </div>
                    </div>
                    {/* Total Tasks */}
                    <div className="col-md-3 col-sm-4 col-6">
                        <div className='border-end'>
                            <h3 className='text-warning'><span className='text-secondary'>{taskCounts?.total || 'No records'}</span> Total Tasks</h3>
                        </div>
                    </div>
                </div>
                <hr />
            </div>

        </>
    )
}

export default TaskCounts