import { gql } from "@apollo/client";

export const GET_USER_DASHBOARD_DATA = gql`
    query GetUserDashboard($id: ID, $filter: UserDashboardFilterInput!) {
        userDashboard(id: $id, filter: $filter) {
            anonTicketsAssignedTo
            anonTicketsAssignedBy
            anonTicketsCreated
            subTicketsAssignedTo
            subTicketsAssignedBy
            subTicketsCreated
            prodTicketsAssignedTo
            prodTicketsAssignedBy
            prodTicketsCreated
            callsMadeByYou
            customersCreatedByYou
            customerOrdersCreatedByYou
            fieldVisitsCreatedByYou
            fieldVisitsAssignedToYou
            fieldVisitsAssignedByYou
            leadsCreatedByYou
            leadsAssignedToYou
            leadsAssignedByYou
            leadFieldVisitsAssignedToYou
            leadFieldVisitsAssignedByYou
            profilingsCreatedByYou
            profilingsAssignedToYou
            profilingsAssignedByYou
            profilingFvAssignedToYou
            profilingFvAssignedByYou
            repliesOnProductTicketsByYou
            repliesOnSubTicketsByYou
            repliesOnAnonTicketsByYou
            tasksCreatedByYou
            totalLeads
            wonLeadsAssignedToUser
            wonLeadsAssignedByUser
            lostLeadsAssignedToUser
            lostLeadsAssignedByUser
            lostLeadsCreatedByUser,
            wonLeadsCreatedByUser,
        }
    }
`;