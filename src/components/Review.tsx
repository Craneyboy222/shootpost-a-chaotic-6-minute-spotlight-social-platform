import React from 'react';

interface ReviewProps {
  username: string;
  reviewText: string;
  rating: number; // 1 to 5
}

const Review: React.FC<ReviewProps> = ({ username, reviewText, rating }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-4">
      <div className="flex items-center mb-2">
        <span className="font-bold text-gray-900 mr-2">{username}</span>
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`h-5 w-5 ${i < rating ? 'text-yellow-500' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.062 3.27a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.063 3.27c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.84-.197-1.54-1.118l1.063-3.27a1 1 0 00-.364-1.118L2.171 8.697c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.062-3.27z" />
            </svg>
          ))}
        </div>
      </div>
      <p className="text-gray-700">{reviewText}</p>
    </div>
  );
};

export default Review;