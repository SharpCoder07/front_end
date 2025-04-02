import React, { useState } from 'react';

const Filters = ({ filterFields, onApplyFilters }) => {
    const [filters, setFilters] = useState({});

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        onApplyFilters(filters); // ✅ Pass filters back to parent
    };

    return (
        <div className="dropdown">
            <button
                className="btn btn-sm btn-white"
                type="button"
                data-bs-toggle="dropdown"
                data-bs-auto-close="true"
                aria-haspopup="true"
            >
                <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
            </button>
            <form className="dropdown-menu dropdown-menu-end dropdown-menu-card" onSubmit={handleFilterSubmit} style={{ width: '550px' }}>
                <div className="card-header">
                    <h4 className="card-header-title">Filters</h4>
                </div>
                <div className="card-body">
                    <div className="list-group list-group-flush mt-n4">
                        <div className="row">
                        {filterFields.map((field) => (
                            <div key={field.name} className="mt-3 col-12 col-md-6">
                                <input
                                    type="text"
                                    className="form-control"
                                    name={field.name}
                                    value={filters[field.name] || ''}
                                    onChange={handleInputChange}
                                    placeholder={field.placeholder}
                                />
                            </div>
                        ))}
                        </div>
                    </div>
                </div>
                <div className="card-footer">
                    <button className="btn btn-sm btn-primary me-2" type="submit">Apply</button>
                    <button className="btn btn-sm btn-danger" onClick={() => setFilters({})} type="submit">Reset</button>
                </div>
            </form>
        </div>
    );
};

export default Filters;
