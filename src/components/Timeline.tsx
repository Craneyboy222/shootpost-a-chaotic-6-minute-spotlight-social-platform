import React from 'react';

interface TimelineItem {
  date: string;
  content: React.ReactNode;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      <div className="absolute left-2 top-0 h-full border-l-2 border-gray-200"></div>
      {items.map((item, index) => (
        <div key={index} className="relative pl-8 pb-8">
          <div className="absolute left-0 top-0 bg-blue-500 w-4 h-4 rounded-full"></div>
          <div className="text-sm text-gray-600">{item.date}</div>
          <div>{item.content}</div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;