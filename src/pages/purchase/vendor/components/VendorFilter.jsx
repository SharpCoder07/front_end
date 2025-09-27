import { useState, useCallback, useRef } from "react";
import AsyncSelect from "react-select/async";
import { Dropdown } from "bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const VendorFilter = ({ fields, setFilters, fetchVendorFieldValues }) => {
    const dropdownRef = useRef(null);
    const [filterState, setFilterState] = useState({});
    const [selectedOptions, setSelectedOptions] = useState({});
    const [inputValues, setInputValues] = useState({});

    const closeDropdown = () => {
        const dropdown = Dropdown.getInstance(dropdownRef.current);
        if (dropdown) dropdown.hide();
    };

    const handleFieldChange = (fieldName, selectedOption, isMulti = false) => {
        const value = isMulti
            ? Array.isArray(selectedOption)
                ? selectedOption.map((o) => o.value)
                : []
            : selectedOption
                ? selectedOption.value
                : "";
        setFilterState((prev) => ({ ...prev, [fieldName]: value }));
        setSelectedOptions((prev) => ({ ...prev, [fieldName]: selectedOption || (isMulti ? [] : null) }));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFilterState((prev) => ({ ...prev, [name]: value }));
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        setFilters({ ...filterState });
        closeDropdown();
    };

    const handleReset = () => {
        setFilterState({});
        setSelectedOptions({});
        setFilters({});
        closeDropdown();
    };

    const loadOptions = useCallback(
        async (fieldName, inputValue, callback) => {
            try {
                const res = await fetchVendorFieldValues({ field: fieldName, search: inputValue });
                const options = res?.data?.vendorFieldValues?.map((item) => ({
                    value: item.value,
                    label: item.value,
                })) || [];
                console.log("Options", options);
                callback(options);
            } catch (err) {
                console.error(`Error loading options for ${fieldName}:`, err);
                callback([]);
            }
        },
        [fetchVendorFieldValues]
    );

    return (
        <div className="dropdown">
            <button
                ref={dropdownRef}
                className="btn btn-sm btn-white"
                type="button"
                data-bs-toggle="dropdown"
                data-bs-auto-close="outside"
            >
                <i className="fe fe-sliders me-1" /> Filter
            </button>

            <form className="dropdown-menu dropdown-menu-end dropdown-menu-card" onSubmit={handleFilterSubmit} style={{ width: 550 }}>
                <div className="card-header">
                    <h4 className="card-header-title">Filters</h4>
                </div>
                <div className="card-body">
                    <div className="row">
                        {fields.map((field) => (
                            <div key={field.name} className="col-12 col-md-6 mb-3">
                                {field.Dropdown === "yes" ? (
                                    <AsyncSelect
                                        isClearable
                                        placeholder={field.placeholder}
                                        value={selectedOptions[field.name] || null}
                                        loadOptions={(inputValue, callback) => loadOptions(field.name, inputValue, callback)}
                                        onChange={(opt) => handleFieldChange(field.name, opt, field.isMulti)}
                                        onInputChange={(val) => setInputValues((prev) => ({ ...prev, [field.name]: val }))}
                                        menuIsOpen={!!inputValues[field.name]}
                                    />
                                ) : field.DateDropdown === "yes" ? (
                                    <DatePicker
                                        selected={filterState[field.name] ? new Date(filterState[field.name]) : null}
                                        onChange={(date) => setFilterState((prev) => ({ ...prev, [field.name]: date }))}
                                        placeholderText={field.placeholder}
                                        className="form-control"
                                        dateFormat="dd-MM-yyyy"
                                    />
                                ) : (
                                    <input
                                        type="text"
                                        className="form-control"
                                        name={field.name}
                                        value={filterState[field.name] || ""}
                                        onChange={handleInputChange}
                                        placeholder={field.placeholder}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card-footer">
                    <button type="submit" className="btn btn-sm btn-primary me-2">Apply</button>
                    <button type="button" className="btn btn-sm btn-danger" onClick={handleReset}>Reset</button>
                </div>
            </form>
        </div>
    );
};

export default VendorFilter;
