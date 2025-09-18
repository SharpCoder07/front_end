import React, { useMemo } from "react";
import Select from "react-select";
import { Controller } from "react-hook-form";
import ReactCountryFlag from "react-country-flag";
import { countries } from "country-codes-flags-phone-codes";

const CustomMobileNumberInput = ({
  register,
  name,
  control,
  errors,
  defaultCountryCode = "IN",
  defaultDialCode = "+91",
  isRequired = false,
  placeholder,
  module = null,
}) => {
  // Prepare country list
  const countryList = useMemo(() => {
    return [...countries]
      .sort((a, b) => {
        if (a.code === "IN") return -1;
        if (b.code === "IN") return 1;
        return a.name.localeCompare(b.name);
      })
      .map((c) => ({
        value: c.code,
        label: `${c.name} (${c.dialCode})`,
        dialCode: c.dialCode,
        name: c.name,
      }));
  }, []);

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      minWidth: 110,
      fontSize: 14,
      height: 42,
      borderColor: state.isFocused ? "#3b82f6" : "#d1d5db",
      boxShadow: state.isFocused ? "0 0 0 1px #3b82f6" : "none",
      "&:hover": { borderColor: state.isFocused ? "#3b82f6" : "#9ca3af" },
      borderRadius: "6px 0 0 6px",
      borderRight: "none",
    }),
    valueContainer: (p) => ({ ...p, padding: "0 8px", height: "100%", display: "flex", alignItems: "center" }),
    menu: (p) => ({ ...p, width: 300, zIndex: 10 }),
  };

  const FlagWithDial = ({ iso, dial }) => (
    <div style={{ display: "flex", alignItems: "center" }}>
      <ReactCountryFlag countryCode={iso} svg style={{ width: "1.2em", height: "1.2em", marginRight: 6 }} />
      <span>{dial}</span>
    </div>
  );

  const formatOptionLabel = (option) => (
    <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
      <ReactCountryFlag countryCode={option.value} svg style={{ width: "1.2em", height: "1.2em", marginRight: 8 }} />
      <span style={{ flex: 1 }}>{option.name}</span>
      <span style={{ color: "#6b7280", fontSize: "0.9em" }}>{option.dialCode}</span>
    </div>
  );

  return (
    <div className="form-group col-12 mx-auto mb-0">
      <div style={{ display: "flex", alignItems: "stretch" }}>
        {/* Country selector */}
        <Controller
          name={module ? `${module}.country_code` : "country_code"}
          control={control}
          defaultValue={defaultDialCode} // Always default, safe for edit and create
          rules={{ required: isRequired ? "Country code is required" : false }}
          render={({ field }) => {
            const selectedOption =
              countryList.find((c) => c.dialCode === field.value) ||
              countryList.find((c) => c.value === defaultCountryCode);

            return (
              <Select
                options={countryList}
                value={selectedOption || null}
                onChange={(val) => field.onChange(val?.dialCode || defaultDialCode)}
                formatOptionLabel={formatOptionLabel}
                styles={customStyles}
                components={{
                  SingleValue: ({ data }) => <FlagWithDial iso={data.value} dial={data.dialCode} />,
                }}
                isSearchable
              />
            );
          }}
        />

        {/* Mobile number input */}
        <input
          type="tel"
          {...register(name, {
            required: isRequired ? `The ${name} field is required` : false,
            pattern: { value: /^[0-9]{10}$/, message: "Please enter a valid 10-digit mobile number" },
          })}
          maxLength="12"
          className="form-control"
          style={{ height: 42, borderLeft: "none", borderRadius: "0 6px 6px 0" }}
          placeholder={placeholder || `Enter ${name.replace(/_/g, " ")}`}
        />
      </div>

      {(errors?.country_code || errors?.[name]) && (
        <div className="mt-1">
          {errors?.country_code && <p className="text-danger small mb-0">{errors.country_code.message}</p>}
          {errors?.[name] && <p className="text-danger small mb-0">{errors[name].message}</p>}
        </div>
      )}
    </div>
  );
};

export default CustomMobileNumberInput;
