import { Card, Button, Row, Col } from 'react-bootstrap';
import { BsPencil } from 'react-icons/bs';
import { DateFormat, DateTimeFormat } from '../../../../../utils/DateFormat';

const RenewalTab = ({ product, handleEdit }) => {
    const renewals = product?.renewals || [];

    return (
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {renewals.length > 0 ? (
                <Row className="g-3">
                    {renewals.map((renewal) => (
                        <Col md={6} key={renewal.id}>
                            <Card className="shadow-sm h-100">
                                <Card.Body className="p-3 d-flex flex-column justify-content-between">
                                    <div>
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <h6 className="mb-0">
                                                <strong>Order ID:</strong> {renewal?.id}
                                            </h6>
                                            <Button
                                                variant="outline-primary"
                                                size="sm"
                                                onClick={() => handleEdit(renewal?.id)}
                                            >
                                                <BsPencil className="me-1" />
                                                Edit
                                            </Button>
                                        </div>
                                        <div className="mb-1"><strong>Invoice:</strong> {renewal?.invoice_no}</div>
                                        <div className="mb-1"><strong>Start Date:</strong> {DateTimeFormat(renewal?.start_date)}</div>
                                        <div className="mb-1"><strong>Expiry Date:</strong> {DateFormat(renewal?.expiry_date)}</div>
                                        <div className="mb-1"><strong>Quantity:</strong> {renewal?.quantity}</div>
                                        <div className="mb-1"><strong>Description:</strong> {renewal?.description}</div>
                                        <div><strong>HSN/SAC:</strong> {renewal?.identification_code || '—'}</div>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <div className="text-muted text-center">No renewals found.</div>
            )}
        </div>
    );
};

export default RenewalTab;
