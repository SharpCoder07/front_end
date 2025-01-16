import React, { useEffect, useState } from 'react';
import SystemLogsService from '../services/SystemLogsService'
import { useParams } from 'react-router-dom';

const RecentActivity = ({ type }) => {
    const [systemLogs, setSystemLogs] = useState([]);
    const { id } = useParams();

    useEffect(() => {

        const fetchSystemLogs = async () => {
            try {
                const response = await SystemLogsService.getLogByType(type, id);
                if (response.status === 200 && response.data.success) {
                    setSystemLogs(response.data.data || []);
                } 
            } catch (error) {
                console.error('Something went wrong', error);
            }
        };

        fetchSystemLogs();

    }, [type, id])

    return (
        <>

            <div className="card">
                <div className="card-header">
                    <h4 className="card-header-title">Recent Activity</h4>
                </div>
                <div className="card-body" style={{height:'230px', maxHeight: '230px', overflowY: 'auto' , scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch'  }}>
                    <div className="list-group list-group-flush list-group-activity my-n3">
                        {systemLogs.map((log, index) => (
                            <div key={index}>
                                <div className="list-group-item">
                                    <div className="row">
                                        <div className="col-auto">
                                            <div className="avatar avatar-sm">
                                                <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                    <i className="fe fe-mail"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col ms-n2">
                                            <p className="small text-gray-700 mb-0">This {log.type} is {log.action} by <b>{log.user.name}</b> at {log.createdAt}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default RecentActivity