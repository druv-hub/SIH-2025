import React from 'react';

const Input = ({ type = 'text', placeholder, value, onChange, label, className = '' }) => {
  const inputElement = (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all duration-200 placeholder:text-muted-foreground ${className}`}
    />
  );

  if (label) {
    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">{label}</label>
        {inputElement}
      </div>
    );
  }

  return inputElement;
};

export default Input;
