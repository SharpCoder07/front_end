import { Modal, Tab, Tabs } from 'react-bootstrap';
import BasicInfoTab from './tabs/BasicInfoTab';
import  BillingTab  from './tabs/BillingTab';
import  ProductsTab  from './tabs/ProductsTab';
import  EmployeesTab  from './tabs/EmployeesTab';
import  SubscriptionsTab  from './tabs/SubscriptionsTab';
// import CallLogTab from './tabs/CallLogTab';

const ViewCustomer = ({ show, handleClose, customer }) => {
  if (!customer) return null;

 return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Customer Details: {customer.company}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Tabs defaultActiveKey="basic" className="mb-3">
          <Tab eventKey="basic" title="Basic Info">
            <BasicInfoTab customer={customer} />
          </Tab>
          <Tab eventKey="billing" title="Billing Addresses">
            <BillingTab billingAddresses={customer.billingaddresses} />
          </Tab>
          <Tab eventKey="products" title="Products">
            <ProductsTab products={customer.products} />
          </Tab>
          <Tab eventKey="employees" title="Employees">
            <EmployeesTab employees={customer.employees} />
          </Tab>
          <Tab eventKey="subscriptions" title="Subscriptions">
            <SubscriptionsTab subscriptions={customer.subscriptions} />
          </Tab>
          {/* <Tab eventKey="calllog" title="CallLog">
            <CallLogTab callLogs={customer.products.flatMap(p => p.callLogs || [])}/>
          </Tab> */}
        </Tabs>
      </Modal.Body>
    </Modal>
  );
};

export default ViewCustomer;