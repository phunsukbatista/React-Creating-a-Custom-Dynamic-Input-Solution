import React from 'react';

const DynamicInput = ({ config, value, onChange, error }) => {
    const { type, label, name, options, required } = config;

    // Render different input types based on config
    switch (type) {
        case 'text':
        case 'email':
        case 'number':
            return (
                <div className="form-group">
                    <label htmlFor={name}>{label}</label>
                    <input
                        type={type}
                        id={name}
                        name={name}
                        value={value}
                        onChange={(e) => onChange(e.target.name, e.target.value)}
                        required={required}
                        className="form-control"
                    />
                    {error && <span className="error">{error}</span>}
                </div>
            );

        case 'checkbox':
            return (
                <div className="form-group">
                    <label>
                        <input
                            type="checkbox"
                            name={name}
                            checked={value}
                            onChange={(e) => onChange(e.target.name, e.target.checked)}
                            required={required}
                        />
                        {label}
                    </label>
                    {error && <span className="error">{error}</span>}
                </div>
            );

        case 'dropdown':
            return (
                <div className="form-group">
                    <label htmlFor={name}>{label}</label>
                    <select
                        id={name}
                        name={name}
                        value={value}
                        onChange={(e) => onChange(e.target.name, e.target.value)}
                        required={required}
                        className="form-control"
                    >
                        <option value="">Select {label}</option>
                        {options.map((option, index) => (
                            <option key={index} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                    {error && <span className="error">{error}</span>}
                </div>
            );

        default:
            return null;
    }
};

export default DynamicInput;
