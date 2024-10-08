import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import leadsService from '../../Services/LeadsService';

const EditLead = () => {
  const { id: leadId } = useParams();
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
    country: '',
    phone: '',
    zipcode: '',
    leadvalue: '',
    company: ''
  });
  const [updateStatus, setupdateStatus] = useState('');

  useEffect(() => {
    if (leadId) {
      const fetchLead = async () => {
        try {
          const response = await leadsService.getLeads(leadId);
          if (response.data.status) {
            setLeadData(response.data.data.lead);
          } else {
            setupdateStatus('Failed to fetch lead data.');
          }
        } catch (error) {
          setupdateStatus('An error occurred: ' + error.message);
        }
      };
      fetchLead();
    }
  }, [leadId]);

  const handleInputChange = (event) => {
    const { id, value } = event.target;
    setLeadData(prevState => ({
      ...prevState,
      [id]: value    
    }));
  };

  const handleSubmit = async () => {
    if (!leadData.name || !leadData.email || !leadData.phone || !leadData.company) {
      setupdateStatus('Please fill out all required fields.');
      return;
    }

    

    try {
      const response = await leadsService.updateLeads(leadId, leadData);
      if (response.data.status) {
        setupdateStatus('Lead updated successfully.');
       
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
          country: '',
          phone: '',
          zipcode: '',
          leadvalue: '',
          company: ''
        });
      } else {
        const errors = response.data.data.errors;
        if (errors) {
          const errorMessages = errors.map(err => `${err.field}: ${Object.values(err.error).join(', ')}`).join('; ');
          setupdateStatus('Lead update failed: ' + errorMessages);
        } else {
          setupdateStatus('Lead update failed: ' + response.data.data.message);
        }
      }
    } catch (error) {
      setupdateStatus('An error occurred: ' + error.message);
    }
  };

  return (
    <>

      {/* Add new lead Modal */}
      <div className="modal fade custom-width-modal" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" aria-labelledby="staticBackdropLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fs-2" id="staticBackdropLabel">Edit Lead</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Status</label>
                  <select id="status" className="form-select" value={leadData.status} onChange={handleInputChange}>
                    <option value="Select">Select</option>
                    <option value="">...</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Source</label>
                  <select id="source" className="form-select" value={leadData.source} onChange={handleInputChange}>
                    <option value="Select">Select</option>
                    <option value="">...</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Assigned</label>
                  <select id="assigned" className="form-select" value={leadData.assigned} onChange={handleInputChange}>
                    <option value="Select">Select</option>
                    <option value="">...</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" id="name" value={leadData.name} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Address</label>
                  <input type="text" className="form-control" id="address" value={leadData.address} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Designation</label>
                  <input type="text" className="form-control" id="designation" value={leadData.designation} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">City</label>
                  <input type="text" className="form-control" id="city" value={leadData.city} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" value={leadData.email} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">State</label>
                  <input type="text" className="form-control" id="state" value={leadData.state} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Website</label>
                  <input type="text" className="form-control" id="website" value={leadData.website} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Country</label>
                  <input type="text" className="form-control" id="country" value={leadData.country} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Phone</label>
                  <input type="text" className="form-control" id="phone" value={leadData.phone} onChange={handleInputChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Zipcode</label>
                  <input type="text" className="form-control" id="zipcode" value={leadData.zipcode} onChange={handleInputChange} />
                </div>
                <div className="col-12">
                  <label className="form-label">Lead Value</label>
                  <input type="text" className="form-control" id="leadvalue" value={leadData.leadvalue} onChange={handleInputChange} />
                </div>
                <div className="col-12">
                  <label className="form-label">Company</label>
                  <input type="text" className="form-control" id="company" value={leadData.company} onChange={handleInputChange} />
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
      {updateStatus && <div className="alert alert-info mt-3">{updateStatus}</div>}
    </>
  );
};

export default EditLead;
