import { useState, useCallback, useRef } from 'react';
import AsyncSelect from 'react-select/async';
import { Dropdown } from 'bootstrap';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Select from 'react-select';


const Filters = ({ filterFields, onApplyFilters, getFilterService, customerId = '' }) => {
    const [filters, setFilters] = useState({});
    const [selectedOptions, setSelectedOptions] = useState({});
    const [inputValues, setInputValues] = useState({});
    const dropdownRef = useRef(null);
    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({
            ...prev,
            [name]: value,
        }));
    }, []);

    const handleCheckboxChange = (event) => {
        const { name, checked } = event.target;
        setFilters((prevFilters) => ({
            ...prevFilters,
            [name]: checked ? 'yes' : 'no',
        }));
    };
  const handleFieldChange = useCallback((fieldName, selectedOption) => {
    const fieldMeta = filterFields.find(f => f.name === fieldName);
    const isMulti = fieldMeta?.isMulti || false;

    const value = isMulti
        ? Array.isArray(selectedOption)
            ? selectedOption.map(option => option.value)
            : []
        : selectedOption
            ? selectedOption.value
            : '';

    setFilters(prev => ({
        ...prev,
        [fieldName]: value,
    }));

    setSelectedOptions(prev => ({
        ...prev,
        [fieldName]: selectedOption || (isMulti ? [] : null),
    }));
}, [filterFields]);


    const closeDropdown = () => {
        if (dropdownRef.current) {
            const dropdown = Dropdown.getInstance(dropdownRef.current);
            if (dropdown) {
                dropdown.hide();
            }
        }
    };

    const handleFilterSubmit = useCallback(async (e) => {
        e.preventDefault();
        // const dateFields = filterFields.filter(field => field.DateDropdown === 'yes');
        const formateedFilters = {};
        console.log(filters);
        for (const key in filters) {
            if (key.startsWith('filters[')) {
                formateedFilters[key] = filters[key] || '';
            } else {
                formateedFilters[`filters[${key}]`] = filters[key] || '';
            }
        }
        setInputValues({});
        setSelectedOptions({});
        setFilters(formateedFilters);
        onApplyFilters(formateedFilters);
        closeDropdown();
    }, [filters, onApplyFilters,]);



    const handleReset = () => {
        const emptyFilters = {};
        setFilters(emptyFilters);
        setSelectedOptions({});
        onApplyFilters(emptyFilters);
        closeDropdown();
    };

    const loadOptions = useCallback(async (fieldName, inputValue, callback, service) => {
        try {
            const response = await service({
                field: fieldName,
                search: inputValue,
                id: customerId
            });

            if (response.data?.success && Array.isArray(response.data.data)) {
                const options = response.data.data.map((item) => {

                    if (item.company !== undefined) {
                        const useName = fieldName === 'customer_id';
                        return {
                            value: useName ? item.id : item.company,
                            label: item.company,
                        };
                    }

                    if (item.id !== undefined && item.name !== undefined) {
                        const useName = fieldName === 'name';
                        return {
                            value: useName ? item.name : item.id,
                            label: item.name,
                        };
                    }

                    else {
                        return {
                            value: item[fieldName],
                            label: item[fieldName],
                        };
                    }
                });

                callback(options);
            } else {
                callback([]);
            }
        } catch (error) {
            console.error(`Error fetching ${fieldName} options:`, error);
            callback([]);
        }
    }, [customerId]);

    const renderField = (field) => {
        const matchedField = filterFields.find(f => f.name === field.name);
        if (matchedField.options && matchedField.Dropdown === 'yes') {
            return (
                <div className="form-group mb-0">
                    <Select
                        className="basic-single"
                        classNamePrefix="select"
                        name={field.name}
                        value={matchedField.options.find(option => option.value === (filters[field.name] || '')) || null}
                        onChange={(selectedOption) => {
                            handleInputChange({
                                target: {
                                    name: field.name,
                                    value: selectedOption ? selectedOption.value : ''
                                }
                            });
                        }}
                        options={matchedField.options}
                        placeholder={`Select ${field.placeholder}`}
                        isClearable
                        cacheOptions
                    />
                </div>
            );
        }

        if (matchedField?.Checkbox === 'yes') {
            return (
                <div className="form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id={`checkbox-${field.name}`}
                        name={field.name}
                        checked={filters[field.name] === 'yes'}
                        onChange={handleCheckboxChange}
                    />
                    <label className="form-check-label" htmlFor={`checkbox-${field.name}`}>
                        {field.placeholder}
                    </label>
                </div>
            );
        }

        if (matchedField?.Dropdown === 'yes') {
            const isMulti = field.isMulti || false;
            return (
                <AsyncSelect
                    isClearable
                    placeholder={field.placeholder}
                    value={selectedOptions[field.name] || null}
                    loadOptions={(inputValue, callback) =>
                        loadOptions(field.name, inputValue, callback, getFilterService)
                    }
                    cacheOptions
                    className="react-select-container"
                    classNamePrefix="react-select"
                    isMulti={isMulti}
                    onInputChange={(newValue) => {
                        setInputValues((prev) => ({
                            ...prev,
                            [field.name]: newValue,
                        }));
                        return newValue;
                    }}
                    onChange={(selectedOption) => {
                        console.log('Selected Option:', selectedOption);
                        handleFieldChange(field.name, selectedOption);
                    }}
                    components={{
                        DropdownIndicator: () => null,
                        IndicatorSeparator: () => null,
                    }}
                    menuIsOpen={!!inputValues[field.name]}
                />
            );
        }

        if (matchedField?.DateDropdown === 'yes') {
            return (
                <div className="form-group mb-0">
                    <DatePicker
                        selected={filters[field.name] ? new Date(filters[field.name]) : null}
                        onChange={(date) => {
                            console.log('Selected Date:', date);
                            setFilters((prev) => ({
                                ...prev,
                                [field.name]: date ?? '',
                            }));
                        }}
                        placeholderText={field.placeholder || (field.name === 'start_date' ? 'Start Date' : 'End Date')}
                        className="form-control custom-datepicker"
                        dateFormat="dd-MM-yyyy"
                        style={{ width: '100%' }}
                    />
                </div>
            );
        }

        return (
            <input
                type="text"
                className="form-control"
                name={field.name}
                value={filters[field.name] || ''}
                onChange={handleInputChange}
                placeholder={field.placeholder}
            />
        );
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
                <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
            </button>
            <form
                className="dropdown-menu dropdown-menu-end dropdown-menu-card"
                onSubmit={handleFilterSubmit}
                style={{ width: '550px' }}
            >
                <div className="card-header">
                    <h4 className="card-header-title">Filters</h4>
                </div>
                <div className="card-body">
                    <div className="list-group list-group-flush mt-n4">
                        <div className="row">
                            {filterFields.map((field) => (
                                <div key={field.name} className="mt-3 col-12 col-md-6">
                                    {renderField(field)}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="card-footer">
                    <button className="btn btn-sm btn-primary me-2" type="submit">
                        Apply
                    </button>
                    <button className="btn btn-sm btn-danger" type="button" onClick={handleReset}>
                        Reset
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Filters;
