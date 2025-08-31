import { useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import UsersService from '../../services/UsersService';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { toast } from 'react-toastify';
import RecentActivity from '../../components/RecentActivity';
import ViewCard from '../../components/viewcard/ViewCard';
import { FaRegEdit } from "react-icons/fa";
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import { userStatusOptions } from '../../utils/OptionUtils';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const ViewUser = () => {

    const { id } = useParams();
    const [user, setUser] = useState({});
    const [selectedUser, setSelectedUser] = useState(null);
    const { showFullSidebar } = useSidebar();
    const handleUserData = (user) => {
        setUser(user);
    }
    const [loading, setLoading] = useState(true);
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    const handleShowRecentActivity = () => setShowRecentActivity(true);
    const handleClosRecentActivity = () => setShowRecentActivity(false);
    const type = "user";

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const response = await UsersService.get(id);
                if (response.status === 200) {
                    setSelectedUser(response?.data?.data);
                }
            } catch (error) {
                toast.error(error?.response?.data?.message || error?.message || 'Failed to load user data.');
                console.error('Error fetching user:', error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [id]);

    const fields = [
        { label: 'Name', key: 'name' },
        { label: 'Email', key: 'email', mask: maskEmail },
        { label: 'Phone No', key: 'phone', mask: maskPhone },
        {
            label: 'Date Of Joining',
            key: 'profile',
            render: (profile) => profile?.doj ? new Date(profile.doj).toLocaleDateString() : 'N/A'
        },
        {
            label: 'Date Of Leaving',
            key: 'profile',
            render: (profile) => profile?.dol ? new Date(profile.dol).toLocaleDateString() : 'N/A'
        },
        {
            label: 'Phone Extension',
            key: 'profile',
            render: (profile) => profile?.ext || 'N/A',
        },
        {
            label: 'Company Phone No',
            key: 'profile',
            render: (profile) => profile?.company_phone || 'N/A',
        },
        {
            label: 'Date Of Birth',
            key: 'profile',
            render: (profile) => profile?.dob ? new Date(profile.dob).toLocaleDateString() : 'N/A'
        },
        {
            label: 'Status',
            key: 'status',
            render: (status) => {
                const statusOption = userStatusOptions.find(option => option.value === status);
                const badgeClass = statusOption ? statusOption.badgeClass : 'badge bg-secondary';
                const statusText = statusOption ? statusOption.label : 'Unknown';

                return <span className={`badge ${badgeClass}`}>{statusText}</span>;
            }
        },
        {
            label: 'Department',
            key: 'department',
            render: (department) => department?.name || 'N/A'
        },
        {
            label: 'Designation',
            key: 'designation',
            render: (designation) => designation?.name || 'N/A'
        },
        {
            label: 'Role(s)',
            key: 'roles',
            render: (roles) =>
                roles && roles.length > 0
                    ? roles.map(role => role.name).join(', ')
                    : 'N/A'
        }
    ];

    const hasAccess = user?.is_super_admin || (user?.roles?.some(role => role.name.toLowerCase().trim() === "admin"));

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row">
                        <PageHeader
                            title="Users"
                            user={user}
                            module="user"
                            buttons={[
                                hasAccess && {
                                    label: "Recent Activity",
                                    className: "btn btn-sm btn-secondary ms-2",
                                    attributes: { onClick: handleShowRecentActivity }
                                },
                                {
                                    label: "Back",
                                    to: "/user",
                                    className: "btn btn-sm btn-primary ms-2"
                                }
                            ].filter(Boolean)}
                        />
                        <div className="container card p-3">
                            <div>
                                <NavLink className='float-end pb-4' to={`/${type}/${id}/edit`}>
                                    <FaRegEdit size={20} />
                                </NavLink>
                            </div>
                            <div className="row">
                                <ViewCard data={selectedUser}
                                    fields={fields} />

                                <RecentActivity
                                    type={type}
                                    show={showRecentActivity}
                                    onHide={handleClosRecentActivity}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ViewUser