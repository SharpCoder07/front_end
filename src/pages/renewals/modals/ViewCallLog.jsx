import LogsTable from '../../../components/LogsTable'
import { Modal} from 'react-bootstrap';


const ViewCallLog = ({allCallLogs, show, handleClose, customer}) => {
  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        {/* <Modal.Title>Customer Details: {customer?.company}</Modal.Title> */}
      </Modal.Header>
      <Modal.Body>
   <LogsTable allCallLogs={allCallLogs} />
   </Modal.Body>
    </Modal>
  )
}

export default ViewCallLog