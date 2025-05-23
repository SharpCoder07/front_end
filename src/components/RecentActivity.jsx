import { useEffect, useState } from 'react';
import SystemLogsService from '../services/SystemLogsService';
import { useParams } from 'react-router-dom';
import { FaEye } from "react-icons/fa";
import { toast, ToastContainer } from 'react-toastify';
import { Offcanvas } from 'react-bootstrap';
import { LuHistory } from "react-icons/lu";
import ViewData from '../modals/ViewData';
// import 'react-toastify/dist/ReactToastify.css';
// import 'bootstrap/dist/css/bootstrap.min.css';

const RecentActivity = ({ type, show, onHide }) => {
    const [systemLogs, setSystemLogs] = useState([]);
    const { id } = useParams();
    const [showViewModal, setShowViewModal] = useState(false);
    const [currentLogIndex, setCurrentLogIndex] = useState(null);

    const handleShowViewModal = (index) => {
        setCurrentLogIndex(index);
        setShowViewModal(true);
    };

    const handleCloseViewModal = () => {
        setShowViewModal(false);
        setCurrentLogIndex(null);
    };

    useEffect(() => {
        const fetchSystemLogs = async () => {
            try {
                const response = await SystemLogsService.getLogByType(type, id);
                if (response.status === 200 && response.data.success) {
                    setSystemLogs(response.data.data || []);
                }
            } catch (error) {
                console.error('Something went wrong', error);
                toast.error(error?.response?.data?.message || error?.message);
            }
        };
        fetchSystemLogs();
    }, [type, id]);

    return (
        <>
            <Offcanvas show={show} onHide={onHide} placement="end">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title className='mb-0'><h4 className='mb-0'>Recent Activity</h4></Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body style={{ overflowY: 'auto', maxHeight: '80vh', scrollbarWidth: 'thin' }}>
                    
                       
                            <div className="list-group list-group-flush list-group-activity my-n3">
                                {systemLogs.length > 0 ? (
                                    systemLogs.map((log, index) => (
                                        <div key={log.id}>
                                            <div className="list-group-item d-flex">
                                                <div className="row">
                                                    <div className="col-auto">
                                                        <div className="avatar avatar-sm">
                                                        <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                        <LuHistory style={{ fontSize: '20px'}}/>                          
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="col ms-n2">
                                                        <p className="small text-gray-700 mb-0">This {log?.type} is {log?.action} by <b>{log?.user?.name}</b> at {log?.createdAt}</p>
                                                    </div>
                                                </div>
                                                <FaEye
                                                    style={{ cursor: 'pointer', fontSize: '20px', color: '#007bff' }}
                                                    onClick={() => handleShowViewModal(index)}
                                                />

                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p>No activity / logs available</p>
                                )}
                            </div>
                        
                    
                </Offcanvas.Body>
            </Offcanvas>

            {/* Keep ViewData modal for individual log detail */}
            <ViewData
                show={showViewModal}
                onCancel={handleCloseViewModal}
                systemLogs={systemLogs}
                currentLogIndex={currentLogIndex}
            />

            <ToastContainer />
        </>
    );
};

export default RecentActivity;
