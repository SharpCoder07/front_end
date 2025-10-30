import { gql } from "@apollo/client";

export const GET_USER_DASHBOARD_DATA = gql`
  query GetUserDashboard($id: ID, $filter: UserDashboardFilterInput!) {
    userDashboard(id: $id, filter: $filter) {
      profilings {
        total
        verified
        convert
        unverified
        chart {
        type
        labels
        data {
            total
            verified
            unverified
        }
      }
      }
      fieldVisits {
        total
        inProgress
        cancelled
        leadGenerated
      }
      customers {
        total
        active
        inactive
        blacklisted
        chart {
          type
          labels
          data {
            total
            active
            inactive
            blacklisted
          }
        }
      }
      leads {
        total
        won
        loss
        chart {
          type
          labels
          data {
            total
            won
            loss
          }
        }
      }
      fieldVisits {
        total
        inProgress
        cancelled
        leadGenerated
      }
      anonTickets {
        total
        open
        closed
        inProgress
        priority {
          high
          low
          medium
        }
      }
      subTickets {
        total
        open
        closed
        inProgress
        priority {
          high
          low
          medium
        }
      }
      prodTickets {
        total
        open
        closed
        inProgress
        priority {
          high
          low
          medium
        }
      }
    }
  }
`;
