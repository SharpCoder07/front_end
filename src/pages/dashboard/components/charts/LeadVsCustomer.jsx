import { Chart } from 'react-chartjs-2';

const LeadVsCustomer = ({ weeklyLeadChartData, weeklyCustomerChartData }) => {
  if (!weeklyLeadChartData || !weeklyCustomerChartData) {
    return <div>Loading chart...</div>;
  }

  const mixedData = {
    labels: weeklyLeadChartData.map(l => l.label),
    datasets: [
      {
        type: "bar",
        label: "Leads",
        data: weeklyLeadChartData.map(l => l.value),
        borderColor: "rgba(235, 54, 175, 1)",
        backgroundColor: "rgba(5, 195, 247, 0.75)",
        tension: 0.4,
      },
      {
        type: "bar",
        label: "Customers",
        data: weeklyCustomerChartData.map(c => c.value),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 1,
      },
    ],
  };

  const mixedOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Leads vs Customers (Weekly)",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div><Chart type="bar" data={mixedData} options={mixedOptions} height={200} /></div>
  )
}

export default LeadVsCustomer