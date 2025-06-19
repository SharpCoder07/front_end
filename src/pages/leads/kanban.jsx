import { Link } from 'react-router-dom';
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";

const KanbanBoard = ({
  data,
  statusKey = 'status',
  columns = ['won', 'call-done', 'in-progress', 'follow-up','invalid', 'mail-done', 'loss','no-action', 'on-hold', 'price-awaited', 'open'],
}) => {
  return (
    <div className="row m-3">
      {columns.map((status) => (
        <div key={status} className="col-md-4 mb-4">
          <div className="card h-100">
            <div className="card-header bg-light text-center fw-bold text-capitalize" style={{height : '30px'}}>
              {status}
            </div>
            <div className="card-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              {data.filter((item) => item[statusKey] === status).length === 0 ? (
                <p className="text-muted text-center">No Records</p>
              ) : (
                data
                  .filter((item) => item[statusKey] === status)
                  .map((item) => (
                    <div key={item.id} className="card mb-3 shadow-sm">
                      <div className="card-body pt-3 pb-2 px-3">
                        <h5 className="mb-1">{item.name || 'Unnamed'}</h5>
                        <p className="mb-1 small text-muted">
                          {item.company || 'No Company'}
                        </p>
                        <p className="mb-0 small">
                          📧 {item.email} <br />
                          📞 {item.phone || item.mobile_no || 'N/A'}
                        </p>
                        <div className="text-end">
                          <Link to={`/leads/${item.id}`} className="btn btn-sm btn-outline-primary rounded-pill border-0">
                            View More <MdOutlineKeyboardDoubleArrowRight />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
