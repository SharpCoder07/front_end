import { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Link } from 'react-router-dom';
import { MdOutlineKeyboardDoubleArrowRight } from 'react-icons/md';
import MaskedField from './MaskedField';

const KanbanBoard = ({
  columnsOrder = [],
  groupedItems = {},
  statusKey = 'status',
  loading = false,
  onStatusChange = () => { },
  renderCard = null,
  titleMap = {},
  maskEmail = {},
  maskPhone = {}
}) => {
  const [columns, setColumns] = useState(columnsOrder);
  const [visibleField, setVisibleField] = useState({
    type: null,   // 'email' or 'phone'
    id: null      // item id
  });

  const toggleVisibility = (id, field) => {
    setVisibleField((prev) => {
      // If the same item/field is already visible, hide it
      if (prev.id === id && prev.type === field) {
        return { id: null, type: null };
      }
      // Otherwise, show the new one and hide others
      return { id, type: field };
    });
  };

  // Track visible counts per column (start with 5)
  const [visibleCounts, setVisibleCounts] = useState(() =>
    Object.fromEntries(columnsOrder.map((col) => [col, 5]))
  );

  const handleLoadMore = (status) => {
    setVisibleCounts((prev) => ({
      ...prev,
      [status]: prev[status] + 5,
    }));
  };

  const onDragEnd = async (result) => {
    const { source, destination, type } = result;
    if (!destination) return;

    // Handle column reordering
    if (type === 'COLUMN') {
      const reordered = Array.from(columns);
      const [moved] = reordered.splice(source.index, 1);
      reordered.splice(destination.index, 0, moved);
      setColumns(reordered);
      return;
    }

    // Card reordering or movement
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceList = Array.from(groupedItems[source.droppableId] || []);
    const destinationList = Array.from(groupedItems[destination.droppableId] || []);
    const [movedItem] = sourceList.splice(source.index, 1);
    movedItem[statusKey] = destination.droppableId;
    destinationList.splice(destination.index, 0, movedItem);

    onStatusChange(movedItem, source.droppableId, destination.droppableId);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
        <div className="d-flex flex-column align-items-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-center mt-3">Loading Kanban View...</p>
        </div>
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="kanban-columns" direction="horizontal" type="COLUMN">
        {(provided) => (
          <div
            className="row m-3 flex-nowrap overflow-scroll"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {columns.map((status, index) => (
              <Draggable draggableId={status} index={index} key={status}>
                {(provided) => (
                  <div
                    className="col-md-4 mb-4"
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                  >
                    <div className="card h-100">
                      <div
                        className="card-header bg-light text-center fw-bold text-capitalize"
                        style={{ height: '30px', cursor: 'grab' }}
                        {...provided.dragHandleProps}
                      >
                        {titleMap[status] || status}
                      </div>
                      <Droppable droppableId={status} type="LEAD">
                        {(provided) => (
                          <div
                            className="card-body"
                            style={{ maxHeight: '70vh', overflowY: 'auto' }}
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                          >
                            {(groupedItems[status] || []).length === 0 ? (
                              <p className="text-muted text-center">No Records</p>
                            ) : (
                              <>
                                {(groupedItems[status] || [])
                                  .slice(0, visibleCounts[status] || 5) // Show only visible count
                                  .map((item, index) => (
                                    <Draggable key={item.id} draggableId={String(item.id)} index={index}>
                                      {(provided, snapshot) => (
                                        <div
                                          ref={provided.innerRef}
                                          {...provided.draggableProps}
                                          {...provided.dragHandleProps}
                                          className={`card mb-3 shadow-sm ${snapshot.isDragging ? 'border-primary bg-light' : ''}`}
                                        >
                                          {renderCard ? renderCard(item) : (
                                            <div className="card-body pt-3 pb-2 px-3">
                                              <div className="d-flex justify-content-between">
                                                <h4 className="mb-1 fs-5">Name :</h4>
                                                <h5 className="mb-1 text-secondary fw-normal">{item.name || 'Unnamed'}</h5>
                                              </div>
                                              <div className="d-flex justify-content-between">
                                                <h4 className="mb-1 fs-5">Phone :</h4>
                                                <h5 className="mb-1 text-secondary fw-normal">
                                                  <MaskedField
                                                    value={item.phone || item.mobile_no || 'N/A'}
                                                    isUnmasked={visibleField.id === item.id && visibleField.type === 'phone'}
                                                    onToggle={() => toggleVisibility(item.id, 'phone')}
                                                    maskFn={maskPhone}
                                                  />
                                                </h5>
                                              </div>
                                              <div className="d-flex justify-content-between">
                                                <h4 className="mb-1 fs-5">Email :</h4>
                                                <h5 className="mb-1 text-secondary fw-normal">
                                                  <MaskedField
                                                    value={item.email || 'N/A'}
                                                    isUnmasked={visibleField.id === item.id && visibleField.type === 'email'}
                                                    onToggle={() => toggleVisibility(item.id, 'email')}
                                                    maskFn={maskEmail}
                                                  />
                                                </h5>
                                              </div>
                                              <div className="text-end py-2">
                                                <Link to={`/leads/${item.id}`} className="btn btn-sm btn-outline-primary rounded-pill border-0 fs-6">
                                                  View More <MdOutlineKeyboardDoubleArrowRight />
                                                </Link>
                                              </div>
                                            </div>
                                          )}
                                        </div>
                                      )}
                                    </Draggable>
                                  ))}
                                {/* Load More Button */}
                                {(groupedItems[status]?.length || 0) > (visibleCounts[status] || 5) && (
                                  <div className="text-center mt-2">
                                    <button
                                      className="btn btn-sm btn-outline-secondary"
                                      onClick={() => handleLoadMore(status)}
                                    >
                                      Load More
                                    </button>
                                  </div>
                                )}
                              </>
                            )}
                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>
                    </div>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default KanbanBoard;
