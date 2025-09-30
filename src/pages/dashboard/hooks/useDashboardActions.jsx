import { useCallback } from 'react'
import { useLazyQuery } from '@apollo/client/react';
import { GET_DASHBOARD_DATA } from '../../../graphql/queries/dashboardQueries';

const useDashboardActions = () => {
    const [GetDashboard, { data, loading, error }] = useLazyQuery(GET_DASHBOARD_DATA, {
        fetchPolicy: 'network-only',
        nextFetchPolicy: 'cache-first',
    });

    const fetchDashboardData = useCallback(async (variables = {filter: {}}) => {
        try {
            return await GetDashboard({ variables });
        } catch (err) {
            if (err.name === "AbortError" || err.message?.includes("aborted")) {
                return;
            }
            console.error("Error fetching dashboard data:", err);
            throw err;
        }
    }, [GetDashboard]);

    const onFilterSubmit = (filters) => {
        fetchDashboardData({ filter: filters });
    }

    return { data, loading, error, fetchDashboardData, onFilterSubmit };
}

export default useDashboardActions