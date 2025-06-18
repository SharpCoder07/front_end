import React from "react";
import { Form } from "react-bootstrap";
import { Controller, useFieldArray } from "react-hook-form";
import Select from "react-select";

// Memoized FieldRow component
const FieldRow = React.memo(
  ({ index, field, attributes, name, register, control, errors, onChange, onRemove, onAdd, isLastRow, canAddMore }) => {
    return (
      <div className="row mb-3" key={field.id}>
        {attributes.map((attribute, attrIndex) => (
          <div key={attrIndex} className={`${attribute.colClass || 'col-md-6'} mb-2`}>
            <Form.Group>
              {attribute.type === "select" ? (
                <Controller
                  name={`${name}.${index}.${attribute.name}`}
                  rules={{
                    required: attribute.required ? `The ${attribute.name} field is required.` : false,
                  }}
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <Select
                        {...field}
                        options={attribute.options}
                        getOptionLabel={(option) => option.name}
                        getOptionValue={(option) => option.id}
                        value={
                          attribute.options?.find(
                            (opt) =>
                              opt.value === field.value || opt.id === field.value
                          ) || null
                        } 
                        onChange={(option) => {
                            field.onChange(option?.value || option?.id || '');
                            onChange?.(option, attribute);
                        }}
                        isClearable={true}
                        className={error ? "is-invalid" : ""}
                        classNamePrefix="select"
                        placeholder={attribute.placeholder || "Select an option"}
                      />
                      {error && (
                        <div className="invalid-feedback d-block">{error.message}</div>
                      )}
                    </>
                  )}
                />
              ) : attribute.type === "checkbox" ? (
                <Form.Check
                  type="checkbox"
                  label={attribute.label}
                  {...register(`${name}.${index}.${attribute.name}`, {
                    required: attribute.required ? `The ${attribute.name} field is required.` : false,
                  })}
                  className={`form-check-input ${attribute.className || ""}`}
                  onChange={(e) => onChange?.(e.target.checked, attribute)}
                />
              ) : attribute.type === "radio" ? (
                <Form.Check
                  type="radio"
                  label={attribute.label}
                  value={attribute.value}
                  {...register(`${name}.${index}.${attribute.name}`, {
                    required: attribute.required ? `The ${attribute.name} field is required.` : false,
                  })}
                  className={`form-check-input ${attribute.className || ""}`}
                  onChange={(e) => onChange?.(e.target.checked, attribute)}
                />
              ) : attribute.type === "textarea" ? (
                <Form.Control
                  as="textarea"
                  rows={3}
                  {...register(`${name}.${index}.${attribute.name}`, {
                    required: attribute.required ? `The ${attribute.name} field is required.` : false,
                    maxLength: {
                      value: attribute.validationRules?.maxLength || 200,
                      message: `Maximum ${attribute.validationRules?.maxLength || 200} characters allowed.`,
                    },
                  })}
                  className={`form-control ${errors?.[name]?.[index]?.[attribute.name] ? "is-invalid" : ""} ${attribute.className || ""}`}
                  placeholder={attribute.placeholder || `Enter ${attribute.name}...`}
                />
              ) : (
                <>
                  <Form.Control
                    type={attribute.type || "text"}
                    {...register(`${name}.${index}.${attribute.name}`, {
                      required: attribute.required ? `The ${attribute.name} field is required.` : false,
                      maxLength: {
                        value: attribute.validationRules?.maxLength || 100,
                        message: `Maximum ${attribute.validationRules?.maxLength || 100} characters allowed.`,
                      },
                    })}
                    className={`form-control ${errors?.[name]?.[index]?.[attribute.name] ? "is-invalid" : ""} ${attribute.className || ""}`}
                    placeholder={attribute.placeholder || `Enter ${attribute.name}...`}
                  />
                  {errors?.[name]?.[index]?.[attribute.name] && (
                    <div className="invalid-feedback">
                      {errors[name][index][attribute.name].message}
                    </div>
                  )}
                </>
              )}
            </Form.Group>
          </div>
        ))}

        <div className="col-md-2 align-items-end">
          <div>
            {isLastRow && canAddMore && (
              <button
                type="button"
                className="btn btn-sm btn-primary me-2"
                onClick={onAdd}
              >
                <i className="bi bi-plus" /> Add
              </button>
            )}
            <button
              type="button"
              className="btn btn-sm btn-danger"
              onClick={() => onRemove(index)}
              disabled={index === 0}
            >
              <i className="bi bi-trash" /> Remove
            </button>
          </div>
        </div>
      </div>
    );
  }
);

export const DynamicFields = ({
  name = "",
  attributes,
  register,
  control,
  errors,
  onChange,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  const appendFields = () => {
    if (fields.length >= 10) return;
    const newGroup = attributes.reduce((acc, attr) => {
      acc[attr.name] = attr.defaultValue || "";
      return acc;
    }, {});
    append(newGroup);
  };

  const removeFields = (index) => {
    remove(index);
  };

  return (
    <div>
      {fields.map((field, index) => (
        <FieldRow
          key={field.id}
          index={index}
          field={field}
          attributes={attributes}
          name={name}
          register={register}
          control={control}
          errors={errors}
          onChange={onChange}
          onAdd={appendFields}
          onRemove={removeFields}
          isLastRow={index === fields.length - 1}
          canAddMore={fields.length < 10}
        />
      ))}
    </div>
  );
};
