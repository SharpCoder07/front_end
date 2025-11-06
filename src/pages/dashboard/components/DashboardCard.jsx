// components/DashboardCard.jsx
import { Link } from 'react-router-dom';

const DashboardCard = ({ item, labelOptions }) => {
  return (
    <div className="col-12 col-lg-6 col-xl-3">
    <div className="card shadow-sm border-0 rounded-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h6 className="text-uppercase text-body-secondary mb-1">{item.title}</h6>
            <Link to={item.link} className="text-decoration-none">
              <h3 className="mb-0">{item.value}</h3>
            </Link>
          </div>
          <i className={`bi ${item.icon} text-${item.color} fs-1`}></i>
        </div>
        {item.status && (
          <div className="row text-center pt-2">
            {Object.entries(item.status).map(([label, count], i) => (
              <div key={i} className={`col ${i > 0 ? 'border-start' : ''}`}>
                <h6 className="text-uppercase text-body-secondary mb-1">{label}</h6>
                <div className={`${labelOptions.find(opt => opt.label === label)?.value || ''} fw-bold`}>
                  {count}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
  )
};

export default DashboardCard;
