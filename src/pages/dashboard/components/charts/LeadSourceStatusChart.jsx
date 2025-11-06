import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

const generateColors = (count) => {
  const colors = [];
  for (let i = 0; i < count; i++) {
    colors.push(`hsl(${(i * 360) / count}, 70%, 60%)`);
  }
  return colors;
};

const LeadStatusVsSourceChart = ({ leadStatuses, leadCounts, height = 400 }) => {
  if (!leadStatuses || !leadCounts) return <div>Loading chart...</div>;

  const statusColors = generateColors(leadStatuses.length);

  const datasets = leadStatuses.map((status, statusIndex) => ({
    label: status,
    data: leadCounts.map((l) => l.counts[statusIndex] || 0),
    backgroundColor: statusColors[statusIndex],
  }));

  const chartData = {
    labels: leadCounts.map((l) => l.source),
    datasets,
  };

  const totalsPerSource = leadCounts.map((l) =>
    l.counts.reduce((sum, val) => sum + val, 0)
  );

  // Plugin to display totals at the end of each bar
  const totalPlugin = {
    id: "totals",
    afterDatasetsDraw: (chart) => {
      const { ctx, scales } = chart;
      chartData.labels.forEach((label, index) => {
        const meta = chart.getDatasetMeta(0); // first dataset
        const bar = meta.data[index];
        const x = scales.x.getPixelForValue(totalsPerSource[index]);
        const y = bar?.y || 0;
        ctx.save();
        ctx.font = "12px Arial";
        ctx.fillStyle = "#000";
        ctx.textAlign = "left";
        ctx.fillText(totalsPerSource[index], x + 5, y + 4);
        ctx.restore();
      });
    },
  };

  const chartOptions = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false, // allow custom height
    plugins: {
      title: { display: true, text: "Lead Sources vs Status" },
      tooltip: {
        callbacks: {
          label: (tooltipItem) =>
            `${tooltipItem.dataset.label}: ${tooltipItem.raw}`,
        },
      },
      legend: { position: "bottom" },
    },
    scales: {
      x: { stacked: true },
      y: {
        stacked: true,
        ticks: { autoSkip: false }, // keep label visible
      },
    },
    datasets: {
      bar: {
        barThickness: 20, // fixed bar thickness
        maxBarThickness: 25,
        minBarLength: 5,  // small bars still visible
      }
    }
  };


  return <Bar data={chartData} options={chartOptions} plugins={[totalPlugin]} height={height} />;
};

export default LeadStatusVsSourceChart;
