import React, { useState, useEffect } from 'react';
import PageHeader from './PageHeader';
import AppSidebar from './AppSidebar';
import CallLogService from '../services/CallLogService';
import { useParams } from 'react-router-dom';

  const LogsTable = ({ taskType }) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await CallLogService.getLogByType(taskType, id);

        if (response.status === 200 && response.data.success) {

          setRows(response.data.data || []);
        } else {
          console.error('Error fetching data:', response);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [taskType, id]);

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12">
              <PageHeader title="Call Logs" />
              <div className="tab-content">
                <div
                  className="tab-pane fade show active"
                  id="contactsListPane"
                  role="tabpanel"
                  aria-labelledby="contactsListTab"
                >
                  <div className="card">
                    <div className="table-responsive">
                      {loading ? (
                        <div>Loading...</div>
                      ) : (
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
                            </tr>
                          </thead>
                          <tbody className="list fs-base">
                            {rows && Array.isArray(rows) && rows.length > 0 ? (
                              rows.map((row) => (
                                <tr key={row.id}>
                                  <td>{row.id}</td>
                                  <td>{row.type}</td>
                                  <td>{row.status}</td>
                                  <td>{row.feedback_type}</td>
                                  <td>{row.response}</td>
                                  <td>{row.rescheduled_at}</td>
                                  <td>{row.remarks}</td>
                                  <td>{row.calledBy.name}</td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td colSpan="8">No call logs available</td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default LogsTable;