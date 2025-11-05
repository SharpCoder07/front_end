import { Bar, Pie, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, Filler);

const CommonChart = ({ chartType, chartData, title, chartRef }) => {
    if (!chartData || chartData.length === 0) {
        return <p>No data to display for the pie chart.</p>;
    }
    const colors = ['#3366CC', '#DC3912', '#FF9900', '#109618', '#990099', '#0099C6', '#DD4477', '#66AA00', '#B82E2E', '#316395', '#994499', '#22AA99', '#AAAA11', '#6633CC'];



    let data;
    if (chartType === "pie") {
        const hasData = chartData?.data?.length > 0 && chartData?.data?.some(v => v > 0);
        const labels = hasData ? chartData.labels : ["No Data"];
        const dataValues = hasData ? chartData.data : [1];
        const bgColors = hasData
            ? colors.slice(0, chartData?.labels?.length)
            : ["#f5f5f5"];
        data = {
            labels: labels,
            datasets: [
                {
                    label: title,
                    data: dataValues,
                    backgroundColor: bgColors,
                    borderColor: hasData ? "#fff" : "#ccc",
                    borderWidth: 1,
                    fill: true,
                    tension: 0.4,
                    pointHoverRadius: 6,
                    pointRadius: 4,
                    pointBackgroundColor: hasData ? "#fff" : "#ccc",
                    pointBorderColor: hasData ? "#fff" : "#ccc",
                    pointBorderWidth: 1
                },
            ],
        };
    } else {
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
            return <Bar ref={chartRef} data={data} options={options} height={100} />;
        case 'pie':
            return <Pie ref={chartRef} data={data} options={options} height={100} />;
        case 'line':
            return <Line ref={chartRef} data={data} options={options} height={100} />;
        default:
            return null;
    }
};




export default CommonChart;