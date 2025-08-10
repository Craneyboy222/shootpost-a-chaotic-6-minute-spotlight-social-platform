import React from 'react';
import 'tailwindcss/tailwind.css';

type BadgeProps = {
  text: string;
  type?: 'success' | 'warning' | 'error';
};

const Badge: React.FC<BadgeProps> = ({ text, type = 'success' }) => {
  const baseStyle = 'px-2 py-1 rounded-full text-sm font-bold';
  const typeStyles = {
    success: 'bg-green-100 text-green-600',
    warning: 'bg-yellow-100 text-yellow-600',
    error: 'bg-red-100 text-red-600'
  };

  return <span className={`${baseStyle} ${typeStyles[type]}`}>{text}</span>;
};

export default Badge;