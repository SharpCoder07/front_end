import { Pie } from 'react-chartjs-2';
import ChartLoader from '../../components/ChartLoader';

const CustomerPieChart = ({ customerPieChartData }) => {
    if (!Array.isArray(customerPieChartData) || customerPieChartData.length === 0) {
        return <ChartLoader />;
    }

    const labels = customerPieChartData[0].label || [];
    const values = customerPieChartData[0].value || [];

    const pieData = {
        labels: labels,
        datasets: [
            {
                data: values,
                backgroundColor: [
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 99, 132, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };
    const pieOptions = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: 'Customer Distribution by Order Purchase' },
        },
    };

    return (
        <div>
            <Pie data={pieData} options={pieOptions} height={200} />
        </div>
    );
};

export default CustomerPieChart;
