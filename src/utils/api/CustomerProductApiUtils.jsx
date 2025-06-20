import CustomersService from '../../services/CustomersService';

export const fetchCustomerProductList = async (id) => {
    try {
        const response = await CustomersService.customerProductList(id);
        if (response.status === 200) {
            return response?.data?.data;
        }
    } catch (error) {
        console.error('Error fetching customer products list in CustomerProductUtils', error);
    }
}