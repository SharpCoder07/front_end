import { DateTimeFormat } from "../utils/DateFormat";
import PageHeader from "./PageHeader";
import { FiPhoneCall } from "react-icons/fi";

const LogsTable = ({ allCallLogs, dynamicClassName }) => {
  return (
    <>
      <div className={`row justify-content-center  ${dynamicClassName || ""}`}>
        <PageHeader
          title={
            <div className="d-flex align-items-center">
              <FiPhoneCall
                size={50}
                className="text-primary custom-gradient p-3 rounded me-2"
              />
              Call Logs
            </div>
          }
        />

        <div className="tab-content">
          <div
            className="tab-pane fade show active"
            id="contactsListPane"
            role="tabpanel"
            aria-labelledby="contactsListTab"
          >
            <div className="card">
              <div className="table-responsive">
                <table className="table table-hover table-sm">
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Type</th>
                      <th scope="col">Status</th>
                      <th scope="col">Feedback Type</th>
                      <th scope="col">Response</th>
                      <th scope="col">Reschedule</th>
                      <th scope="col">Remarks</th>
                      <th scope="col">Called By</th>
                      <th scope="col">Created At</th>
                    </tr>
                  </thead>
                  <tbody className="list fs-base">
                    {allCallLogs &&
                    Array.isArray(allCallLogs) &&
                    allCallLogs.length > 0 ? (
                      allCallLogs.map((row, index) => (
                        <tr key={row?.id}>
                          <td>{index + 1}</td>
                          <td>{row?.type || "N/A"}</td>
                          <td>{row?.status || "N/A"}</td>
                          <td>{row?.feedback_type || "N/A"}</td>
                          <td>{row?.response || "N/A"}</td>
                          <td>
                            {DateTimeFormat(row?.rescheduled_at) || "N/A"}
                          </td>
                          <td>{row?.remarks || "N/A"}</td>
                          <td>{row?.calledBy?.name || "N/A"}</td>
                          <td>{DateTimeFormat(row?.createdAt) || "N/A"}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="12">
                          <div className="d-flex flex-column align-items-center justify-content-center text-secondary">
                            <FiPhoneCall size={20} />
                            <div>No call logs available</div>
                            <div>Get started by logging your first call</div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LogsTable;
