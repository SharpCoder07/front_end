import { useState } from 'react';

const CustomAccordion = () => {
  const [openItem, setOpenItem] = useState('1');

  const toggleItem = (itemId) => {
    setOpenItem((prev) => (prev === itemId ? null : itemId));
  };

  return (
    <div className="accordion" id="accordionExample">
      {/* Item 1 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className={`accordion-button ${openItem === '1' ? '' : 'collapsed'}`}
            type="button"
            onClick={() => toggleItem('1')}
          >
            Admin
          </button>
        </h2>
        <div
          className={`accordion-collapse collapse ${openItem === '1' ? 'show' : ''}`}
        >
          <div className="accordion-body">
            <strong>
              <ul>
                <li>Contact 1</li>
                <li>Contact 2</li>
                <li>Contact 3</li>
              </ul>
            </strong>
          </div>
        </div>
      </div>

      {/* Item 2 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className={`accordion-button ${openItem === '2' ? '' : 'collapsed'}`}
            type="button"
            onClick={() => toggleItem('2')}
          >
            Accounts
          </button>
        </h2>
        <div
          className={`accordion-collapse collapse ${openItem === '2' ? 'show' : ''}`}
        >
          <div className="accordion-body">
            <strong>
              <ul>
                <li>Contact 1</li>
                <li>Contact 2</li>
                <li>Contact 3</li>
              </ul>
            </strong>
          </div>
        </div>
      </div>

      {/* Item 3 */}
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button
            className={`accordion-button ${openItem === '3' ? '' : 'collapsed'}`}
            type="button"
            onClick={() => toggleItem('3')}
          >
            Sales
          </button>
        </h2>
        <div
          className={`accordion-collapse collapse ${openItem === '3' ? 'show' : ''}`}
        >
          <div className="accordion-body">
            <strong>
              <ul>
                <li>Contact 1</li>
                <li>Contact 2</li>
                <li>Contact 3</li>
              </ul>
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomAccordion;
