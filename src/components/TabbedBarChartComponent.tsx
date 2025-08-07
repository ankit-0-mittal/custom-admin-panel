import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface TabData {
  label: string;
  value: number;
}

interface TabConfig {
  id: string;
  title: string;
  data: TabData[];
  color: string;
}

interface TabbedBarChartComponentProps {
  tabs: TabConfig[];
  mainTitle?: string;
}

const TabbedBarChartComponent: React.FC<TabbedBarChartComponentProps> = ({ 
  tabs, 
  mainTitle = "Performance Analytics" 
}) => {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || '');

  const activeTabData = tabs.find(tab => tab.id === activeTab) || tabs[0];

  const chartData = {
    labels: activeTabData?.data.map(item => item.label) || [],
    datasets: [
      {
        label: activeTabData?.title || 'Data',
        data: activeTabData?.data.map(item => item.value) || [],
        backgroundColor: [
          `rgba(${activeTabData?.color || '59, 130, 246'}, 0.8)`,
          `rgba(${activeTabData?.color || '16, 185, 129'}, 0.8)`,
          `rgba(${activeTabData?.color || '245, 158, 11'}, 0.8)`,
          `rgba(${activeTabData?.color || '139, 92, 246'}, 0.8)`,
          `rgba(${activeTabData?.color || '239, 68, 68'}, 0.8)`,
          `rgba(${activeTabData?.color || '99, 102, 241'}, 0.8)`,
          `rgba(${activeTabData?.color || '20, 184, 166'}, 0.8)`,
          `rgba(${activeTabData?.color || '245, 101, 101'}, 0.8)`,
          `rgba(${activeTabData?.color || '168, 85, 247'}, 0.8)`,
          `rgba(${activeTabData?.color || '236, 72, 153'}, 0.8)`,
          `rgba(${activeTabData?.color || '34, 197, 94'}, 0.8)`,
          `rgba(${activeTabData?.color || '251, 146, 60'}, 0.8)`,
        ],
        borderColor: [
          `rgba(${activeTabData?.color || '59, 130, 246'}, 1)`,
          `rgba(${activeTabData?.color || '16, 185, 129'}, 1)`,
          `rgba(${activeTabData?.color || '245, 158, 11'}, 1)`,
          `rgba(${activeTabData?.color || '139, 92, 246'}, 1)`,
          `rgba(${activeTabData?.color || '239, 68, 68'}, 1)`,
          `rgba(${activeTabData?.color || '99, 102, 241'}, 1)`,
          `rgba(${activeTabData?.color || '20, 184, 166'}, 1)`,
          `rgba(${activeTabData?.color || '245, 101, 101'}, 1)`,
          `rgba(${activeTabData?.color || '168, 85, 247'}, 1)`,
          `rgba(${activeTabData?.color || '236, 72, 153'}, 1)`,
          `rgba(${activeTabData?.color || '34, 197, 94'}, 1)`,
          `rgba(${activeTabData?.color || '251, 146, 60'}, 1)`,
        ],
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: activeTabData?.title || 'Chart',
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            // Check if the tab title contains '$' to determine if it's currency
            if (activeTabData?.title.includes('$')) {
              return `${label}: $${value.toLocaleString()}`;
            }
            return `${label}: ${value.toLocaleString()}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          callback: function(value: any) {
            // Check if the tab title contains '$' to determine if it's currency
            if (activeTabData?.title.includes('$')) {
              return `$${value.toLocaleString()}`;
            }
            return value.toLocaleString();
          }
        }
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold text-gray-800 mb-4">{mainTitle}</h2>
      
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-4 py-2 text-sm font-medium rounded-t-lg transition-all duration-200
              ${activeTab === tab.id 
                ? 'bg-blue-500 text-white border-b-2 border-blue-500' 
                : 'text-gray-600 hover:text-blue-500 hover:bg-gray-50'
              }
            `}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {/* Chart Content */}
      <div  style={{width:'100%'}}>
        {activeTabData && <Bar data={chartData} options={options} />}
      </div>
    </div>
  );
};

export default TabbedBarChartComponent;
