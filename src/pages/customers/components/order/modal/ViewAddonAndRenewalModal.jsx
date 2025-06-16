import { Modal, Tabs, Tab } from 'react-bootstrap';
import AddonTab from './AddonTab';
import RenewalTab from './RenewalTab';

const ViewAddonAndRenewalModal = ({ show, handleClose, product, handleEdit, tab }) => {
    return (
        <Modal show={show} onHide={handleClose} size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Details - {product?.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Tabs defaultActiveKey={tab} id="product-details-tab" className='nav-justified card-header-tabs'>
                <Tab eventKey="addons" title="Addons">
                    <AddonTab product={product} handleEdit={handleEdit} />
                </Tab>
                <Tab eventKey="renewals" title="Renewals">
                    <RenewalTab product={product} handleEdit={handleEdit} />
                </Tab>
                </Tabs>
            </Modal.Body>
        </Modal>
    )
}

export default ViewAddonAndRenewalModal