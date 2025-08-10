import React from 'react';
import { usePagination, DOTS } from '../hooks/usePagination';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import 'tailwindcss/tailwind.css';

type PaginationProps = {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalCount,
  pageSize,
  onPageChange
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    pageSize
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  return (
    <ul className="flex items-center justify-center mt-4 space-x-2">
      <li className="cursor-pointer" onClick={onPrevious} aria-label="Previous Page">
        <FaChevronLeft />
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="dots">&#8230;</li>;
        }

        return (
          <li
            key={index}
            className={`cursor-pointer ${currentPage === pageNumber ? 'text-blue-600' : ''}`}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </li>
        );
      })}
      <li className="cursor-pointer" onClick={onNext} aria-label="Next Page">
        <FaChevronRight />
      </li>
    </ul>
  );
};

export default Pagination;