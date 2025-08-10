import React from 'react';
import { AiOutlineInfoCircle } from 'react-icons/ai';

interface NotificationProps {
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
}

const Notification: React.FC<NotificationProps> = ({ title, message, type }) => {
  return (
    <div className={`bg-${type}-100 border-l-4 border-${type}-500 text-${type}-700 p-4`} role="alert">
      <div className="flex">
        <div className="flex-shrink-0">
          <AiOutlineInfoCircle className="h-5 w-5" />
        </div>
        <div className="ml-3">
          <p className="text-sm font-medium">{title}</p>
          <p className="text-sm">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default Notification;