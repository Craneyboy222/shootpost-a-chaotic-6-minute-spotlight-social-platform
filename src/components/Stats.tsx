import React from 'react';

interface StatsProps {
  label: string;
  value: number;
}

const Stats: React.FC<StatsProps> = ({ label, value }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <div className="text-gray-500 text-sm">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
};

export default Stats;