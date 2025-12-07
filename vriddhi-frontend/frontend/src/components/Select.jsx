import React from 'react';

const Select = ({ options, value, onChange, className = '' }) => {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all duration-200 text-foreground ${className}`}
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
