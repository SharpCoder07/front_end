import { Modal, Button, Badge, Row, Col, OverlayTrigger, Tooltip } from 'react-bootstrap';
import {
  FaBarcode,
  FaCalendarAlt,
  FaBoxes,
  FaClipboard,
  FaFileInvoice,
  FaIndustry,
  FaStore,
  FaCreditCard,
  FaTag,
  FaGlobe
} from 'react-icons/fa';

const ViewCustomerOrder = ({ show, handleClose, order }) => {
  if (!order) return null;

  const renderTooltip = (text) => (
    <OverlayTrigger overlay={<Tooltip>{text}</Tooltip>}>
      <span className="text-truncate" style={{ maxWidth: '100%' }}>
        {text}
      </span>
    </OverlayTrigger>
  );

  const renderBadge = (text) =>
    <Badge bg="secondary" className="text-uppercase">{text || '-'}</Badge>;

  const formatDate = (date) =>
    date ? new Date(date).toLocaleDateString() : 'N/A';

  return (
    <Modal show={show} onHide={handleClose} size="md" centered>
      <Modal.Header closeButton className="bg-light">
        <div className="d-flex align-items-center justify-content-between w-100">
          <Modal.Title className="fw-bold mb-0">
            📦 Customer Order Details
          </Modal.Title>

          <div className="d-flex align-items-center me-4">
            <FaBarcode className="me-2 text-muted" />
            <strong>Order ID:</strong>&nbsp;{order?.id}
          </div>
        </div>
      </Modal.Header>

      <Modal.Body>
        {/* Customer Info */}
        <fieldset className="border rounded p-3 mb-4">
          <legend className="float-none w-auto px-2 h4 fw-semibold">🏢 Customer Information</legend>
          <Row>
            <Col md={12} className="mb-2">
              <FaIndustry className="me-2 text-muted" />
              <strong>Company:</strong> {renderTooltip(order?.customer?.company || 'N/A')}
            </Col>
            <Col md={12} className="mb-2">
              <FaClipboard className="me-2 text-muted" />
              <strong>Customer ID:</strong> {order?.customer_id}
            </Col>
          </Row>
        </fieldset>

        {/* Product Info */}
        <fieldset className="border rounded p-3 mb-4">
          <legend className="float-none w-auto px-2 h4 fw-semibold">🛒 Product Information</legend>
          <Row>
            <Col md={12} className="mb-2">
              <FaBarcode className="me-2 text-muted" />
              <strong>Product Name:</strong> {order?.product?.name || 'N/A'}
            </Col>
            <Col md={12} className="mb-2">
              <FaBoxes className="me-2 text-muted" />
              <strong>Quantity:</strong> {order?.quantity}
            </Col>
            <Col md={12} className="mb-2">
              <FaGlobe className="me-2 text-muted" />
              <strong>Domain/Tenant:</strong> {renderBadge(order?.domain_tenant)}
            </Col>
            <Col md={12} className="mb-2">
              <FaFileInvoice className="me-2 text-muted" />
              <strong>Invoice No:</strong> {order?.invoice_no || 'N/A'}
            </Col>
            <Col md={12} className="mb-2">
              <FaStore className="me-2 text-muted" />
              <strong>Vendor:</strong> {renderBadge(order?.vendor)}
            </Col>
            <Col md={12} className="mb-2">
              <FaCreditCard className="me-2 text-muted" />
              <strong>Payment Terms:</strong> {renderBadge(order?.payment_terms)}
            </Col>
            <Col md={8} className="mb-2">
              <FaTag className="me-2 text-muted" />
              <strong>Product Type:</strong> {renderBadge(order?.product_type)}
            </Col>
            <Col md={4} className="mb-2">
              <FaBarcode className="me-2 text-muted" />
              <strong>Product ID:</strong> {order?.product_id}
            </Col>
          </Row>
        </fieldset>

        {/* Dates */}
        <fieldset className="border rounded p-3 mb-4">
          <legend className="float-none w-auto px-2 h4 fw-semibold">📅 Dates</legend>
          <Row>
            <Col md={6} className="mb-2">
              <FaCalendarAlt className="me-2 text-muted" />
              <strong>Start Date:</strong> {formatDate(order?.start_date)}
            </Col>
            <Col md={6} className="mb-2">
              <FaCalendarAlt className="me-2 text-muted" />
              <strong>Expiry Date:</strong> {formatDate(order?.expiry_date)}
            </Col>
            <Col md={6} className="mb-2">
              <FaCalendarAlt className="me-2 text-muted" />
              <strong>No Of Days:</strong> {order?.days_to_go}
            </Col>
          </Row>
        </fieldset>

        {/* Status & Description */}
        <fieldset className="border rounded p-3">
          <legend className="float-none w-auto px-2 h4 fw-semibold">🔖 Other Information</legend>
          <Row className="mb-3">
            <Col md={6}>
              <strong>Status:</strong>{' '}
              <Badge bg={order?.status === 'active' ? 'success' : 'danger'}>
                {order?.status}
              </Badge>
            </Col>
          </Row>
          <Row>
            <Col xs={12} className="mb-3">
              <strong>Description:</strong>
              <div className="p-2 bg-light rounded border mt-1" style={{ minHeight: '50px' }}>
                {order?.description || 'N/A'}
              </div>
            </Col>
            <Col xs={12}>
              <strong>Remark:</strong>
              <div className="p-2 bg-light rounded border mt-1" style={{ minHeight: '50px' }}>
                {order?.remark || 'N/A'}
              </div>
            </Col>
          </Row>
        </fieldset>
      </Modal.Body>

      <Modal.Footer className="bg-light d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center ms-4">
          <FaCalendarAlt className="me-2 text-muted" />
          <strong>Created At:</strong>&nbsp;{new Date(order.createdAt).toLocaleString()} by {order?.createdBy?.name}
        </div>

        <Button variant="danger" size="sm" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>

    </Modal>
  );
};

export default ViewCustomerOrder;
