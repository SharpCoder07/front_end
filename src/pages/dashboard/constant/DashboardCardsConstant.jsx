export const DASHBOARD_CARDS = (data, filters) => ([
    {
        title: 'Leads',
        value: data?.leads?.total ?? 0,
        icon: 'bi-briefcase',
        color: 'success',
        module: 'lead',
        link: filters?.selectedUserId
            ? `/leads?filters[created_by]=${filters?.selectedUserId}`
            : '/leads',
        status: {
            won: data?.leads?.won ?? 0,
            loss: data?.leads?.loss ?? 0,
        },
        charts: {
            monthWise: {
                type: filters?.chartType || 'bar',
                labels: data?.leads?.monthChart?.labels || [],
                data: {
                    total: data?.leads?.monthChart?.data?.total || [],
                    won: data?.leads?.monthChart?.data?.won || [],
                    loss: data?.leads?.monthChart?.data?.loss || [],
                },
            },
            pieChart: {
                type:  'pie',
                labels: data?.leads?.pieChart?.labels || [],
                data: data?.leads?.pieChart?.data || [],
            }
        }
    },
    {
        title: 'Profilings',
        value: data?.profilings?.total ?? 0,
        icon: 'bi-briefcase',
        color: 'success',
        module: 'profiling',
        link: filters?.selectedUserId
            ? `/profiling?filters[created_by]=${filters?.selectedUserId}`
            : '/profiling',
        status: {
            verified: data?.profilings?.verified ?? 0,
            unverified: data?.profilings?.unverified ?? 0,
        },
        charts: {
            monthWise: {
                type: filters?.chartType || 'bar',
                labels: data?.profilings?.monthChart?.labels || [],
                data: {
                    total: data?.profilings?.monthChart?.data?.total || [],
                    verified: data?.profilings?.monthChart?.data?.verified || [],
                    unverified: data?.profilings?.monthChart?.data?.unverified || [],
                },
            },
            pieChart: {
                type:  'pie',
                labels: data?.profilings?.pieChart?.labels || [],
                data: data?.profilings?.pieChart?.data || [],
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
            monthWise: {
                type: filters?.chartType || 'bar',
                labels: data?.customers?.monthChart?.labels || [],
                data: {
                    total: data?.customers?.monthChart?.data?.total || [],
                    active: data?.customers?.monthChart?.data?.active || [],
                    inactive: data?.customers?.monthChart?.data?.inactive || [],
                    blacklisted: data?.customers?.monthChart?.data?.blacklisted || [],
                },
            },
            pieChart: {
                type: 'pie',
                labels: data?.customers?.pieChart?.labels || [],
                data: [data?.customers?.pieChart?.data?.active || 0, data?.customers?.pieChart?.data?.inactive || 0, data?.customers?.pieChart?.data?.blacklisted || 0],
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
                type: filters?.chartType || 'bar',
                labels: data?.anonTickets?.weekChart?.labels || [],
                data: {
                    total: data?.anonTickets?.weekChart?.data?.total || [],
                    open: data?.anonTickets?.weekChart?.data?.open || [],
                    closed: data?.anonTickets?.weekChart?.data?.closed || [],
                },
            },
            monthWise: {
                type: filters?.chartType || 'bar',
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
                type: filters?.chartType || 'bar',
                labels: data?.prodTickets?.weekChart?.labels || [],
                data: {
                    total: data?.prodTickets?.weekChart?.data?.total || [],
                    open: data?.prodTickets?.weekChart?.data?.open || [],
                    closed: data?.prodTickets?.weekChart?.data?.closed || [],
                },
            },
            monthWise: {
                type: filters?.chartType || 'bar',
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
                type: filters?.chartType || 'bar',
                labels: data?.subTickets?.weekChart?.labels || [],
                data: {
                    total: data?.subTickets?.weekChart?.data?.total || [],
                    open: data?.subTickets?.weekChart?.data?.open || [],
                    closed: data?.subTickets?.weekChart?.data?.closed || [],
                },
            },
            monthWise: {
                type: filters?.chartType || 'bar',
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
        module: 'customer_product',
        link: '/customer',
        charts: {
            weekWise: {
                type: filters?.chartType || 'bar',
                labels: data?.orders?.weekChart?.labels || [],
                data: {
                    total: data?.orders?.weekChart?.data?.total || [],
                },
            },
            monthWise: {
                type: filters?.chartType || 'bar',
                labels: data?.orders?.monthChart?.labels || [],
                data: {
                    total: data?.orders?.monthChart?.data?.total || [],
                }
            }
        }
    },
])