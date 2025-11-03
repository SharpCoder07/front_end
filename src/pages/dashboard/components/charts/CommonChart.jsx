import { Bar, Pie, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, Filler);

const CommonChart = ({ chartType, chartData, title }) => {
    if (!chartData) {
        return <div>Loading chart...</div>;
    }

    const colors = ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];

    let data;
    if (chartType === "pie") {
        // 🥧 Pie chart → one dataset with multiple slice colors
        data = {
            labels: chartData?.labels,
            datasets: [
                {
                    label: title,
                    data: chartData?.data,
                    backgroundColor: colors.slice(0, chartData?.labels?.length),
                    borderColor: '#fff',
                    borderWidth: 1,
                },
            ],
        };
    } else {
        // 📊 Bar / Line → multiple datasets (e.g. total, won, loss)
        const dataSets = Object.keys(chartData?.data || {}).map((key, index) => ({
            label: key,
            data: chartData?.data[key],
            backgroundColor: colors[index % colors.length],
            borderColor: colors[index % colors.length],
            borderWidth: 1,
            fill: false,
            tension: 0.4,   // smooth line
            pointHoverRadius: 6,
            pointRadius: 4,
        }));

        data = {
            labels: chartData?.labels,
            datasets: dataSets,
        };
    }

    const options = {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: title,
                font: { size: 16, weight: 'bold' },
                color: '#333',
            },
            legend: { display: true, position: "top" },
            tooltip: {
                callbacks: {
                    label: (tooltipItem) =>
                        `${tooltipItem.label}: ${tooltipItem.formattedValue}`,
                },
            },
        },
        scales:
            chartType !== "pie"
                ? {
                    x: { grid: { display: false } },
                    y: { beginAtZero: true },
                }
                : {},
    };

    switch (chartType) {
        case 'bar':
            return <Bar data={data} options={options} height={100}/>;
        case 'pie':
            return <Pie data={data} options={options} height={100}/>;
        case 'line':
            return <Line data={data} options={options} height={100}/>;
        default:
            return null;
    }
};




export default CommonChart;