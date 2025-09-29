import { gql } from "@apollo/client";

export const GET_DASHBOARD_DATA = gql`
    query GetDashboard {
        dashboard {
            totalLeads
            totalVendors
            totalCustomers
            totalVerifiedData
        }
    }
`;
