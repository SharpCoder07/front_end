import { useState } from 'react';
import AppSidebar from './AppSidebar';
import AppIconSidebar from './AppIconSidebar';

export default function SidebarContainer() {
  const [showFirstSidebar, setShowFirstSidebar] = useState(true);

  const toggleSidebar = () => {
    setShowFirstSidebar(prev => !prev);
  };

  return (
    <div>
      {showFirstSidebar ? (
        <AppSidebar onToggle={toggleSidebar} showFirstSidebar = {showFirstSidebar} />
      ) : (
        <AppIconSidebar onToggle={toggleSidebar} showFirstSidebar = {showFirstSidebar} />
      )}
    </div>
  );
}
