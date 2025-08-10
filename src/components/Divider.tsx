import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return orientation === 'horizontal' ? (
    <hr className="my-4 border-t border-gray-300" />
  ) : (
    <div className="h-full w-px bg-gray-300 mx-2" />
  );
};

export default Divider;