import React from 'react';
import { AiOutlineClose } from 'react-icons/ai';

interface AlertProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  return (
    <div
      className={`fixed top-4 right-4 max-w-sm rounded-md shadow-lg p-4 flex items-center bg-${type}-100 border-l-4 border-${type}-500`}
      role="alert"
    >
      <span className="flex-1 text-${type}-800">{message}</span>
      <button
        className="ml-4 text-${type}-800"
        onClick={onClose}
        aria-label="Close alert"
      >
        <AiOutlineClose />
      </button>
    </div>
  );
};

export default Alert;