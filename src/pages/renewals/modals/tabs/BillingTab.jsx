import React from 'react';

const BillingTab = ({ billingAddresses }) => {
  return (
    <>
      {billingAddresses?.length > 0 ? (
        <div className="row">
          {billingAddresses.map((address) => (
            <div key={address.id} className="col-md-6 mb-3">
              <div className="card p-3">
                <p>
                  <strong>Address:</strong> {address.address}<br />
                  <strong>City:</strong> {address.city}<br />
                  <strong>State:</strong> {address.state}<br />
                  <strong>Country:</strong> {address.country}<br />
                  <strong>Zipcode:</strong> {address.zipcode}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No billing addresses found</p>
      )}
    </>
  );
};

export default BillingTab;