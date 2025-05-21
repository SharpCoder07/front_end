import React, { useState } from 'react';
import { IoMdAdd } from "react-icons/io";
import { LuMinus } from "react-icons/lu";

const DynamicInputTag = ({ register, errors }) => {
    const [inputs, setInputs] = useState([{ id: Date.now() }]);

    const addInput = () => {
        setInputs([...inputs, { id: Date.now() }]);
    };

    const removeInput = (id) => {
        if (inputs.length > 1) {
            setInputs(inputs.filter(input => input.id !== id));
        }
    };

    return (
        <>
            {inputs.map((input, index) => (
                <div key={input.id} className="input-group mb-2">
                    <input
                        type="text"
                        className={`form-control ${errors?.value?.[index]?.key ? "is-invalid" : ""}`}
                        placeholder="Key"
                        {...register(`value.${index}.key`, { required: 'Key is required' })}
                    />
                    <input
                        type="text"
                        className={`form-control ms-2 ${errors?.value?.[index]?.value ? "is-invalid" : ""}`}
                        placeholder="Value"
                        {...register(`value.${index}.value`, { required: 'Value is required' })}
                    />
                    <button
                        type="button"
                        className={`btn btn-sm d-flex align-items-center justify-content-center ms-2 ${index === 0 ? 'btn-outline-success' : 'btn-outline-danger'}`}
                        onClick={index === 0 ? addInput : () => removeInput(input.id)}
                    >
                        {index === 0 ? <IoMdAdd size={18} /> : <LuMinus size={18} />}
                    </button>
                </div>
            ))}
        </>
    );
};

export default DynamicInputTag;
