import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import AsyncCreatableSelect from 'react-select/async-creatable';
import TagService from '../services/TagService';
import { handleApiError } from '../handlers/ValidationErrorHandler';

const Tags = ({ name, control, label, isRequired = false, errors, hasError = false }) => {
  const [options, setOptions] = useState([]);

  const fetchTagsOptions = async (input) => {
    try {
      const response = await TagService.list({ search: input });
      if (response?.status === 200) {
        const fetched = response?.data?.data.map(tag => ({
          label: tag.name,
          value: tag.id,
        }));
        setOptions(prev => {
          // Merge new options with existing ones, avoiding duplicates
          const newOptions = fetched.filter(
            f => !prev.some(p => p.value === f.value)
          );
          return [...prev, ...newOptions];
        });
        return fetched;
      }
      return [];
    } catch (error) {
      console.error('Error fetching tag options:', error);
      return [];
    }
  };

  const createNewTag = async (name) => {
    try {
      const response = await TagService.create({ data: { name } });
      if (response?.status === 201) {
        const tag = response?.data?.data;
        const newOption = { label: tag.name, value: tag.id };
        setOptions(prev => [...prev, newOption]);
        return newOption;
      }
      return null;
    } catch (error) {
      console.error('Error creating new tag:', error);
      handleApiError(error);
      return null;
    }
  };

  return (
    <div>
      <Controller
        name={name}
        rules={isRequired ? { required: `The ${label} field is required.` } : {}}
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <AsyncCreatableSelect
            {...field}
            isMulti
            cacheOptions
            defaultOptions
            loadOptions={fetchTagsOptions}
            classNamePrefix="react-select"
            className={`react-select-container ${hasError ? 'is-invalid' : ''}`}
            isClearable
            isSearchable
            onChange={(selectedOptions) => {
              const values = selectedOptions ? selectedOptions.map(option => option.value) : [];
              field.onChange(values);
            }}
            onCreateOption={async (newInputValue) => {
              const newOption = await createNewTag(newInputValue);
              if (newOption) {
                const currentValues = field.value || [];
                const newSelected = [...currentValues, newOption.value];
                field.onChange(newSelected);
              }
            }}
            value={options.filter(option => field.value?.includes(option.value))}
            placeholder={label ? `Select ${label}` : 'Type something and press enter...'}
          />
        )}
      />
      {hasError && <div className="invalid-feedback d-block">{errors[name]?.message}</div>}
    </div>
  );
};

export default Tags;