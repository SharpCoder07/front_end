import React from 'react';
import { Controller } from 'react-hook-form';
import Select from 'react-select';

const SelectTag = React.memo(({ name, control, options, label, onChange, isRequired = false, errors }) => {
  const hasError = errors?.[name];
  return (
    <Controller
    name={name}
    control={control}
    rules={isRequired ? { required: `The ${label} field is required.` } : {}}
    render={({ field }) => (
      <Select
        {...field}
        ref={null}
        options={options}
        classNamePrefix="react-select"
        className={`react-select-container ${hasError ? 'is-invalid' : ''}`}
        isClearable
        isSearchable
        value={options?.find(option => option?.value === field?.value) || null}
        onChange={selectedOption => {
          field.onChange(selectedOption ? selectedOption.value : null);
          onChange && onChange(selectedOption);
        }}
        placeholder={label ? `Select ${label}` : "Select"}
      />
    )}
  />
  );
});

export default SelectTag;