import { IoSettingsOutline } from 'react-icons/io5';
import { useState, useRef } from 'react';
import { Dropdown } from 'bootstrap';

const ColumnSelector = ({ visibleColumns, setVisibleColumns }) => {
  const [tempCols, setTempCols] = useState(visibleColumns);
  const [selectAll, setSelectAll] = useState(false); // State for Select All checkbox
  const dropdownRef = useRef(null);

  const toggleColumn = (accessor) => {
    setTempCols((prev) =>
      prev.map((col) =>
        col.accessor === accessor ? { ...col, visible: !col.visible } : col
      )
    );
  };

  const toggleSelectAll = () => {
    setSelectAll(!selectAll);
    setTempCols((prev) =>
      prev.map((col) => ({ ...col, visible: !selectAll }))
    );
  };

  const applyVisibility = () => {
    setVisibleColumns(tempCols);
    const dropdown = Dropdown.getInstance(dropdownRef.current);
    dropdown?.hide();
  };

  return (
    <div className="dropdown">
      <button
        ref={dropdownRef}
        className="btn btn-sm btn-white"
        type="button"
        data-bs-toggle="dropdown"
        data-bs-auto-close="outside"
        aria-haspopup="true"
      >
        <IoSettingsOutline size={20} />
      </button>
      <form className="dropdown-menu dropdown-menu-end dropdown-menu-card">
        <div className="card-header">
          <h4 className="card-header-title">Select Columns</h4>
        </div>
        <div className="card-body">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="select-all"
              checked={selectAll}
              onChange={toggleSelectAll}
            />
            <label className="form-check-label" htmlFor="select-all">
              Select All
            </label>
          </div>
          <div className="row mt-2">
            {tempCols.map((col) =>
              col.accessor && col.Header ? (
                <div
                  key={col.accessor}
                  className={`col-6 ${visibleColumns.length > 16 ? 'col-md-4' : 'col-md-6'}`}
                >
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`col-${col.accessor}`}
                      checked={col.visible}
                      onChange={() => toggleColumn(col.accessor)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`col-${col.accessor}`}
                    >
                      {col.Header}
                    </label>
                  </div>
                </div>
              ) : null
            )}
          </div>
        </div>
        <div className="card-footer">
          <button
            type="button"
            className="btn btn-sm btn-primary me-2"
            onClick={applyVisibility}
          >
            Apply
          </button>
        </div>
      </form>
    </div>
  );
};

export default ColumnSelector;
