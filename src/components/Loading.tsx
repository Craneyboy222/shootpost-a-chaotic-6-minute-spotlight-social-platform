import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

export const Loading: React.FC = () => (
  <div role="status" className="flex justify-center items-center py-4">
    <AiOutlineLoading3Quarters className="animate-spin text-2xl text-blue-500" aria-label="Loading" />
    <span className="ml-2 text-blue-500">Loading...</span>
  </div>
);