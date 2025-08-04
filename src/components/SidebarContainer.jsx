import AppSidebar from './AppSidebar';
import AppIconSidebar from './AppIconSidebar';
import { useSidebar } from '../contexts/SidebarContext';

export default function SidebarContainer() {
  const { showFirstSidebar, toggleSidebar } = useSidebar();

  return (
    <div>
      {showFirstSidebar ? (
        <AppSidebar onToggle={toggleSidebar} showFirstSidebar={showFirstSidebar} />
      ) : (
        <AppIconSidebar onToggle={toggleSidebar} showFirstSidebar={showFirstSidebar} />
      )}
    </div>
  );
}
