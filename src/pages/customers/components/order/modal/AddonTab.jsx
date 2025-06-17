import { Card, Button, Row, Col } from 'react-bootstrap';
import { BsPencil } from 'react-icons/bs';
import { DateFormat, DateTimeFormat } from '../../../../../utils/DateFormat';

const AddonTab = ({ product, handleEdit }) => {
  const addons = product.children || [];

  return (
    <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
      {addons.length > 0 ? (
        <Row className="g-3">
          {addons.map((child) => (
            <Col md={6} key={child.id}>
              <Card className="shadow-sm h-100">
                <Card.Body className="p-3 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h6 className="mb-0">
                        <strong>Order ID:</strong> {child.id}
                      </h6>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => handleEdit(child.id)}
                      >
                        <BsPencil className="me-1" />
                        Edit
                      </Button>
                    </div>
                    <div className="mb-1"><strong>Invoice:</strong> {child.invoice_no}</div>
                    <div className="mb-1"><strong>Start Date:</strong> {DateTimeFormat(child.start_date)}</div>
                    <div className="mb-1"><strong>Expiry Date:</strong> {DateFormat(child.expiry_date)}</div>
                    <div className="mb-1"><strong>Quantity:</strong> {child.quantity}</div>
                    <div><strong>HSN/SAC:</strong> {child.identification_code || '—'}</div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div className="text-muted text-center">No addons found.</div>
      )}
    </div>
  );
};

export default AddonTab;
