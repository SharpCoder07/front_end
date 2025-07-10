import { Modal, Button } from 'react-bootstrap';
import { FaBarcode, FaCalendarAlt, FaBoxes, FaClipboard, FaFileInvoice, FaIndustry } from 'react-icons/fa';

const ViewCustomerOrder = ({ show, handleClose, order }) => {
  if (!order) return null;

  return (
    <Modal show={show} onHide={handleClose} size="md" centered>
      <Modal.Header closeButton>
        <Modal.Title>📦 Customer Order Details</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* Customer Info */}
        <fieldset className="border p-3 rounded mb-3">
          <legend className="float-none w-auto px-2 fw-bold h3">🏢 Customer Information</legend>
          <div className="row">
            <div className="col-md-6 mb-2">
              <FaIndustry className="me-2 text-primary" />
              <strong>Company:</strong> {order?.customer?.company || 'N/A'}
            </div>
            <div className="col-md-6 mb-2">
              <FaClipboard className="me-2 text-primary" />
              <strong>Customer ID:</strong> {order?.customer_id}
            </div>
          </div>
        </fieldset>

        {/* Product Info */}
        <fieldset className="border p-3 rounded mb-3">
          <legend className="float-none w-auto px-2 fw-bold h3">🛒 Product Information</legend>
          <div className="row">
            <div className="col-md-6 mb-2">
              <FaBarcode className="me-2 text-primary" />
              <strong>Product ID:</strong> {order?.product_id}
            </div>
             <div className="col-md-6 mb-2">
              <FaBarcode className="me-2 text-primary" />
              <strong>Order ID:</strong> {order?.id}
            </div>
            <div className="col-md-6 mb-2">
              <FaBarcode className="me-2 text-primary" />
              <strong>Product Name:</strong> {order?.product?.name || 'N/A'}
            </div>
            <div className="col-md-6 mb-2">
              <FaBoxes className="me-2 text-primary" />
              <strong>Quantity:</strong> {order?.quantity}
            </div>
            <div className="col-md-6 mb-2">
              <FaFileInvoice className="me-2 text-primary" />
              <strong>Invoice No:</strong> {order?.invoice_no || 'N/A'}
            </div>
            <div className="col-md-6 mb-2">
              <FaBoxes className="me-2 text-primary" />
              <strong>Product Type:</strong>{' '}
              <span className="badge bg-secondary text-uppercase">{order?.product_type}</span>
            </div>            
            <div className="col-md-6 mb-2">
              <FaBoxes className="me-2 text-primary" />
              <strong>Vendor:</strong>{' '}
              <span className="badge bg-secondary text-uppercase">{order?.vendor}</span>
            </div>            
            <div className="col-md-6 mb-2">
              <FaBoxes className="me-2 text-primary" />
              <strong>Domain/Tenant:</strong>{' '}
              <span className="badge bg-secondary text-uppercase">{order?.domain_tenant ?? '-'}</span>
            </div>
          </div>
          
        </fieldset>

        {/* Dates */}
        <fieldset className="border p-3 rounded mb-3">
          <legend className="float-none w-auto px-2 fw-bold h3">📅 Dates</legend>
          <div className="row">
            <div className="col-md-6 mb-2">
              <FaCalendarAlt className="me-2 text-primary" />
              <strong>Start Date:</strong> {order?.start_date ? new Date(order.start_date).toLocaleDateString() : 'N/A'}
            </div>
            <div className="col-md-6 mb-2">
              <FaCalendarAlt className="me-2 text-primary" />
              <strong>Expiry Date:</strong> {order?.expiry_date ? new Date(order.expiry_date).toLocaleDateString() : 'N/A'}
            </div>
            <div className="col-md-6 mb-2">
              <FaCalendarAlt className="me-2 text-primary" />
              <strong>Created At:</strong> {new Date(order.createdAt).toLocaleString()}
            </div>
          </div>
        </fieldset>

        {/* Status and Description */}
        <fieldset className="border p-3 rounded">
          <legend className="float-none w-auto px-2 fw-bold h3">🔖 Status & Description</legend>
          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>Status:</strong>{' '}
              <span className={`badge bg-${order?.status === 'active' ? 'success' : 'danger'}`}>
                {order?.status}
              </span>
            </div>
          </div>
          <div className="row">
            <div className="col-12 mb-2">
              <strong>Description:</strong>
              <div className="mt-1 p-2 bg-light rounded border" style={{ minHeight: '50px' }}>
                {order?.description || 'N/A'}
              </div>
            </div>
          </div>
        </fieldset>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="danger" className='btn-sm' onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ViewCustomerOrder;
