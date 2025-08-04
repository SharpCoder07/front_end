import { createContext, useState, useContext } from 'react';

const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {
  const [showFirstSidebar, setShowFirstSidebar] = useState(true);
  const toggleSidebar = () => setShowFirstSidebar(prev => !prev);

  return (
    <SidebarContext.Provider value={{ showFirstSidebar, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebar = () => useContext(SidebarContext);
