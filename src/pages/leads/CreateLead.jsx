import React, { useState } from 'react';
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

  const [uploadStatus, setUploadStatus] = useState('');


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
      data: { ...leadData }
    };


    console.log('Submitting lead data:', requestBody);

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

    try {
      const response = await leadsService.createLeads(requestBody);
      console.log('API response:', response);
      setUploadStatus('Lead created successfully!');


    } catch (error) {
      console.log('An error occurred: ' + error.message);
      setUploadStatus('An error occurred while creating the lead.');
    }
  };


  return (

    <>

      {/* create lead Modal */}

      <div className="modal fade custom-width-modal " id="createLeadModal" data-bs-backdrop="static"      data-bs-keyboard="false" aria-labelledby="staticBackdropLabel" aria-hidden="true">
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

                  <label className="form-label">Source</label>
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
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" id="inputName" value={leadData.name} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Address</label>
                  <input type="text" className="form-control" id="inputAddress" value={leadData.address} onChange={handleInputChange} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Designation</label>
                  <input type="text" className="form-control" id="inputDesignation" value={leadData.designation} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">City</label>
                  <input type="text" className="form-control" id="inputCity" value={leadData.city} onChange={handleInputChange} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" id="inputEmail" value={leadData.email} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">State</label>
                  <input type="text" className="form-control" id="inputState" value={leadData.state} onChange={handleInputChange} />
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
                  <input type="text" className="form-control" id="inputCountry" value={leadData.country} onChange={handleInputChange} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Phone</label>
                  <input type="text" className="form-control" id="inputPhone" value={leadData.phone} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Zipcode</label>
                  <input type="text" className="form-control" id="inputZipcode" value={leadData.zipcode} onChange={handleInputChange} />
                </div>

                <div className="col-12">
                  <label className="form-label">Lead Value</label>
                  <input type="text" className="form-control" id="inputvalue" value={leadData.value} onChange={handleInputChange} />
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

        {uploadStatus && <p>{uploadStatus}</p>} {"lead created"}

      </div>

    </>
  )
}

export default CreateLead