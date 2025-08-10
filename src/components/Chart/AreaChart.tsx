import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { useWindowSize } from '../../hooks/useWindowSize';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

interface AreaChartProps {
  data: number[];
  labels: string[];
  backgroundColor: string;
  borderColor: string;
  title: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, labels, backgroundColor, borderColor, title }) => {
  const { width } = useWindowSize();

  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data,
        fill: true,
        backgroundColor: backgroundColor,
        borderColor: borderColor,
        tension: 0.4,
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
            return `${context.label}: ${context.raw}`;
          }
        }
      },
      datalabels: {
        display: true,
        color: '#000',
        formatter: (value: number) => `${value}`,
      }
    },
    maintainAspectRatio: false,
    layout: {
      padding: 20
    },
    scales: {
      x: {
        grid: {
          display: false,
        }
      },
      y: {
        grid: {
          color: '#e0e0e0'
        },
        ticks: {
          stepSize: 20
        }
      }
    },
    aria: true,
    ariaLabel: title,
  };

  return (
    <div className="w-full h-full" role="img" aria-label={title}>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default AreaChart;
