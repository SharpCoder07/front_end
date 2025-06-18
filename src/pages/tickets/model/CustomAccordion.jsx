import { useState } from 'react';

const CustomAccordion = ({ ticket, onContactSubmit, type }) => {
  console.log('type', type);
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleToggle = () => setIsOpen(prev => !prev);

  const handleSetDefault = (contactId) => {
    onContactSubmit({ contact_person_id: contactId });
  };
  let employees = [];
  if (type === 'product_ticket' || type === 'anonymous_ticket') {
     employees = ticket?.customer?.employees || [];
  } else if(type === 'subscription_ticket') {
    employees = ticket?.subscription?.customer?.employees || [];
  }

  return (
    <div className="card me-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h3 className="mb-0">Contact Persons</h3>
        <button
          className="btn btn-sm btn-outline-primary"
          onClick={handleToggle}
          aria-label="Toggle contact list"
        >
          {isOpen ? '−' : '+'}
        </button>
      </div>

      {isOpen && (
        <div className="card-body">
          {employees.length > 0 ? (
            <ul className="list-group">
              {employees.map((contact, index) => {
                const isDefault = ticket?.contact_person_id === contact.id;
                const isHovered = hoveredIndex === index;

                return (
                  <li key={contact.id} className="list-group-item">
                    <div
                      className="position-relative bg-white"
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <div className="fw-bold">
                        {contact.first_name} {contact.last_name}
                        {isDefault && (
                          <span className="badge bg-success ms-2">Default</span>
                        )}
                      </div>

                      <div className="small text-muted">
                        {contact.designation?.name && (
                          <div><strong>Designation:</strong> {contact.designation.name}</div>
                        )}
                        {contact.email && <div><strong>Email:</strong> {contact.email}</div>}
                        {contact.phone && <div><strong>Phone:</strong> {contact.phone}</div>}
                      </div>

                      {isHovered && !isDefault && (
                        <button
                          className="btn btn-sm btn-secondary position-absolute top-0 end-0"
                          onClick={() => handleSetDefault(contact.id)}
                        >
                          Mark Default
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="text-muted text-center py-3">
              No contact persons available.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomAccordion;
