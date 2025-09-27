import { useEffect, useState } from 'react';
import useVendorActions from './hooks/useVendorActions';
import { useNavigate, useParams } from 'react-router-dom';
import SidebarContainer from '../../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../../contexts/SidebarContext';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
// import { IoCallOutline } from 'react-icons/io5';
import { FiActivity, FiUser } from 'react-icons/fi';
import { IoMdArrowBack } from 'react-icons/io';
import RecentActivity from '../../../components/RecentActivity';
import { hasModuleAccess } from '../../../utils/UserAccess';
import VendorViewCard from './components/VendorViewCard';
import { contactFields, vendorFields } from './utils/FieldsUtility';
import { MdOutlineEdit } from 'react-icons/md';

const ViewVendor = () => {

    const {id} = useParams();
    const { showFullSidebar } = useSidebar();
    const { vendor, fetchVendorById, vendorError, vendorLoading } = useVendorActions();
    const [user, setUser] = useState({});
    // const [showCallLogModal, setShowCallLogModal] = useState(false);
    const [showRecentActivity, setShowRecentActivity] = useState(false);
    // const handleShowCallLogModal = () => { setShowCallLogModal(true); }
    // const handleCloseCallLogModal = () => setShowCallLogModal(false);
    const handleShowRecentActivity = () => setShowRecentActivity(true);
    const handleClosRecentActivity = () => setShowRecentActivity(false);

    const navigate = useNavigate();
    const handleUserData = (user) => {
        setUser(user);
    }
    useEffect(() => {
        fetchVendorById(id);
    }, [id, fetchVendorById]);

    const handleBack = () => {
        navigate(-1)
    };

  return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
                <AppHeader userData={handleUserData} />
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10 col-xl-12">
                        <div className="custom-body-color">
                            <PageHeader
                                titleCard={{
                                    company: vendor?.company,
                                    status: vendor?.status,
                                    website: vendor?.website,
                                    linkedin_url: vendor?.linkedin_url,
                                    employee_count: vendor?.employee_count,
                                }}
                                showPageHeaderTitle={true}
                                user={user}
                                module="vendor"
                                buttons={[
                                    // {
                                    //     label: (
                                    //         <span className="d-flex align-items-center gap-2">
                                    //             <IoCallOutline size={15} />
                                    //             Log a Call
                                    //         </span>
                                    //     ),
                                    //     className: "btn btn-sm btn-primary me-2",
                                    //     attributes: { onClick: handleShowCallLogModal }
                                    // },
                                    hasModuleAccess(user, 'system_log') && {
                                        label: (
                                            <span className="d-flex align-items-center gap-2">
                                                <FiActivity size={15} />
                                                Recent Activity
                                            </span>
                                        ),
                                        className: "btn btn-sm ms-2 bg-recent-activity border border-dark me-2",
                                        attributes: { onClick: handleShowRecentActivity }
                                    },
                                    {
                                        label: (<span className="d-flex align-items-center gap-2">
                                            <MdOutlineEdit size={15} />
                                            Edit
                                        </span>),
                                        className: "btn btn-sm border border-dark ms-2",
                                        to: `/purchase/vendor/${id}/edit`
                                    },
                                    {
                                        label: (
                                            <span className="d-flex align-items-center gap-2">
                                                <IoMdArrowBack size={15} />
                                                Back
                                            </span>
                                        ),
                                        className: "btn btn-sm ms-2 bg-recent-activity border border-dark me-2",
                                        attributes: { onClick: handleBack }
                                    }
                                ].filter(Boolean)}
                            />

                            <div className="row">
                                <div className="header-body bg-white mt-5 ps-4">
                                    <div className="row align-items-end">
                                        <div className="col-auto">
                                            <ul className="nav nav-tabs header-tabs">
                                                <li className="nav-item">
                                                    <button
                                                        type='button'
                                                        className={`nav-link d-flex align-items-center justify-content-center gap-2 py-2 active' `}
                                                    >
                                                        <FiUser size={18} /><span>Vendor</span>
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-content">
                                    <VendorViewCard
                                        data={vendor}
                                        attributes={[
                                            {
                                                label: 'Contact Information',
                                                fields: contactFields
                                                
                                            },
                                            {
                                                label: 'Company Information',
                                                fields: vendorFields
                                            }
                                        ]}
                                    />
                                    <RecentActivity
                                        type={'vendor'}
                                        show={showRecentActivity}
                                        onHide={handleClosRecentActivity}
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
  );
};

export default ViewVendor;
