import React, { useState } from 'react';

interface RatingProps {
  maxRating: number;
  currentRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, currentRating, onRate }) => {
  const [hoveredRating, setHoveredRating] = useState(0);

  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            key={index}
            onClick={() => onRate(ratingValue)}
            onMouseEnter={() => setHoveredRating(ratingValue)}
            onMouseLeave={() => setHoveredRating(0)}
            className={`p-1 ${ratingValue <= (hoveredRating || currentRating) ? 'text-yellow-500' : 'text-gray-300'}`}
            aria-label={`Rate ${ratingValue} out of ${maxRating}`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
};

export default Rating;
