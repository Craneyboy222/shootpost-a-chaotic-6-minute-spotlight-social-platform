import React from 'react';

interface SortProps {
  options: { value: string; label: string }[];
  onSort: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSort }) => {
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSort(e.target.value);
  };

  return (
    <div className="flex items-center">
      <label htmlFor="sort" className="mr-2">Sort by:</label>
      <select
        id="sort"
        onChange={handleSortChange}
        className="p-2 border border-gray-300 rounded"
        aria-label="Sort"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
