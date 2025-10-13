import { useCallback } from 'react'
import { useLazyQuery } from '@apollo/client/react';
import { GET_USER_DASHBOARD_DATA } from '../../../graphql/queries/userDashboardQueries';

const useUserDashboardActions = () => {
    const [GetUserDashboard, { data, loading, error }] = useLazyQuery(GET_USER_DASHBOARD_DATA, {
        fetchPolicy: 'network-only',
        nextFetchPolicy: 'cache-first',
    });

    const fetchUserDashboardData = useCallback(async (variables = {filter: {}}) => {
        try {
            return await GetUserDashboard({ variables });
        } catch (err) {
            if (err.name === "AbortError" || err.message?.includes("aborted")) {
                return;
            }
            console.error("Error fetching dashboard data:", err);
            throw err;
        }
    }, [GetUserDashboard]);

    const onFilterSubmit = (filters) => {
        fetchUserDashboardData({ filter: filters });
    }

    return { data, loading, error, fetchUserDashboardData, onFilterSubmit };
}

export default useUserDashboardActions