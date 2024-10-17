import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import billingShippingService from '../../services/BillingShippingService';

const EditAddress = () => {
  const { id } = useParams(); 
  const location = useLocation(); // Use useLocation to get the state passed from the NavLink
  const addressId = location.state?.addressId; // Get the addressId from the location state
  const addressType = location.state?.addressType; // Get the addressType from the location state
  const companyId = parseInt(id);

  const [addressData, setAddressData] = useState({
    address: '',
    zipcode: '',
    city: '',
    state: '',
    country: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAddress = async () => {
      setLoading(true);
      try {
        if (!addressId || !addressType) {
          setError('Address ID and type are required to fetch the address.');
          return;
        }

        let response;
        if (addressType === 'billing') {
          response = await billingShippingService.getBillingAddress(companyId);
          const billingAddress = response.data.data.find(addr => addr.id === addressId);

          if (billingAddress) {
            setAddressData(billingAddress);
          } else {
            setError('Billing address not found.');
          }
        } else if (addressType === 'shipping') {
          response = await billingShippingService.getShippingAddress(companyId);
          const shippingAddress = response.data.data.find(addr => addr.id === addressId);
          if (shippingAddress) {
            setAddressData(shippingAddress);
          } else {
            setError('Shipping address not found.');
          }
        }
      } catch (err) {
        setError(`Failed to fetch address: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchAddress();
  }, [companyId, addressId, addressType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddressData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        data: [
          {
            company_id: companyId,
            id: addressId,
            address: addressData.address,
            city: addressData.city,
            state: addressData.state,
            country: addressData.country,
            zipcode: addressData.zipcode,
          }
        ]
      };
      
      if (addressType === 'billing') {
        await billingShippingService.updateBillingAddress(data);
      } else if (addressType === 'shipping') {
        await billingShippingService.updateShippingAddress(data);
      }

      alert('Address updated successfully!');
    } catch (error) {
      alert(`Error saving address: ${error.message}`);
    }
};


  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title={`Edit ${addressType === 'billing' ? 'Billing' : 'Shipping'} Address`} />
              <div className="card row p-4">
                <form onSubmit={handleAddressSubmit}>
                  <div className="row">
                    {['address', 'zipcode', 'city', 'state', 'country'].map((field) => (
                      <div key={field} className="col-12 col-md-6 mb-4">
                        <div className="form-group">
                          <label className="form-label">
                            {field.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
                          </label>
                          <input
                            type="text"
                            name={field}
                            value={addressData[field] || ''}
                            onChange={handleChange}
                            required
                            className="form-control"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save {addressType === 'billing' ? 'Billing' : 'Shipping'} Address
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditAddress;
