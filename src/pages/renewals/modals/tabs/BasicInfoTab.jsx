import React from 'react';

const BasicInfoTab = ({ customer }) => {
    return (
        <div className="row">
            <div className="col-md-6 mb-3">
                <label className="form-label">Company Name</label>
                <input type="text" className="form-control" value={customer.company || 'N/A'} readOnly />
            </div>
            <div className="col-md-6 mb-3">
                <label className="form-label">GST Number</label>
                <input type="text" className="form-control" value={customer.gst_no || 'N/A'} readOnly />
            </div>

            <div className="col-md-6 mb-3">
                <label className="form-label">Official Email</label>
                <input type="email" className="form-control" value={customer.official_email || 'N/A'} readOnly />
            </div>
            <div className="col-md-6 mb-3">
                <label className="form-label">Phone</label>
                <input type="tel" className="form-control" value={customer.phone || 'N/A'} readOnly />
            </div>

            <div className="col-md-6 mb-3">
                <label className="form-label">Website</label>
                <input type="text" className="form-control" value={customer.website || 'N/A'} readOnly />
            </div>
            <div className="col-md-6 mb-3">
                <label className="form-label">Industry Type</label>
                <input type="text" className="form-control" value={customer.industry_type || 'N/A'} readOnly />
            </div>

            <div className="col-12 mb-3">
                <label className="form-label">Address</label>
                <textarea
                    className="form-control"
                    rows="3"
                    readOnly
                    value={`${customer.address || ''}, ${customer.city || ''}, ${customer.state || ''}, ${customer.zipcode || ''}, ${customer.country || ''}`}
                />
            </div>
        </div>
    );
};

export default BasicInfoTab;