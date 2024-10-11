import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import leadsService from '../../services/LeadsService';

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
        department:"",
        country: '',
        phone: '',
        zipcode: '',
        value: '',
        company: ''
    });
    const [updateStatus, setUpdateStatus] = useState('');

    useEffect(() => {
        const fetchLead = async () => {
            if (leadId) {
                try {
                    const response = await leadsService.getLeads(leadId);
                    if (response.data.status) {
                        setLeadData(response.data.data);

                        console.log(response.data.data)
                    } else {
                        setUpdateStatus('Failed to fetch lead data.');
                    }
                } catch (error) {
                    setUpdateStatus('An error occurred: ' + error.message);
                }
            }
        };
        fetchLead();
    }, [leadId]);

    const handleInputChange = (event) => {
        const { id, value } = event.target;
        setLeadData(prevState => ({
            ...prevState,
            [id]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault(); 


        if (!leadData.name || !leadData.email || !leadData.phone || !leadData.company) {
            setUpdateStatus('Please fill out all required fields.');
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

        try {
            const response = await leadsService.updateLeads(leadId, requestBody);
            if (response.data.status) {
                setUpdateStatus('Lead updated successfully.');


            
            } else {
                const errors = response.data.data.errors;
                if (errors) {
                    const errorMessages = errors.map(err => `${err.field}: ${Object.values(err.error).join(', ')}`).join('; ');
                    setUpdateStatus('Lead update failed: ' + errorMessages);
                } else {
                    setUpdateStatus('Lead update failed: ' + response.data.data.message);
                }
            }
        } catch (error) {
            setUpdateStatus('An error occurred: ' + error.message);
        }

        
        
    };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader title="Edit Lead" />
                            <div className="card p-4">
                                <form className="row g-3" onSubmit={handleSubmit}>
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
                                    <input type="text" className="form-control" id="source" value={leadData.source} onChange={handleInputChange} />
                                        
                                        </div>
                                    <div className="col-md-4">
                                        <label className="form-label">Assigned</label>
                                        <select id="assigned" className="form-select" value={leadData.assigned} onChange={handleInputChange}>
                                        <option value="select">Select</option>
                                        <option value="ajeet">Ajeet</option>
                                        <option value="sumit">Sumit</option>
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
                                        <label className="form-label">Department</label>
                                        <input type="text" className="form-control" id="department" value={leadData.department} onChange={handleInputChange} />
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
                                        <input type="text" className="form-control" id="value" value={leadData.value} onChange={handleInputChange} />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Company</label>
                                        <input type="text" className="form-control" id="company" value={leadData.company} onChange={handleInputChange} />
                                    </div>
                                    <div className="col-12">
                                        <button type="submit" className="btn btn-primary">
                                            Save
                                        </button>
                                    </div>
                                </form>
                            </div>
                            {updateStatus && <div className="alert alert-info mt-3">{updateStatus}</div>}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EditLead;
