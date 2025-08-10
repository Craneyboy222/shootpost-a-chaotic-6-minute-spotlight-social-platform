import React from 'react';
import 'tailwindcss/tailwind.css';

type BreadcrumbProps = {
  items: Array<{ label: string, href: string }>;
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex p-4 bg-gray-100 rounded-md" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        {items.map((item, index) => (
          <li key={index} className="inline-flex items-center">
            <a href={item.href} className="text-sm font-medium text-gray-700 hover:text-gray-900">
              {item.label}
            </a>
            {index < items.length - 1 && (
              <svg
                className="w-4 h-4 mx-1 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 01-1.414-1.414L10.586 8 5.879 3.293a1 1 0 011.414-1.414l5.707 5.707a1 1 0 010 1.414l-5.707 5.707z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;