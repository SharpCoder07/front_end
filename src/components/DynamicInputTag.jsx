import React, { useEffect } from 'react';
import { useFieldArray } from 'react-hook-form';
import { IoMdAdd } from "react-icons/io";
import { LuMinus } from "react-icons/lu";

const DynamicInputTag = ({ control, register, errors }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "values",
  });

  useEffect(() => {
    if (fields.length === 0) {
      append({ value: '' });
    }
  }, [fields.length, append]);

  return (
    <>
      {fields.map((field, index) => (
        <div key={field.id} className="input-group mb-3">
          <input
            type="text"
            className={`form-control ${errors?.values?.[index]?.value ? "is-invalid" : ""}`}
            {...register(`values.${index}.value`, {
              required: `Input field ${index + 1} is required`,
            })}
            defaultValue={field.value}
            placeholder={`Input ${index + 1}`}
          />
          <button
            type="button"
            className={`btn btn-sm ${index === 0 ? 'btn-outline-success' : 'btn-outline-danger'}`}
            onClick={index === 0 ? () => append({ value: '' }) : () => remove(index)}
            title={index === 0 ? "Add" : "Remove"}
          >
            {index === 0 ? <IoMdAdd size={18} /> : <LuMinus size={18} />}
          </button>
          {errors?.values?.[index]?.value && (
            <div className="invalid-feedback d-block">
              {errors.values[index].value.message}
            </div>
          )}
        </div>
      ))}
    </>
  );
};

export default DynamicInputTag;
