import React, { useState } from 'react';

interface FilterProps {
  options: string[];
  onFilter: (selectedOptions: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilter }) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleToggleOption = (option: string) => {
    setSelectedOptions((prevOptions) => {
      const isSelected = prevOptions.includes(option);
      const newOptions = isSelected
        ? prevOptions.filter((o) => o !== option)
        : [...prevOptions, option];
      onFilter(newOptions);
      return newOptions;
    });
  };

  return (
    <div className="flex flex-wrap">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => handleToggleOption(option)}
          className={`m-1 p-2 rounded ${selectedOptions.includes(option) ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;
