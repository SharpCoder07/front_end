export const DASHBOARD_CARDS = (data, selectedUserId) => ([
    {
        title: 'Leads',
        value: data?.userDashboard?.leads?.total ?? 0,
        icon: 'bi-briefcase',
        color: 'success',
        module: 'lead',
        link: selectedUserId
            ? `/leads?filters[created_by]=${selectedUserId}`
            : '/leads',
        status: {
            won: data?.userDashboard?.leads?.won ?? 0,
            loss: data?.userDashboard?.leads?.loss ?? 0,
        },
        chartType: 'bar',
        chartData: {
            labels: data?.userDashboard?.leads?.chart?.labels || [], // e.g. ['Week 1', 'Week 2', ...]
            data: {
                total: data?.userDashboard?.leads?.chart?.data?.total || [],
                won: data?.userDashboard?.leads?.chart?.data?.won || [],
                loss: data?.userDashboard?.leads?.chart?.data?.loss || [],
            },
        },
    },
    {
        title: 'Profilings',
        value: data?.userDashboard?.profilings?.total ?? 0,
        icon: 'bi-briefcase',
        color: 'success',
        module: 'profiling',
        link: selectedUserId
            ? `/profiling?filters[created_by]=${selectedUserId}`
            : '/profiling',
        status: {
            verified: data?.userDashboard?.profilings?.verified ?? 0,
            unverified: data?.userDashboard?.profilings?.unverified ?? 0,
        },
        chartType: 'bar',
        chartData: {
            labels: data?.userDashboard?.profilings?.chart?.labels || [],
            data: {
                total:data?.userDashboard?.profilings?.chart?.data?.total ?? 0,
                verified: data?.userDashboard?.profilings?.chart?.data?.verified ?? 0,
                unverified:data?.userDashboard?.profilings?.chart?.data?.unverified ?? 0,
            }
        }
    },
    {
        title: 'Customers',
        value: data?.userDashboard?.customers?.total ?? 0,
        icon: 'bi-graph-up',
        color: 'info',
        module: 'customer',
        link: '/customer',
        status: {
            total: data?.userDashboard?.customers?.total ?? 0,
            active: data?.userDashboard?.customers?.active ?? 0,
        },
        chartType: 'bar',
        chartData: {
            labels: data?.userDashboard?.customers?.chart?.labels || [],
            data: {
                total: data?.userDashboard?.customers?.chart?.data?.total ?? 0,
                active: data?.userDashboard?.customers?.chart?.data?.active ?? 0,
                inactive: data?.userDashboard?.customers?.chart?.data?.inactive ?? 0,
                blacklisted: data?.userDashboard?.customers?.chart?.data?.blacklisted ?? 0,
            }
        }
    },
    {
        title: 'Anonymous Tickets',
        value: data?.userDashboard?.anonTickets?.total ?? 0,
        icon: 'bi-graph-up',
        color: 'info',
        module: 'anonymous_ticket',
        link: '/tickets',
        status: {
            open: data?.userDashboard?.anonTickets?.open ?? 0,
            loss: data?.userDashboard?.lostLeadsAssignedByUser,
        },
        chartType: 'bar',
        chartData: {
            labels: ['Open', 'Closed'],
            data: [
                data?.userDashboard?.anonTickets?.open ?? 0,
                data?.userDashboard?.anonTickets?.closed ?? 0,
            ]
        }
    },
    {
        title: 'Product Tickets',
        value: data?.userDashboard?.prodTickets?.total ?? 0,
        icon: 'bi-graph-up',
        color: 'info',
        module: 'product_ticket',
        link: '/tickets',
        status: {
            open: data?.userDashboard?.prodTickets?.open ?? 0,
            closed: data?.userDashboard?.prodTickets?.closed,
        },
        chartType: 'bar',
        chartData: {
            labels: ['Open', 'Closed'],
            data: [
                data?.userDashboard?.prodTickets?.open ?? 0,
                data?.userDashboard?.prodTickets?.closed ?? 0,
            ]
        }
    },
    {
        title: 'Subscription Tickets',
        value: data?.userDashboard?.subTickets?.total ?? 0,
        icon: 'bi-briefcase',
        color: 'success',
        module: 'subscription_ticket',
        link: '/tickets',
        status: {
            open: data?.userDashboard?.subTickets?.open ?? 0,
            closed: data?.userDashboard?.subTickets?.closed,
        },
        chartType: 'bar',
        chartData: {
            labels: ['Open', 'Closed'],
            data: [
                data?.userDashboard?.subTickets?.open ?? 0,
                data?.userDashboard?.subTickets?.closed ?? 0,
            ]
        }
    },
    {
        title: 'Total Orders',
        value: data?.userDashboard?.customers?.total ?? 0,
        icon: 'bi-clock',
        color: 'warning',
        module: 'customer',
        link: '/customer',
    },
])