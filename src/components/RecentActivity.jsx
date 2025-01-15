import React, { useEffect ,useState } from 'react';
import SystemLogsService from '../services/SystemLogsService'
import { useParams } from 'react-router-dom';

const RecentActivity = ({ type }) => {
    const [SystemLogs, setSystemLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();

    useEffect(() => {

        const fetchSystemLogs = async () => {
            try {
                const response = await SystemLogsService.getLogByType(type, id);
                console.log(response)
                if (response.status === 200 && response.data.success) {
                    setSystemLogs(response.data.data || []);
                } else {
                    setError(response.data.message);
                }
            } catch (error) {
                setError('Something went wrong');
            } finally {
                setLoading(false);
            }
        };

        fetchSystemLogs();

    }, [type,id])

    return (
        <>

            <div className="card">
                <div className="card-header">
                    <h4 className="card-header-title">Recent Activity</h4>
                    <a className="small" href="#!">View all</a>
                </div>
                <div className="card-body">
                    <div className="list-group list-group-flush list-group-activity my-n3">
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
                                    <h5 className="mb-1"></h5>
                                    <p className="small text-gray-700 mb-0">this profile</p>
                                    <small className="text-body-secondary">2m ago</small>
                                </div>
                            </div>
                        </div>
                        <div className="list-group-item">
                            <div className="row">
                                <div className="col-auto">
                                    <div className="avatar avatar-sm">
                                        <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                            <i className="fe fe-archive"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="col ms-n2">
                                    <h5 className="mb-1">New project "Goodkit" created</h5>
                                    <p className="small text-gray-700 mb-0">Looks like there</p>
                                    <small className="text-body-secondary">2h ago</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default RecentActivity