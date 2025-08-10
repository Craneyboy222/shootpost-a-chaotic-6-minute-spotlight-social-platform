import React from 'react';

type RadioProps = {
  label: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export const Radio: React.FC<RadioProps> = ({ label, name, value, checked, onChange }) => (
  <div className="flex items-center my-2">
    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
      aria-checked={checked}
    />
    <label htmlFor={name} className="ml-2 block text-sm text-gray-600">
      {label}
    </label>
  </div>
);