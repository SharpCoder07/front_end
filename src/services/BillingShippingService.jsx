import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL;

const billingShippingService = {

    createBillingAddress: async (data) => {
        console.log('data', data);
        return await axios.post(`${API_BASE_URL}/billing-address`, data);
    },

    updateBillingAddress: async (data) => {
        return await axios.put(`${API_BASE_URL}/billing-address`, data);
    },

    deleteBillingAddress: async (companyId, addressId) => {
        return await axios.delete(`${API_BASE_URL}/billing-address/${addressId}`);
    },

    getBillingAddress: async (id) => {
        return await axios.get(`${API_BASE_URL}/billing-address/${id}`);
    },

    createShippingAddress: async (data) => {
        return await axios.post(`${API_BASE_URL}/shipping-address`, data);
    },

    updateShippingAddress: async (data) => {
        return await axios.put(`${API_BASE_URL}/shipping-address`, data);
    },

    deleteShippingAddress: async (companyId, addressId) => {
        return await axios.delete(`${API_BASE_URL}/shipping-address/${addressId}`);
    },

    getShippingAddress: async (id) => {
        return await axios.get(`${API_BASE_URL}/shipping-address/${id}`);
    },



};

export default billingShippingService;