import React, { useMemo } from "react";
import Select from "react-select";
import { Controller } from "react-hook-form";
import { countries } from "country-codes-flags-phone-codes";
import ReactCountryFlag from "react-country-flag";

const CustomMobileNumberInput = ({
  register,
  name,
  control,
  errors,
  defaultCountryCode = "IN", // ISO code fallback
  defaultDialCode = "+91",   // dial code fallback,
  isRequired = false,
  placeholder,
  module=null,
}) => {
  // 🔹 Build country list once
  const countryList = useMemo(
    () =>
      countries.map((c) => ({
        value: c.code,        // ISO code
        dialCode: c.dialCode, // +91
        name: c.name,         // India
      })),
    []
  );

  // 🔹 Custom styles for react-select
  const customStyles = useMemo(
    () => ({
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
      valueContainer: (p) => ({
        ...p,
        padding: "0 8px",
        height: "100%",
        display: "flex",
        alignItems: "center",
      }),
      // indicatorSeparator: () => ({ display: "none" }),
      menu: (p) => ({ ...p, width: 300, zIndex: 10 }),
    }),
    []
  );

  // 🔹 Reusable flag + dialcode
  const FlagWithDial = ({ iso, dial }) => (
    <div style={{ display: "flex", alignItems: "center" }}>
      <ReactCountryFlag
        countryCode={iso}
        svg
        style={{ width: "1.2em", height: "1.2em", marginRight: 6 }}
      />
      <span>{dial}</span>
    </div>
  );

  // 🔹 Full option renderer
  const formatOptionLabel = (option) => (
    <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
      <ReactCountryFlag
        countryCode={option.value}
        svg
        style={{ width: "1.2em", height: "1.2em", marginRight: 8 }}
      />
      <span style={{ flex: 1 }}>{option.name}</span>
      <span style={{ color: "#6b7280", fontSize: "0.9em" }}>
        {option.dialCode}
      </span>
    </div>
  );

  return (
    <div className="form-group col-12 mx-auto">
      <div style={{ display: "flex", alignItems: "stretch" }}>
        {/* Country selector */}
        <Controller
          name= {module ? `${module}.country_code` : "country_code"}
          control={control}
          defaultValue={defaultDialCode}
          rules={{ required: isRequired ? "Country code is required" : false }}
          render={({ field }) => {
            const selectedOption =
              countryList.find((c) => c.dialCode === field.value) ||
              countryList.find((c) => c.value === defaultCountryCode);

            return (
              <Select
                {...field}
                options={countryList}
                value={selectedOption || null}
                onChange={(val) => field.onChange(val?.dialCode)}
                formatOptionLabel={formatOptionLabel}
                styles={customStyles}
                isSearchable
                className={`react-select-container ${
                  errors?.country_code ? "is-invalid" : ""
                }`}
                components={{
                  SingleValue: ({ data }) => (
                    <FlagWithDial iso={data.value} dial={data.dialCode} />
                  ),
                }}
              />
            );
          }}
        />

        {/* Mobile number input */}
        <input
          type="tel"
          {...register(name, {
            required: isRequired ? "Mobile number is required" : false,
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Please enter a valid 10-digit mobile number",
            },
          })}
          maxLength="12"
          className="form-control"
          style={{
            height: 42,
            borderLeft: "none",
            borderRadius: "0 6px 6px 0",
          }}
          placeholder={`Enter ${placeholder || name.replace(/_/g, " ")}`}
        />
      </div>

      {/* Error messages */}
      {(errors?.country_code || errors?.[name]) && (
        <div className="mt-1">
          {errors?.country_code && (
            <p className="text-danger small mb-0">
              {errors.country_code.message}
            </p>
          )}
          {errors?.[name] && (
            <p className="text-danger small mb-0">{errors[name].message}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomMobileNumberInput;
