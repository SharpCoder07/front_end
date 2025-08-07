import { createContext, useState, useContext } from 'react';

const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {
  const [showFullSidebar, setShowFullSidebar] = useState(true);
  const toggleSidebar = () => setShowFullSidebar(prev => !prev);

  return (
    <SidebarContext.Provider value={{ showFullSidebar, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebar = () => useContext(SidebarContext);
