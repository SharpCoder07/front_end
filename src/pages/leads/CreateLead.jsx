import React, {useState} from 'react';
import PageHeader from '../../components/PageHeader';
import leadsService from '../../services/LeadsService';

const CreateLead = () => {

  const [leadData, setLeadData] = useState({

          status: '',
          source: '',
          assigned: '',
          name: '',
          address: '',
          designation: '',
          city: '',
          email: '',
          state: '',
          website: '',
          department: '',
          country: '',
          phone: '',
          zipcode: '',
          value: '',
          company: ''
  });

  const handleInputChange = (event) => {
    const { id, value } = event.target;
    setLeadData(prevState => ({
      ...prevState,
      [id.replace('input', '').toLowerCase()]: value
    }));
  };


  const handleSubmit = async () => {
    if (!leadData.name || !leadData.email || !leadData.phone || !leadData.company) {
      setUploadStatus('Please fill out all required fields.');
      return;
    }


    const requestBody = {
      data: {
        status: leadData.status,
        source: leadData.source,
        assigned: leadData.assigned,
        name: leadData.name,
        address: leadData.address,
        designation: leadData.designation,
        city: leadData.city,
        email: leadData.email,
        state: leadData.state,
        website: leadData.website,
        department: leadData.department,
        country: leadData.country,
        phone: leadData.phone,
        zipcode: leadData.zipcode,
        value: leadData.value,
        company: leadData.company,
        
      },
    };
    
    

    console.log('Submitting lead data:', requestBody);
  
    try {
      const response = await leadsService.createLeads(requestBody);
      console.log('API response:', response);
  
      if (response.data.status) {
        setUploadStatus('Lead created successfully.');

        setLeadData({
          status: '',
          source: '',
          assigned: '',
          name: '',
          address: '',
          designation: '',
          city: '',
          email: '',
          state: '',
          website: '',
          department: '',
          country: '',
          phone: '',
          zipcode: '',
          value: '',
          company: ''
        });
      } else {
        setUploadStatus('Lead creation failed: ' + response.data.message);
      }
    } catch (error) {
      setUploadStatus('An error occurred: ' + error.message);
    }
  };
  
  
  

  const [uploadStatus, setUploadStatus] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

 // Handle file selection
 const handleFileChange = (event) => {
  setSelectedFile(event.target.files[0]);
};

// Handle file upload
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

    <>

      {/* Add new lead Modal */}

      <div className="modal fade custom-width-modal " id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false"  aria-labelledby="staticBackdropLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content ">
            <div className="modal-header">
              <h5 className="modal-title fs-2" id="staticBackdropLabel">Add a new lead</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">

              <form className="row g-3">
              <div className="col-md-4">
              <label className="form-label">Status</label>
              <select id="inputStatus" className="form-select" value={leadData.status} onChange={handleInputChange}>
                <option value="select">Select</option>
                <option value="open">Open</option>
                <option value="closed">Closed</option>
                <option value="converted">Converted</option>
                <option value="lost">Lost</option>
              </select>
              </div>

                <div className="col-md-4">
                  
                  <label  className="form-label">Source</label>
                  <input type="text" className="form-control" id="inputSource" value={leadData.source} onChange={handleInputChange} />
                
                </div>
                <div className="col-md-4">
                  <label className="form-label">Assigned</label>
                  <select id="inputAssigned" className="form-select" value={leadData.assigned} onChange={handleInputChange}>
                    <option value="select">Select</option>
                    <option value="ajeet">Ajeet</option>
                    <option value="sumit">Sumit</option>

                  </select>
                </div>
                <div className="col-md-6">
                  <label  className="form-label">Name</label>
                  <input type="text" className="form-control" id="inputName" value={leadData.name} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Address</label>
                  <input type="text" className="form-control" id="inputAddress" value={leadData.address} onChange={handleInputChange} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Designation</label>
                  <input type="text" className="form-control" id="inputDesignation" value={leadData.designation} onChange={handleInputChange}/>
                </div>
                <div className="col-md-6">
                  <label className="form-label">City</label>
                  <input type="text" className="form-control" id="inputCity" value={leadData.city} onChange={handleInputChange} />
                </div>

                <div className="col-md-6">
                  <label  className="form-label">Email</label>
                  <input type="email" className="form-control" id="inputEmail" value={leadData.email} onChange={handleInputChange}/>
                </div>
                <div className="col-md-6">
                  <label className="form-label">State</label>
                  <input type="text" className="form-control" id="inputState" value={leadData.state} onChange={handleInputChange}/>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Website</label>
                  <input type="text" className="form-control" id="inputWebsite" value={leadData.website} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Department</label>
                  <input type="text" className="form-control" id="inputDepartment" value={leadData.department} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Country</label>
                  <input type="text" className="form-control" id="inputCountry" value={leadData.country} onChange={handleInputChange}/>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Phone</label>
                  <input type="text" className="form-control" id="inputPhone" value={leadData.phone} onChange={handleInputChange}/>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Zipcode</label>
                  <input type="text" className="form-control" id="inputZipcode" value={leadData.zipcode} onChange={handleInputChange}/>
                </div>

                <div className="col-12">
                  <label className="form-label">Lead Value</label>
                  <input type="text" className="form-control" id="inputvalue" value={leadData.value} onChange={handleInputChange}/>
                </div>
                <div className="col-12">
                  <label className="form-label">Company</label>
                  <input type="text" className="form-control" id="inputCompany" value={leadData.company} onChange={handleInputChange} />
                </div>

      

              </form>


            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-light border-primary" data-bs-dismiss="modal">Close</button>
              <button type="button" className="btn btn-primary" onClick={handleSubmit}>Save</button>
            </div>
          </div>
        </div>
      </div>




        {/* Import leads Modal */}

        <div className="modal fade" id="exampleModal"  aria-labelledby="exampleModalLabel" aria-hidden="true">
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



    </>
  )
}

export default CreateLead