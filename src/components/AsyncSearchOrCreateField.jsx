import { useState, useEffect, useMemo } from 'react';
import AsyncSelect from 'react-select/async';
import { Controller } from 'react-hook-form';
import { Form } from 'react-bootstrap';
import debounce from 'lodash.debounce';
import { toProperCase } from '../utils/ProperCase';

const AsyncSearchOrCreateField = ({
  name,
  label,
  control,
  register,
  setValue,
  errors,
  fetchOptions,
  placeholder = 'Start typing...',
  defaultValue,
  validateCompanySelection
}) => {
  const [showInput, setShowInput] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [selected, setSelected] = useState(null);

  // initialize from defaultValue
  useEffect(() => {
    if (defaultValue && !selected) {
      const init = {
        label: defaultValue.label ?? defaultValue,
        value: defaultValue.value ?? defaultValue
      };
      setSelected(init);
      setTypedText(init.label);
      setValue(name, init.label);
    }
  }, [defaultValue, selected, name, setValue]);

  // if we switch into "free‑text" mode, clear when user erases
  useEffect(() => {
    if (showInput && typedText.trim() === '') {
      setShowInput(false);
      setValue(name, '');
      setSelected(null);
    }
  }, [typedText, showInput, name, setValue]);

  // debounce fetchOptions into a React‑select–compatible loadOptions
const loadOptions = useMemo(() => {
  // leading: true fires on first call immediately,
  // trailing: true fires again after the wait period if more keys were pressed
  const fn = debounce(
    (inputText, callback) => {
      fetchOptions(inputText).then(options => {
        if (options.length === 0 && inputText.trim() !== '') {
          setShowInput(true);
          setTypedText(inputText);
          setValue(name, inputText);
          callback([]);
        } else {
          setShowInput(false);
          callback(options);
        }
      });
    },
    300,
    { leading: true, trailing: true }
  );

  return (inputText, callback) => {
    fn(inputText, callback);
  };
}, [fetchOptions, name, setValue]);

  return (
    <Form.Group>
      {showInput ? (
        <Form.Control
          type="text"
          placeholder={`Enter ${label}`}
          {...register(name, {
            required: `${label} field is required`,
            pattern: {
               value: /^[A-Za-z0-9@_\-.\s&]*$/,
              message: 'Only letters, numbers, @ _ - . and spaces allowed'
            }
          })}
          isInvalid={!!errors[name]}
          value={typedText}
          onChange={(e) => {
            const value = toProperCase(e.target.value);
            setTypedText(value);
            setValue(name, value);
          }}
        />
      ) : (
        <Controller
          name={name}
          control={control}
          rules={{ required: `${label} field is required` }}
          render={({ field }) => (
            <AsyncSelect
              {...field}
              inputRef={null}
              value={selected}
              loadOptions={loadOptions}
              onChange={option => {
                if (validateCompanySelection && option) {
                  const ok = validateCompanySelection(option);
                  if (!ok) {
                    setSelected(null);
                    field.onChange('');
                    setValue(name, '');
                    return;
                  }
                }
                setSelected(option);
                field.onChange(option?.label ?? '');
                setValue(name, option?.label ?? '');
              }}
              onInputChange={input => setTypedText(input)}
              cacheOptions
              defaultOptions
              isClearable
              placeholder={placeholder}
              components={{ DropdownIndicator: null, IndicatorSeparator: null }}
              noOptionsMessage={() => 'Type at least 2 characters'}
            />
          )}
        />
      )}

      {errors[name] && (
        <div className="invalid-feedback d-block">
          {errors[name].message}
        </div>
      )}
    </Form.Group>
  );
};

export default AsyncSearchOrCreateField;
