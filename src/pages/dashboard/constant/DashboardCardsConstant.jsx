export const DASHBOARD_CARDS = (data, selectedUserId) => ([
    {
        title: 'Leads',
        value: data?.leads?.total ?? 0,
        icon: 'bi-briefcase',
        color: 'success',
        module: 'lead',
        link: selectedUserId
            ? `/leads?filters[created_by]=${selectedUserId}`
            : '/leads',
        status: {
            won: data?.leads?.won ?? 0,
            loss: data?.leads?.loss ?? 0,
        },
        charts: {
            weekWise: {
                type: 'bar',
                labels: data?.leads?.weekChart?.labels || [],
                data: {
                    total: data?.leads?.weekChart?.data?.total || [],
                    won: data?.leads?.weekChart?.data?.won || [],
                    loss: data?.leads?.weekChart?.data?.loss || [],
                },
            },
            monthWise: {
                type: 'bar',
                labels: data?.leads?.monthChart?.labels || [],
                data: {
                    total: data?.leads?.monthChart?.data?.total || [],
                    won: data?.leads?.monthChart?.data?.won || [],
                    loss: data?.leads?.monthChart?.data?.loss || [],
                },
            }
        }
    },
    {
        title: 'Profilings',
        value: data?.profilings?.total ?? 0,
        icon: 'bi-briefcase',
        color: 'success',
        module: 'profiling',
        link: selectedUserId
            ? `/profiling?filters[created_by]=${selectedUserId}`
            : '/profiling',
        status: {
            verified: data?.profilings?.verified ?? 0,
            unverified: data?.profilings?.unverified ?? 0,
        },
        charts: {
            weekWise: {
                type: 'bar',
                labels: data?.profilings?.weekChart?.labels || [],
                data: {
                    total: data?.profilings?.weekChart?.data?.total || [],
                    verified: data?.profilings?.weekChart?.data?.verified || [],
                    unverified: data?.profilings?.weekChart?.data?.unverified || [],
                },
            },
            monthWise: {
                type: 'bar',
                labels: data?.profilings?.monthChart?.labels || [],
                data: {
                    total: data?.profilings?.monthChart?.data?.total || [],
                    verified: data?.profilings?.monthChart?.data?.verified || [],
                    unverified: data?.profilings?.monthChart?.data?.unverified || [],
                },
            }
        }
    },
    {
        title: 'Customers',
        value: data?.customers?.total ?? 0,
        icon: 'bi-graph-up',
        color: 'info',
        module: 'customer',
        link: '/customer',
        status: {
            total: data?.customers?.total ?? 0,
            active: data?.customers?.active ?? 0,
        },
        charts: {
            weekWise: {
                type: 'bar',
                labels: data?.customers?.weekChart?.labels || [],
                data: {
                    total: data?.customers?.weekChart?.data?.total || [],
                    active: data?.customers?.weekChart?.data?.active || [],
                    inactive: data?.customers?.weekChart?.data?.inactive || [],
                    blacklisted: data?.customers?.weekChart?.data?.blacklisted || [],
                },
            },
            monthWise: {
                type: 'bar',
                labels: data?.customers?.monthChart?.labels || [],
                data: {
                    total: data?.customers?.monthChart?.data?.total || [],
                    active: data?.customers?.monthChart?.data?.active || [],
                    inactive: data?.customers?.monthChart?.data?.inactive || [],
                    blacklisted: data?.customers?.monthChart?.data?.blacklisted || [],
                },
            }
        }
    },
    {
        title: 'Anonymous Tickets',
        value: data?.anonTickets?.total ?? 0,
        icon: 'bi-graph-up',
        color: 'info',
        module: 'anonymous_ticket',
        link: '/tickets',
        status: {
            open: data?.anonTickets?.open ?? 0,
            loss: data?.lostLeadsAssignedByUser,
        },
        charts: {
            weekWise: {
                type: 'bar',
                labels: data?.anonTickets?.weekChart?.labels || [],
                data: {
                    total: data?.anonTickets?.weekChart?.data?.total || [],
                    open: data?.anonTickets?.weekChart?.data?.open || [],
                    closed: data?.anonTickets?.weekChart?.data?.closed || [],
                },
            },
            monthWise: {
                type: 'bar',
                labels: data?.anonTickets?.monthChart?.labels || [],
                data: {
                    total: data?.anonTickets?.monthChart?.data?.total || [],
                    open: data?.anonTickets?.monthChart?.data?.open || [],
                    closed: data?.anonTickets?.monthChart?.data?.closed || [],
                },
            }
        }
    },
    {
        title: 'Product Tickets',
        value: data?.prodTickets?.total ?? 0,
        icon: 'bi-graph-up',
        color: 'info',
        module: 'product_ticket',
        link: '/tickets',
        status: {
            open: data?.prodTickets?.open ?? 0,
            closed: data?.prodTickets?.closed,
        },
        charts: {
            weekWise: {
                type: 'bar',
                labels: data?.prodTickets?.weekChart?.labels || [],
                data: {
                    total: data?.prodTickets?.weekChart?.data?.total || [],
                    open: data?.prodTickets?.weekChart?.data?.open || [],
                    closed: data?.prodTickets?.weekChart?.data?.closed || [],
                },
            },
            monthWise: {
                type: 'bar',
                labels: data?.prodTickets?.monthChart?.labels || [],
                data: {
                    total: data?.prodTickets?.monthChart?.data?.total || [],
                    open: data?.prodTickets?.monthChart?.data?.open || [],
                    closed: data?.prodTickets?.monthChart?.data?.closed || [],
                },
            }
        }
    },
    {
        title: 'Subscription Tickets',
        value: data?.subTickets?.total ?? 0,
        icon: 'bi-briefcase',
        color: 'success',
        module: 'subscription_ticket',
        link: '/tickets',
        status: {
            open: data?.subTickets?.open ?? 0,
            closed: data?.subTickets?.closed,
        },
        charts: {
            weekWise: {
                type: 'bar',
                labels: data?.subTickets?.weekChart?.labels || [],
                data: {
                    total: data?.subTickets?.weekChart?.data?.total || [],
                    open: data?.subTickets?.weekChart?.data?.open || [],
                    closed: data?.subTickets?.weekChart?.data?.closed || [],
                },
            },
            monthWise: {
                type: 'bar',
                labels: data?.subTickets?.monthChart?.labels || [],
                data: {
                    total: data?.subTickets?.monthChart?.data?.total || [],
                    open: data?.subTickets?.monthChart?.data?.open || [],
                    closed: data?.subTickets?.monthChart?.data?.closed || [],
                },
            }
        }
    },
    {
        title: 'Total Orders',
        value: data?.customers?.total ?? 0,
        icon: 'bi-clock',
        color: 'warning',
        module: 'customer',
        link: '/customer',
    },
])