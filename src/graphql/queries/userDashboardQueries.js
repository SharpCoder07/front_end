import { gql } from "@apollo/client";

export const GET_USER_DASHBOARD_DATA = gql`
  query GetUserDashboard($id: ID, $filter: UserDashboardFilterInput!) {
    userDashboard(id: $id, filter: $filter) {
      profilings {
        total
        verified
        convert
        unverified
        weekChart {
        type
        labels
        data {
            total
            verified
            unverified
        }
      }
      monthChart {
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
        weekChart {
          type
          labels
          data {
            total
            active
            inactive
            blacklisted
          }
        }
        monthChart {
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
          weekChart {
            type
            labels
            data {
              total
              won
              loss
            }
          }
          monthChart {
            type
            labels
            data {
              total
              won
              loss
            }
          }
          pieChart {
            labels
            data
          }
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
        weekChart {
          type
          labels
          data {
            total
            open
            closed
            inProgress
          }
        }
        monthChart {
          type
          labels
          data {
            total
            open
            closed
            inProgress
          }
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
