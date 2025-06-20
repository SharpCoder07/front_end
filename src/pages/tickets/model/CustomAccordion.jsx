import { useState } from 'react';
import {
  FiUser, FiMail, FiPhone, FiBriefcase, FiCheck, FiPlus, FiMinus,
} from 'react-icons/fi';

const CustomAccordion = ({ ticket, onContactSubmit, type }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleToggle = () => setIsOpen(prev => !prev);

  const handleSetDefault = (contactId) => {
    onContactSubmit({ contact_person_id: contactId });
    setIsOpen(false);
  };

  let employees = [];
  if (type === 'product_ticket' || type === 'anonymous_ticket') {
    employees = ticket?.customer?.employees || [];
  } else if (type === 'subscription_ticket') {
    employees = ticket?.subscription?.customer?.employees || [];
  }

  const defaultContactId = ticket?.contact_person_id;
  const defaultContact = employees.find(emp => emp.id === defaultContactId);
  const otherContacts = employees.filter(emp => emp.id !== defaultContactId);

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between align-items-center p-3">
        <h3 className="mb-0 fs-5 d-flex align-items-center">
          <FiUser className="me-2" />
          Contact Persons ({employees.length})
        </h3>
        {otherContacts.length > 0 && (
          <button
            className="btn btn-sm btn-outline-primary d-flex align-items-center"
            onClick={handleToggle}
          >
            {isOpen ? <><FiMinus className="me-1" size={14} /> Close</> : <><FiPlus className="me-1" size={14} /> Change Default</>}
          </button>
        )}
      </div>

      <div className="card-body p-0">
        {/* Default Contact */}
        <div className="p-3 border-bottom bg-light">
          {defaultContact ? (
            <div className="card shadow-sm p-3 mb-0">
              <div className="d-flex align-items-start">
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center mb-1">
                    <span className="fw-semibold">
                      {[defaultContact.first_name, defaultContact.last_name].filter(Boolean).join(' ')}
                    </span>
                    <span className="badge bg-success bg-opacity-10 text-success ms-2 fs-xxsmall">
                      <FiCheck className="me-1" size={12} />
                      Default
                    </span>
                  </div>

                  <div className="small text-muted">
                    {defaultContact.designation?.name && (
                      <div className="d-flex align-items-center mb-1">
                        <FiBriefcase size={14} className="me-2" />
                        {defaultContact.designation.name}
                      </div>
                    )}
                    {defaultContact.email && (
                      <div className="d-flex align-items-center mb-1">
                        <FiMail size={14} className="me-2" />
                        {defaultContact.email}
                      </div>
                    )}
                    {defaultContact.phone && (
                      <div className="d-flex align-items-center">
                        <FiPhone size={14} className="me-2" />
                        {defaultContact.phone}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-muted small">No default contact selected</div>
          )}
        </div>

        {/* Other Contacts in Scrollable Area */}
        {isOpen && otherContacts.length > 0 && (
          <div style={{ maxHeight: '300px', overflowY: 'auto' }} className="p-3 bg-white">
            <div className="mb-2 fw-semibold small text-muted">Select new default contact</div>
            {otherContacts.map((contact, index) => (
              <div
                key={contact.id}
                className={`card shadow-sm mb-3 p-3 contact-hover ${hoveredIndex === index ? 'border-primary' : ''}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <div className="fw-semibold mb-1">
                      {[contact.first_name, contact.last_name].filter(Boolean).join(' ')}
                    </div>
                    <div className="small text-muted">
                      {contact.designation?.name && (
                        <div className="d-flex align-items-center mb-1">
                          <FiBriefcase size={14} className="me-2" />
                          {contact.designation.name}
                        </div>
                      )}
                      {contact.email && (
                        <div className="d-flex align-items-center mb-1">
                          <FiMail size={14} className="me-2" />
                          {contact.email}
                        </div>
                      )}
                      {contact.phone && (
                        <div className="d-flex align-items-center">
                          <FiPhone size={14} className="me-2" />
                          {contact.phone}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleSetDefault(contact.id)}
                  >
                    <FiCheck className="me-1" />
                    Select
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomAccordion;
