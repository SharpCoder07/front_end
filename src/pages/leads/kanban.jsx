import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Link } from 'react-router-dom';
import { MdOutlineKeyboardDoubleArrowRight } from 'react-icons/md';
import LeadsService from '../../services/LeadsService';

const Kanban = ({
  statusKey = 'status',
  columns = [
    'won', 'call-done', 'in-progress', 'follow-up', 'invalid',
    'mail-done', 'loss', 'no-action', 'on-hold',
    'price-awaited', 'open', 'quotation-shared'
  ]
}) => {
  const [leadData, setLeadData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGroupedLeads = async () => {
      try {
        const response = await LeadsService.getAllByStatus();
        console.log("XGDG", response.data.data.leads)
        setLeadData(response.data.data.leads || {});
      } catch (error) {
        console.error('Failed to fetch grouped leads', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGroupedLeads();
  }, []);

  const onDragEnd = async (result) => {
    const { source, destination } = result;

    if (!destination || (source.droppableId === destination.droppableId && source.index === destination.index)) {
      return;
    }

    const sourceList = Array.from(leadData[source.droppableId] || []);
    const [movedItem] = sourceList.splice(source.index, 1);
    const destinationList = Array.from(leadData[destination.droppableId] || []);

    movedItem[statusKey] = destination.droppableId;
    destinationList.splice(destination.index, 0, movedItem);

    try {
      await LeadsService.changeLeadStatus(movedItem.id, {
        data: { status: destination.droppableId }
      });

      setLeadData(prev => ({
        ...prev,
        [source.droppableId]: sourceList,
        [destination.droppableId]: destinationList,
      }));
    } catch (error) {
      console.error('Failed to update lead status', error);
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
      <div className="d-flex flex-column align-items-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="text-center mt-3">Loading Kanban View...</p>
      </div>
    </div>
  );

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="row m-3">
        {columns.map((status) => (
          <div key={status} className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-header bg-light text-center fw-bold text-capitalize" style={{ height: '30px' }}>
                {status}
              </div>
              <Droppable droppableId={status}>
                {(provided) => (
                  <div
                    className="card-body"
                    style={{ maxHeight: '70vh', overflowY: 'auto' }}
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    {(leadData[status] || []).length === 0 ? (
                      <p className="text-muted text-center">No Records</p>
                    ) : (
                      leadData[status].map((item, index) => (
                        <Draggable key={item.id} draggableId={String(item.id)} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="card mb-3 shadow-sm"
                            >
                              <div className="card-body pt-3 pb-2 px-3">
                                <h5 className="mb-1">{item.name || 'Unnamed'}</h5>
                                <p className="mb-1 small text-muted">{item.company || 'No Company'}</p>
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
                          )}
                        </Draggable>
                      ))
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
};

export default Kanban;
