import { useEffect, useState } from 'react';
import { NavLink, useParams, useNavigate } from 'react-router-dom';
import UsersService from '../../services/UsersService';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { toast } from 'react-toastify';
import RecentActivity from '../../components/RecentActivity';
import ViewCard from '../../components/viewcard/ViewCard';
import { maskEmail, maskPhone } from '../../utils/MaskUtils';
import {activeInactiveStatusOptions } from '../../utils/OptionUtils';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';
import { MdOutlineEdit } from "react-icons/md";
import { FaArrowLeft } from 'react-icons/fa';
import { FiActivity } from "react-icons/fi";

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
    const navigate = useNavigate();
    const handleBack = () => navigate(-1);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const response = await UsersService.get(id);
                console.log('User data:', response?.data);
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

    const AllFields = [
        // Fields from main user data
        { label: 'Name', key: 'name', source: 'data' },
        { label: 'Email', key: 'email', source: 'data', mask: maskEmail },
        { label: 'Phone No', key: 'phone', source: 'data', mask: maskPhone },
        {
            label: 'Company',
            key: 'company',
            source: 'data',
            render: (val) => val?.name || 'N/A'
        },
        {
            label: 'Department',
            key: 'department',
            source: 'data',
            render: (val) => val?.name || 'N/A'
        },
        {
            label: 'Designation',
            key: 'designation',
            source: 'data',
            render: (val) => val?.name || 'N/A'
        },
        {
            label: 'Role(s)',
            key: 'roles',
            source: 'data',
            render: (roles) => roles?.map(r => r.name).join(', ') || 'N/A'
        },
        {
            label: 'Date Of Birth',
            key: 'profile',
            render: (profile) => profile?.dob ? new Date(profile.dob).toLocaleDateString() : 'N/A'
        },
        {
            label: 'Status',
            key: 'status',
            source: 'data',
            render: (val) => {
                const opt = activeInactiveStatusOptions.find(o => o.value === val);
                const badgeClass = opt ? opt.badgeClass : 'badge bg-secondary';
                return <span className={`badge ${badgeClass}`}>{opt?.label || 'Unknown'}</span>;
            }
        },

    ];

    const profileFields = [

        { label: 'Employee ID', key: 'emp_id', source: 'profile' },
        {
            label: 'Date Of Joining',
            key: 'doj',
            source: 'profile',
            render: (val) => val ? new Date(val).toLocaleDateString() : 'N/A'
        },
        {
            label: 'Date Of Leaving',
            key: 'dol',
            source: 'profile',
            render: (val) => val ? new Date(val).toLocaleDateString() : 'N/A'
        },
        { label: 'Phone Extension', key: 'ext', source: 'profile' },
        { label: 'Company Phone No', key: 'company_phone', source: 'profile' },
        {
            label: 'Date Of Birth',
            key: 'dob',
            source: 'profile',
            render: (val) => val ? new Date(val).toLocaleDateString() : 'N/A'
        }

    ]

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
                <div className="container-fluid custom-body-color">
                    <div>
                        <div className="d-flex align-items-center ">
                            <button
                                className="btn btn-sm btn-light me-2"
                                onClick={handleBack}
                                title="Back"
                            >
                                <FaArrowLeft />
                            </button>
                            <div className='float-end w-100'>
                                <PageHeader
                                    title={
                                        <div className="mb-1">
                                            {selectedUser.name || 'N/A'}
                                        </div>
                                    }
                                    user={user}
                                    module='user'


                                    buttons={[
                                        hasAccess
                                            ? {
                                                label: (
                                                    <span className="d-flex align-items-center gap-2">
                                                        <FiActivity size={15} />
                                                        Recent Activity
                                                    </span>
                                                ),
                                                className: hasAccess ? "btn btn-sm border border-dark ms-2" : null,
                                                attributes: { onClick: handleShowRecentActivity }
                                            }
                                            : null,
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <MdOutlineEdit size={15} />
                                                    Edit
                                                </span>
                                            ),
                                            className: "btn btn-sm border border-dark ms-2",
                                            to: `/${type}/${id}/edit`
                                        }
                                    ].filter(Boolean)}

                                />
                            </div>
                        </div>

                        <ViewCard data={selectedUser}
                            profileData={selectedUser?.profile}
                            fieldBox1={AllFields}
                            fieldBox3={profileFields}
                            fieldBox1Heading="All Information"
                            fieldBox3Heading="Profile Information"
                        />

                        <RecentActivity
                            type={type}
                            show={showRecentActivity}
                            onHide={handleClosRecentActivity}
                        />


                    </div>
                </div>
            </div>
        </>
    )
}

export default ViewUser