import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  unit?: string;
}

const Metric: React.FC<MetricProps> = ({ label, value, unit }) => {
  return (
    <div className="flex items-baseline">
      <div className="text-3xl font-bold mr-2">{value}</div>
      {unit && <div className="text-lg text-gray-500">{unit}</div>}
      <div className="ml-4 text-sm text-gray-500">{label}</div>
    </div>
  );
};

export default Metric;