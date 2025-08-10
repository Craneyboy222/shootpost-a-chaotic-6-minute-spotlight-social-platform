import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const history = useHistory();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
    history.push(`/search?q=${query}`);
  };

  return (
    <div className="flex items-center">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="Search..."
        className="p-2 border border-gray-300 rounded-l"
        aria-label="Search"
      />
      <button
        onClick={handleSearch}
        className="p-2 bg-blue-500 text-white rounded-r"
      >
        Search
      </button>
    </div>
  );
};

export default Search;
