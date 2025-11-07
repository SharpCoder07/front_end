import React from 'react'
import { Chart } from 'react-chartjs-2';

const LeadLineChart = ({ weeklyLeadChartData }) => {
  if (!weeklyLeadChartData) {
    return <div>Loading chart...</div>;
  }

  const chartData = {
    labels: weeklyLeadChartData.map(item => item.label),
    datasets: [
      {
        label: 'Leads',
        data: weeklyLeadChartData.map(item => item.value),
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        tension: 0.4,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Weekly Leads',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div>
      <Chart type="line" data={chartData} options={chartOptions} height={200} />
    </div>
  )
}

export default LeadLineChart