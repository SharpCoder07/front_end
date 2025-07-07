import { useState, useEffect } from 'react';
import AsyncSelect from 'react-select/async';
import { Controller } from 'react-hook-form';
import { Form } from 'react-bootstrap';

const AsyncSearchOrCreateField = ({
  name,
  label,
  control,
  register,
  setValue,
  errors,
  fetchOptions, // async function: inputText => [{ label, value }]
  placeholder = "Start typing...",
  defaultValue,
  validateCompanySelection
}) => {
  const [showInput, setShowInput] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [selected, setSelected] = useState(null);
  const [optionList, setOptionList] = useState([]);

   useEffect(() => {
    if (showInput && typedText.trim() === '') {
      setShowInput(false);
      setValue(name, '');
      setSelected(null);
    }
  }, [typedText, showInput, name, setValue]);

  useEffect(() => {
  if (defaultValue && !selected) {
    const init = {
      label: defaultValue?.label || defaultValue,
      value: defaultValue?.value || defaultValue,
    };
    setSelected(init);
    setTypedText(init.label);
    setValue(name, init.label);
  }
}, [defaultValue, selected, name, setValue]);


  const loadOptions = async (inputValue) => {
    const options = await fetchOptions(inputValue);
    setOptionList(options || []);

    if (options.length === 0 && inputValue.trim() !== '') {
      setShowInput(true);
      setTypedText(inputValue);
      setValue(name, inputValue);
      return [];
    }

    setShowInput(false);
    return options;
  };

  return (
    <Form.Group>
      {showInput ? (
        <Form.Control
          type="text"
          placeholder={`Enter ${label}`}
          {...register(name)}
          value={typedText}
          onChange={(e) => {
             const regex = /^[a-zA-Z0-9@_-]*$/;
            if (!regex.test(e.target.value)) {
              return;
            }
            setTypedText(e.target.value);
            setValue(name, e.target.value);

          }}
        />
      ) : (
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <AsyncSelect
              {...field}
              value={selected}
              loadOptions={loadOptions}
              onChange={(option) => {
                // ✅ Run validation if provided
                if (validateCompanySelection && option) {
                  const isValid = validateCompanySelection(option, optionList);
                  if (!isValid) {
                    setSelected(null);
                    field.onChange('');
                    setValue(name, '');
                    return;
                  }
                }

                setSelected(option);
                field.onChange(option ? option.label : '');
                setValue(name, option ? option.label : '');
              }}
              components={{
                DropdownIndicator: () => null,
                IndicatorSeparator: () => null,
              }}
              noOptionsMessage={() => "Type atleast 2 characters"}
              onInputChange={(input) => setTypedText(input)}
              isClearable
              placeholder={placeholder}
            />
          )}
        />
      )}
      {errors?.[name] && (
        <div className="invalid-feedback d-block">{errors?.[name]?.message}</div>
      )}
    </Form.Group>
  );
};

export default AsyncSearchOrCreateField;
