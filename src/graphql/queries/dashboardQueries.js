import { gql } from "@apollo/client";

export const GET_DASHBOARD_DATA = gql`
    query GetDashboard($filter: DashboardFilterInput) {
        dashboard(filter: $filter) {
            totalLeads
            leadsWon
            leadsLost
            newCustomers
            returningCustomers
            totalVendors
            activeVendors
            inactiveVendors
            totalCustomers
            totalVerifiedData,
            leadStatuses,
            leadCounts {
            source
            counts
            },
            weeklyLeadChartData {
                label
                value
            },
            weeklyCustomerChartData {
                label
                value
            },
            customerPieChartData {
                label
                value
            }
        }
    }
`;
