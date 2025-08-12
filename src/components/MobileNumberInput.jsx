import React from 'react';
import { Controller } from 'react-hook-form';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

const MobileNumberInput = ({ name, isRequired = false, error, control }) => {
  const normalizePhoneNumber = (value) => {
    if (!value) return '';

    // If it's already in international format, return as-is
    if (value.startsWith('+')) return value;

    // If it's 10 digits, assume it's Indian and prepend 91
    if (value.length === 10) return `91${value}`;

    // If it starts with 91 and has more digits, return as-is
    if (value.startsWith('91') && value.length > 2) return value;

    // For any other case, return as-is (might want additional handling here)
    return value;
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: isRequired ? `The ${name} field is required.` : false }}
      render={({ field }) => {
        // Normalize the initial value
        const initialValue = normalizePhoneNumber(field.value || '');

        return (
          <>
            <PhoneInput
              {...field}
              ref={null}
              country="in"
              value={initialValue}
              enableSearch
              countryCodeEditable={false}
              preferredCountries={['in', 'ae']}
              onChange={(value, data) => {
                // Get just the digits (without + sign)
                const digits = value.replace(/\D/g, '');

                // If it's an Indian number, ensure it starts with 91
                let normalizedValue = value;
                if (data.countryCode === 'in' && !digits.startsWith('91')) {
                  normalizedValue = `91${digits.substring(data.dialCode.length - 1)}`;
                }

                field.onChange(normalizedValue);
              }}
              placeholder="Enter phone number"
              inputClass={`form-control w-100 ${error ? 'is-invalid' : ''}`}
              inputProps={{
                name,
                required: isRequired,
              }}
            />
          </>
        );
      }}
    />
  );
};

export default MobileNumberInput;