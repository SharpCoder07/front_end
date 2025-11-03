const Dropdown = ({ value, options, onChange, width = "120px", name }) => (
    <select
        className="form-select form-select-sm stylish-select"
        style={{ width, borderRadius: "8px", fontWeight: "500" }}
        value={value}
        name={name}
        onChange={(e) => onChange(e.target.value)}
    >
        {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
                {opt.label}
            </option>
        ))}
    </select>
);

export default Dropdown;