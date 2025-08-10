import React from 'react';

interface ProgressProps {
  value: number; // 0 to 100
}

const Progress: React.FC<ProgressProps> = ({ value }) => {
  return (
    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
      <div
        className="bg-blue-600 h-full"
        style={{ width: `${value}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span className="sr-only">{value}% Complete</span>
      </div>
    </div>
  );
};

export default Progress;