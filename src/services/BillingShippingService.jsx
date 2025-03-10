import api from '../api';
const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
    },
};

const API_BASE_URL = process.env.REACT_APP_API_URL;

const BillingShippingService = {

    createBillingAddress: async (data) => {
        try {
            return await api.post(`${API_BASE_URL}/billing/address`, data, axiosConfig);
        } catch (error) {
            console.log("Error in create billing address.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    updateBillingAddress: async (data) => {
        try {
            return await api.put(`${API_BASE_URL}/billing/address`, data, axiosConfig);
        } catch (error) {
            console.log("Error in update billing address.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    deleteBillingAddress: async (addressId) => {
        try {
            return await api.delete(`${API_BASE_URL}/billing/address/${addressId}`, axiosConfig);
        } catch (error) {

            console.log("Error in delete billing address.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    getBillingAddress: async (id) => {
        try {
            return await api.get(`${API_BASE_URL}/billing/address/${id}`, axiosConfig);
        } catch (error) {

            console.log("Error in get billing address.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    createShippingAddress: async (data) => {
        try {
            return await api.post(`${API_BASE_URL}/shipping/address`, data, axiosConfig);
        } catch (error) {

            console.log("Error in create shipping-address.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    updateShippingAddress: async (data) => {
        try {
            return await api.put(`${API_BASE_URL}/shipping/address`, data, axiosConfig);
        } catch (error) {

            console.log("Error in update shipping address.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    deleteShippingAddress: async (addressId) => {
        try {
            return await api.delete(`${API_BASE_URL}/shipping/address/${addressId}`, axiosConfig);
        } catch (error) {
            console.log("Error in delete shipping address.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    getShippingAddress: async (id) => {
        try {
            return await api.get(`${API_BASE_URL}/shipping/address/${id}`, axiosConfig);
        } catch (error) {

            console.log("Error in get shipping address.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

}
export default BillingShippingService;