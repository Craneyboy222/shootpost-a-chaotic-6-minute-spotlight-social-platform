import React from 'react';
import { AiOutlineCheckCircle } from 'react-icons/ai';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className="fixed bottom-4 right-4 max-w-sm bg-gray-800 text-white rounded-md shadow-lg p-4 flex items-center"
      role="status"
    >
      <AiOutlineCheckCircle className="mr-2" />
      <span>{message}</span>
    </div>
  );
};

export default Toast;