import { useEffect, useState, useCallback } from 'react'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import General from './General'
// import Billing from './Billing'
// import Members from './Members'
import Security from './Security'
import Notifiactions from './Notifiactions'
import ProfileService from '../../services/ProfileService'
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [authUserProfile, setAuthUserProfile] = useState(null);
  const { showFullSidebar } = useSidebar();
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
  }
  const fetchAuthUserProfile = useCallback(async () => {
    try {
      console.log("Fetching user profile...");
      console.log("User ID:", user.id);
      const userId = user?.id;
      if (!userId) return;
      const response = await ProfileService.getByUserId(userId);
      if (response?.status === 200) {
        setAuthUserProfile(response?.data?.data);
      } else {
        console.error("Failed to fetch user profile:", response);
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);

    }
  }, [user.id]);

  useEffect(() => {
    fetchAuthUserProfile();
  }, [fetchAuthUserProfile]);
  return (
    <>
        <SidebarContainer />
        <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader title='Account' userData={handleUserData} />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 ">
              <PageHeader title="Account" user={user} module='lead' />
              <div className="row align-items-center">
                <div className="col">

                  <ul className="nav nav-tabs nav-overflow header-tabs">
                    <li className="nav-item">
                      <button className={`nav-link ${activeTab === 'general' ? 'active' : ''}`} onClick={() => setActiveTab('general')}>General</button>
                    </li>
                    {/* <li className="nav-item">
                      <button className={`nav-link ${activeTab === 'billing' ? 'active' : ''}`} onClick={() => setActiveTab('billing')}>Billing</button>
                    </li>
                    <li className="nav-item">
                      <button className={`nav-link ${activeTab === 'members' ? 'active' : ''}`} onClick={() => setActiveTab('members')}>Members</button>
                    </li> */}
                    {/* <li className="nav-item">
                      <button className={`nav-link ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>Security</button>
                    </li>
                    <li className="nav-item">
                      <button className={`nav-link ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>Notifications</button>
                    </li> */}
                  </ul>
                  <div className="mt-4">
                    {activeTab === 'general' && (
                      <General
                        authUserProfile={authUserProfile}

                      />
                    )}
                    {/* {activeTab === 'billing' && <Billing />}
                    {activeTab === 'members' && <Members />} */}
                    {activeTab === 'security' && <Security />}
                    {activeTab === 'notifications' && <Notifiactions />}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Profile