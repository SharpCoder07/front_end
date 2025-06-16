import CustomersService from "../../services/CustomersService";

export const fetchCustomerLatestPlan = async (customerId) => {
    try {
        const response = await CustomersService.latestPlan(customerId);
        if (response.status === 200) {
            return response?.data?.data;
        }
    } catch (error) {
        console.log("Error in getting latest plan in customer plan api utils.", [error]);
    }
};