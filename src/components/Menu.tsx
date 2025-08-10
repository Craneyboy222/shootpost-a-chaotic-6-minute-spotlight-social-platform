import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import 'tailwindcss/tailwind.css';

type MenuProps = {
  items: Array<{ label: string, href: string }>;
};

const Menu: React.FC<MenuProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="relative">
      <button
        className="text-gray-500 hover:text-gray-700 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {isOpen && (
        <div className="absolute right-0 w-48 mt-2 bg-white border border-gray-200 rounded-md shadow-lg">
          <ul className="py-1">
            {items.map((item, index) => (
              <li key={index} className="">
                <a href={item.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Menu;