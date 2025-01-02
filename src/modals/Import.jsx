import React, { useState } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import ProfilingService from '../services/ProfilingService';
import LeadsService from '../services/LeadsService';
import PageHeader from '../components/PageHeader';
import { ToastContainer, toast } from 'react-toastify';

const Import = ({ show, handleClose, refreshData , modalTitle, pageHeaderTitle, statusOptions , service}) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
  };

  const handleSourceChange = (event) => {
    setSource(event.target.value);
  };

  const handleFileUpload = () => {
    if (!selectedFile) {
      toast.warning('Please select a file first.');
      return;
    }

    if (!status || !source) {
      toast.warning('Please select a status and provide a source.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64File = e.target.result.split(',')[1];
      const requestBody = {
        data: {
        file: base64File,
        fileName: selectedFile.name,
        status,
        source,
        }
      };

      try {
        const response = await service.uploadFile(requestBody);
        if (response.status === 201) {
          toast.success('File uploaded successfully');
          refreshData();
          handleClose();
        } else {
          toast.error('File upload failed.');
        }
      } catch (error) {
        toast.error('An error occurred. Please try again. ' + error.message);
      }
    };

    reader.readAsDataURL(selectedFile); // Convert file to Base64
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>{modalTitle}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="container-fluid">
            <div className="card bg-light p-3 border-info lh-1">
              <p>1. Your file data should be in the format below. The first line of your file should be the column headers as in the table example. Also make sure that your file is UTF-8 to avoid unnecessary encoding problems.</p>

              <p>2. If the column you are trying to import is date, make sure that it is formatted as Y-m-d (e.g., 2024-09-05).</p>

              <p>3. Based on your data <span className="text-danger">unique validation</span> configured options, the lead won't be imported if: <br /><br />
                - Lead company already exists <br /><br />
                If you still want to import all data, uncheck all unique validation fields.
              </p>
            </div>

            <div className="row justify-content-center">
              <div className="col-12">
                <PageHeader
                  title={pageHeaderTitle}
                  button_label="Download Sample"
                  href="/assets/sample_profiling_import_file.xlsx"
                  className="btn btn-success"
                  download="sample_profiling_import_file.xlsx"
                />
              </div>

              <div className="table-responsive">
                <Table bordered responsive>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone Number</th>
                      <th>Address</th>
                      <th>City</th>
                      <th>State</th>
                      <th>Country</th>
                      <th>Zipcode</th>
                      <th>Status</th>
                      <th>Source</th>
                      <th>Designation</th>
                      <th>Department</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                      <td>Sample Data</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </div>

            <Form.Group className="mb-4 mt-5">
              <Form.Label>Choose Xlsx File</Form.Label>
              <Form.Control type="file" onChange={handleFileChange} />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Status</Form.Label>
              <Form.Control as="select" value={status} onChange={handleStatusChange}>
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Form.Control>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Source</Form.Label>
              <Form.Control type="text" value={source} onChange={handleSourceChange} />
            </Form.Group>

            <div>
              <Button variant="primary" onClick={handleFileUpload}>
                Import
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
      <ToastContainer position="bottom-right" />
    </>
  );
};

export default Import;
