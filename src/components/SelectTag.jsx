import React, { useState } from 'react'
import { Controller } from 'react-hook-form';
import Select from "react-select";

const SelectTag = (props) => {
    const [selectedValue, setSelectedValue] = useState(null);
    return (
        <Controller
            name={props.name}
            control={props.control}
            render={({ field }) => (
                <Select
                    {...field}
                    cacheOptions
                    defaultOptions
                    options={props.options}
                    onChange={(selectedOption) => {
                        setSelectedValue(selectedOption);
                        field.onChange(selectedOption ? selectedOption.value : null);
                    }}
                    value={selectedValue}
                    placeholder={`Select ${props.label}`}
                />
            )}
        />
    )
}

export default SelectTag