import axios from 'axios';
const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
    },
};

const API_BASE_URL = process.env.REACT_APP_API_URL;

const BillingShippingService = {

    createBillingAddress: async (data) => {
        try {
            return await axios.post(`${API_BASE_URL}/billing-address`, data, axiosConfig);
        } catch (error) {
            console.log("Error in creating billing address.", [error]);
            throw new Error(error.message);
        }
    },

    updateBillingAddress: async (data) => {
        try {
            return await axios.put(`${API_BASE_URL}/billing-address`, data, axiosConfig);
        } catch (error) {
            console.log("Error in updating billing address.", [error]);
            throw new Error(error.message);

        }
    },

    deleteBillingAddress: async (addressId) => {
        try {
            return await axios.delete(`${API_BASE_URL}/billing-address/${addressId}`, axiosConfig);
        } catch (error) {

            console.log("Error in deleting billing address.", [error]);
            throw new Error(error.message);
        }
    },

    getBillingAddress: async (id) => {
        try {
            return await axios.get(`${API_BASE_URL}/billing-address/${id}`, axiosConfig);
        } catch (error) {

            console.log("Error in getting billing address.", [error]);
            throw new Error(error.message);
        }
    },

    createShippingAddress: async (data) => {
        try {
            return await axios.post(`${API_BASE_URL}/shipping-address`, data, axiosConfig);
        } catch (error) {

            console.log("Error in creating shipping-address.", [error]);
            throw new Error(error.message);
        }
    },

    updateShippingAddress: async (data) => {
        try {
            return await axios.put(`${API_BASE_URL}/shipping-address`, data, axiosConfig);
        } catch (error) {

            console.log("Error in updating shipping address.", [error]);
            throw new Error(error.message);
        }
    },

    deleteShippingAddress: async (addressId) => {
        try {
            return await axios.delete(`${API_BASE_URL}/shipping-address/${addressId}`, axiosConfig);
        } catch (error) {
            console.log("Error in deleting shipping address.", [error]);
            throw new Error(error.message);
        }
    },

    getShippingAddress: async (id) => {
        try {
            return await axios.get(`${API_BASE_URL}/shipping-address/${id}`, axiosConfig);
        } catch (error) {

            console.log("Error in getting shipping address.", [error]);
            throw new Error(error.message);
        }
    },



};

export default BillingShippingService;