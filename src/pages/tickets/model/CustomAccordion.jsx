import { useState } from 'react';

const CustomAccordion = ({contactPersons}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultContact, setDefaultContact] = useState(null);
  const [hoveredContact, setHoveredContact] = useState(null);

  const handleToggle = () => setIsOpen((prev) => !prev);

  const handleSetDefault = (index) => {
    setDefaultContact(index);
  };

  return (
    <div className="card me-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h3 className='mt-0 mb-0'>Contact Persons</h3>
        <button
          className="btn btn-sm btn-outline-primary"
          onClick={handleToggle}
        >
          {isOpen ? '-' : '+'}
        </button>
      </div>

      <div className="card-body">
        <div className="accordion-container">
          {/* If the list is open, show the contacts */}
          {isOpen && (
            <ul className="list-group">
              {contactPersons.map((contact, index) => (
                <li key={index} className="list-group-item">
                  <div
                    className="position-relative bg-white"
                    onMouseEnter={() => setHoveredContact(index)}
                    onMouseLeave={() => setHoveredContact(null)}
                  >
                    {contact.first_name} {contact.last_name}

                    {/* If the contact is hovered, show the "Make as Default" button */}
                    {hoveredContact === index && (
                      <button
                        className="btn btn-sm btn-secondary position-absolute top-0 end-0"
                        onClick={() => handleSetDefault(index)}
                      >
                        Mark as Default
                      </button>
                    )}

                    {/* Display a "Default" badge for the selected default contact */}
                    {defaultContact === index && (
                      <span className="badge bg-success ms-2">Default</span>
                    )}

                    <div className="small text-muted">
                    {contact.designation?.name && <div><strong>Designation:</strong> {contact.designation.name}</div>}
                    {contact.email && <div><strong>Email:</strong> {contact.email}</div>}
                    {contact.phone && <div><strong>Phone:</strong> {contact.phone}</div>}
                  </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomAccordion;
