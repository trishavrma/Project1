function SelectField({
  label,
  name,
  value,
  options,
  onChange,
  required = false,
}) {
  return (
    <div className="form-group">
      <label>{label}</label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
      >
        <option value="">Select</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectField;