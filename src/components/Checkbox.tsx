import React from 'react';

type CheckboxProps = {
  label: string;
  name: string;
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export const Checkbox: React.FC<CheckboxProps> = ({ label, name, checked, onChange }) => (
  <div className="flex items-center my-2">
    <input
      type="checkbox"
      name={name}
      id={name}
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
      aria-checked={checked}
    />
    <label htmlFor={name} className="ml-2 block text-sm text-gray-600">
      {label}
    </label>
  </div>
);