import { useEffect, useState, useCallback } from "react";
import SystemLogsService from "../services/SystemLogsService";
import { useParams } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { toast } from "react-toastify";
import { Offcanvas } from "react-bootstrap";
import { LuHistory } from "react-icons/lu";
import ViewData from "../modals/ViewData";
import { DateTimeFormat } from "../utils/DateFormat";

const RecentActivity = ({ type, show, onHide }) => {
    const { id } = useParams();
    const [systemLogs, setSystemLogs] = useState([]);
    const [selectedLog, setSelectedLog] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);

    const fetchSystemLogs = useCallback(async () => {
        try {
            const response = await SystemLogsService.getLogByType(type, id);
            if (response.status === 200 && response.data.success) {
                setSystemLogs(response.data.data || []);
            }
        } catch (error) {
            console.error("Something went wrong", error);
            toast.error(error?.response?.data?.message || error?.message);
        }
    }, [type, id]);

    const handleShowViewModal = async (logId) => {
        try {
            const response = await SystemLogsService.getLog(logId);
            if (response.status === 200) {
                setSelectedLog(response.data.data);
                setShowViewModal(true);
            }
        } catch (error) {
            console.error("Error in getting log by id", error);
            toast.error(error?.response?.data?.message || error?.message);
        }
    };

    useEffect(() => {
        if (show) fetchSystemLogs();
    }, [fetchSystemLogs, show]);

    return (
        <>
            <Offcanvas show={show} onHide={onHide} placement="end">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>
                        <h4 className="mb-0">Recent Activity</h4>
                    </Offcanvas.Title>
                </Offcanvas.Header>

                <Offcanvas.Body
                    style={{ overflowY: "auto", maxHeight: "80vh", scrollbarWidth: "thin" }}
                >
                    <div className="list-group list-group-flush list-group-activity my-n3">
                        {systemLogs.length > 0 ? (
                            systemLogs.map((log) => (
                                <div key={log.id} className="list-group-item d-flex">
                                    <div className="row">
                                        <div className="col-auto">
                                            <div className="avatar avatar-sm">
                                                <div className="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary">
                                                    <LuHistory style={{ fontSize: "20px" }} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col ms-n2">
                                            <p className="small text-gray-700 mb-0">
                                                This {log?.type} is {log?.action} by{" "}
                                                <b>{log?.user?.name}</b> at {DateTimeFormat(log?.createdAt)}
                                            </p>
                                        </div>
                                    </div>
                                    <FaEye
                                        style={{ cursor: "pointer", fontSize: "20px", color: "#007bff" }}
                                        onClick={() => handleShowViewModal(log.id)}
                                    />
                                </div>
                            ))
                        ) : (
                            <p className="text-muted">No activity / logs available</p>
                        )}
                    </div>
                </Offcanvas.Body>
            </Offcanvas>

            {/* Single log view modal */}
            <ViewData
                show={showViewModal}
                onCancel={() => setShowViewModal(false)}
                systemLogs={selectedLog}
            />
        </>
    );
};

export default RecentActivity;
