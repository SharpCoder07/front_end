import React, { useEffect, useRef, useState } from 'react';
import { Controller } from 'react-hook-form';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

// Utils
const toDigits = (v) => {
  if (v == null) return ''; // covers null & undefined
  return v.toString().replace(/\D/g, '');
};

const parseInitial = (value = '') => {
  const digits = toDigits(value);
  if (!digits) return { ui: '', iso: 'in' };
  if (digits.startsWith('91')) return { ui: digits, iso: 'in' };  // India
  if (digits.length === 10) return { ui: `91${digits}`, iso: 'in' }; // Local IN
  if (digits.length === 11 && digits.startsWith('0')) return { ui: `91${digits.slice(1)}`, iso: 'in' };
  return { ui: digits, iso: 'in' }; // Fallback
};

// Main Component
const MobileNumberInput = ({
  name,
  isRequired = false,
  error,
  control,
  isEdit = false,
}) => (
  <Controller
    name={name}
    control={control}
    rules={{
      required: isRequired ? `The ${name} field is required.` : false,
    }}
    render={({ field }) => (
      <PhoneField field={field} isEdit={isEdit} error={error} isRequired={isRequired} />
    )}
  />
);

// Input Field Component
const PhoneField = ({ field, isEdit, error, isRequired }) => {
  const initialized = useRef(false);
  const [uiValue, setUiValue] = useState('');
  const [iso2, setIso2] = useState('in');

  // Initial setup
  useEffect(() => {
    if (initialized.current) return;
    const { ui, iso } = parseInitial(field.value);
    setUiValue(ui);
    setIso2(iso);
    initialized.current = true;
  }, [field.value]);

  // Sync when form resets
  useEffect(() => {
    if (!initialized.current) return;
    const currentDigits = toDigits(uiValue);
    const fieldDigits = toDigits(field.value);
    if (fieldDigits !== currentDigits) {
      const { ui, iso } = parseInitial(field.value);
      setUiValue(ui);
      setIso2(iso);
    }
  }, [field.value]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <PhoneInput
      value={uiValue}
      country={iso2}
      onlyCountries={['in', 'ae']}
      preferredCountries={['in', 'ae']}
      enableSearch
      countryCodeEditable={isEdit}
      onChange={(val, data) => {
        const digits = toDigits(val);
        setUiValue(digits);
        if (data?.countryCode) setIso2(data.countryCode);
      }}
      onBlur={() => field.onChange(toDigits(uiValue))}
      placeholder="Enter phone number"
      inputClass={`form-control w-100 ${error ? 'is-invalid' : ''}`}
      inputProps={{ name: field.name, required: isRequired }}
    />
  );
};

export default MobileNumberInput;
