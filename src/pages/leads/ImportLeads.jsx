import React, { useState } from 'react';
import leadsService from '../../services/LeadsService';
import PageHeader from '../../components/PageHeader';

const ImportLeads = () => {
  const [uploadStatus, setUploadStatus] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleFileUpload = async () => {
    if (!selectedFile) {
      setUploadStatus('Please select a file first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await leadsService.uploadFile(formData);
      if (response.data.status) {
        setUploadStatus('File uploaded successfully.');
      } else {
        setUploadStatus('File upload failed: ' + response.data.message);
      }
    } catch (error) {
      setUploadStatus('An error occurred: ' + error.message);
    }
  };

  return (
    <div className="modal fade" id="importLeadsModal"  aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-xl">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title fs-2" id="exampleModalLabel">.</h1>
                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">

                  <div className="container-fluid">
                   
                  <div className="card bg-light p-3 border-info lh-1 ">
                  
                  <p>1. Your CSV data should be in the format below. The first line of your CSV file should be the column headers as in the table example. Also make sure that your file is UTF-8 to avoid unnecessary encoding problems.</p>

                  <p>2. If the column you are trying to import is date make sure that is formatted in format Y-m-d (2024-09-05).</p>

                  <p>3. Based on your leads <span className='text-danger' >unique validation</span> configured options, the lead won't be imported if: <br/><br/>

                     - Lead company already exists <br/><br/>

                  If you still want to import all leads, uncheck all unique validation field</p>
                  
                  
                
                  </div> 
                    
                    <div className="row justify-content-center">
                      <div className="col-12 ">
                        <PageHeader title="Import Leads" button_label="Download Sample" href="/assets/sample_import_file.csv"  className="btn btn-success" download ="sample_import_file.csv" />
                      </div>
                      
                      <div className='table-responsive'>
                      <table className="table table-bordered table-responsiv table-th-padding" >
                        <thead>
                          <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Position</th>
                            <th scope="col">Company</th>
                            <th scope="col">Description</th>
                            <th scope="col">Country</th>
                            <th scope="col">Zip</th>
                            <th scope="col">City</th>
                            <th scope="col">State</th>
                            <th scope="col">Address</th>
                            <th scope="col">Status</th>
                            <th scope="col">Source</th>
                            <th scope="col">Email</th>
                            <th scope="col">Website</th>
                            <th scope="col">Phone Number</th>
                            <th scope="col">Lead Value</th>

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
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                            <td>Sample Data</td>
                          </tr>
                          
                        </tbody>
                      </table>
                      </div>

                    </div>

                    <div className="mb-4 mt-5">
                      <label className="form-label require-asterisk"> Choose CSV File</label>
                      <input className="form-control form-control-sm" id="formFileSm" type="file" onChange={handleFileChange} />
                    </div>

                    <div className="mb-4">
                    <label className="form-label "> Status (fallback)</label>
                    <select className="form-select" aria-label="Default select example">
                      <option value="1">Presales</option>
                      <option value="2">Proposal</option>
                      <option value="3">Follow up</option>
                      <option value="4">Won</option>
                      <option value="5">Lost</option>
                      <option value="6">Invalid</option>
                    </select>
                    </div>

                    <div className="mb-4">
                    <label className="form-label"> Source (fallback)</label>
                    <select className="form-select" aria-label="Default select example">
                      <option value="1">Profiling</option>
                      <option value="2">Proposal</option>
                      <option value="3">Follow up</option>
                      <option value="4">Won</option>
                      <option value="5">Lost</option>
                      <option value="6">Invalid</option>
                    </select> 
                    </div>

                    <div>
                      <button className='btn btn-primary' onClick={handleFileUpload}>Import</button>
                      <button className='btn btn-primary'>Simulate Report</button>
                    </div>

                    {uploadStatus && <div className="mt-3">{uploadStatus}</div>}


                  </div>


                </div>
                
              </div>
            </div>
          </div>
  );
};

export default ImportLeads;
