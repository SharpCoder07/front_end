import { useState } from 'react';

const items = [
  {
    id: 1,
    title: 'Admin',
    contacts: ['Harish', 'Lokesh'],
  },
  {
    id: 2,
    title: 'Account',
    contacts: ['Amit', 'Rohit'],
  },
  {
    id: 3,
    title: 'Sales',
    contacts: ['Aarav', 'Jeevan'],
  },
];

const CustomAccordion = () => {
  const [openItemId, setOpenItemId] = useState(null);
  const [defaultItem, setDefaultItem] = useState({ itemId: null, contactIndex: null });
  const [hoveredContact, setHoveredContact] = useState({ itemId: null, contactIndex: null });

  const handleOpen = (id) => setOpenItemId(id);
  const handleClose = () => setOpenItemId(null);

  const handleSetDefault = (itemId, contactIndex) => {
    setDefaultItem({ itemId, contactIndex });
    setOpenItemId(null);
  };

  return (
    <ul className="list-group">
      {items.map((item) => (
        <li key={item.id} className="list-group-item position-relative">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              {item.title}
              {defaultItem.itemId === item.id && (
                <span className="badge bg-success ms-2">Default</span>
              )}
            </div>
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => handleOpen(item.id)}
              disabled={openItemId === item.id}
            >
              +
            </button>
          </div>

          {openItemId === item.id && (
            <div className="child-content bg-light p-3 mt-3 rounded">
              {item.contacts.map((contact, index) => (
                <div
                  key={index}
                  className="position-relative mb-2 p-2 bg-white rounded border"
                  onMouseEnter={() => setHoveredContact({ itemId: item.id, contactIndex: index })}
                  onMouseLeave={() => setHoveredContact({ itemId: null, contactIndex: null })}
                >
                  {contact}

                  {hoveredContact.itemId === item.id && hoveredContact.contactIndex === index && (
                    <button
                      className="btn btn-sm btn-secondary position-absolute top-0 end-0 m-1"
                      onClick={() => handleSetDefault(item.id, index)}
                    >
                      Make as Default
                    </button>
                  )}

                  {defaultItem.itemId === item.id && defaultItem.contactIndex === index && (
                    <span className="badge bg-success ms-2">Default</span>
                  )}
                </div>
              ))}
              <button
                className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                onClick={handleClose}
              >
                -
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};

export default CustomAccordion;
