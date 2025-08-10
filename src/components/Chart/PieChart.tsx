import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { useWindowSize } from '../../hooks/useWindowSize';

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  data: number[];
  labels: string[];
  backgroundColors: string[];
  title: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, labels, backgroundColors, title }) => {
  const { width } = useWindowSize();
  
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: backgroundColors,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#333',
          font: {
            size: width < 600 ? 12 : 16
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${context.label}: ${context.raw}%`;
          }
        }
      },
      datalabels: {
        display: true,
        color: '#fff',
        formatter: (value: number) => `${value}%`,
      }
    },
    maintainAspectRatio: false,
    layout: {
      padding: 20
    },
    aria: true,
    ariaLabel: title,
  };

  return (
    <div className="w-full h-full" role="img" aria-label={title}>
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default PieChart;
