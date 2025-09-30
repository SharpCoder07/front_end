import { gql } from "@apollo/client";

export const GET_DASHBOARD_DATA = gql`
    query GetDashboard($filter: DashboardFilterInput) {
        dashboard(filter: $filter) {
            totalLeads
            totalVendors
            totalCustomers
            totalVerifiedData
        }
    }
`;
