import AppSidebar from './AppSidebar';
import AppIconSidebar from './AppIconSidebar';
import { useSidebar } from '../../contexts/SidebarContext';

export default function SidebarContainer() {
  const { showFullSidebar, toggleSidebar } = useSidebar();

  return (
    <div>
      {showFullSidebar ? (
        <AppSidebar onToggle={toggleSidebar} />
      ) : (
        <AppIconSidebar onToggle={toggleSidebar} />
      )}
    </div>
  );
}
