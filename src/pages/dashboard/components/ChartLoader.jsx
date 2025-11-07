// src/components/ChartLoader.jsx
const ChartLoader = ({ message = "Loading chart..." }) => {
  return (
    <div className="d-flex align-items-center justify-content-center" style={{ height: 200 }}>
      <span className="text-muted">{message}</span>
    </div>
  );
};

export default ChartLoader;
