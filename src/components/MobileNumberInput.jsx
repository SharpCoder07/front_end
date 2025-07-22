import React from 'react';
import { Controller } from 'react-hook-form';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const MobileNumberInput = ({ name, isRequired = false, error, control }) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: isRequired ? `The ${name} field is required.` : false }}
      render={({ field }) => (
        <>
          <PhoneInput
            {...field}
            country="in"
            enableSearch
            preferredCountries={['in', 'ae']}
            onChange={(value) => field.onChange(value)} // ensure it updates RHF
            placeholder="Enter phone number"
            inputClass={`form-control w-100 ${error ? 'is-invalid' : ''}`}
            inputProps={{
              name,
              required: isRequired,
            }}
          />
          {error && <div className="invalid-feedback d-block">{error.message}</div>}
        </>
      )}
    />
  );
};

export default MobileNumberInput;
