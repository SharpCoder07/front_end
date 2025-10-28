import { Bar, Pie, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const CommonChart = ({ chartType, chartData }) => {
    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: true, position: 'top' },
            tooltip: {
                callbacks: {
                    label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw}`,
                },
            },
        },
        scales: chartType !== 'pie' ? {
            x: { grid: { display: true } },
            y: { beginAtZero: true },
        } : {},
    };

    const data = {
        labels: chartData?.labels,
        datasets: [
            {
                label: 'Count',
                data: chartData?.data,
                fill: chartType === 'line',
                backgroundColor: chartType === 'pie'
                    ? ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0']
                    : 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1.5,
                tension: 0.4,
            },
        ],
    };

    switch (chartType) {
        case 'bar':
            return <Bar data={data} options={chartOptions} />;
        case 'pie':
            return <Pie data={data} options={chartOptions} />;
        case 'line':
            return <Line data={data} options={chartOptions} />;
        default:
            return null;
    }
};


export default CommonChart;