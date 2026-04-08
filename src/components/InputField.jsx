import React from 'react';
import './InputField.css';

const InputField = ({ label, type = 'text', value, onChange, placeholder, required, name, className = '' }) => {
  return (
    <div className={`input-wrapper ${className}`}>
      <label className="input-label">
        {label}
        {required && <span className="required-star">*</span>}
      </label>
      <input 
        type={type} 
        value={value} 
        onChange={onChange}
        placeholder={placeholder}
        className="input-field"
        name={name}
        required={required}
      />
    </div>
  );
};

export default InputField;
