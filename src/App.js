import React,{useState,useEffect} from 'react'
import axios from 'axios'; 
import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import NoMatch from './pages/NoMatch';
import "./App.css"
import Profiling from './pages/profiling/Profiling';
import CreateProfiling from './pages/profiling/CreateProfiling';
import EditProfiling from './pages/profiling/EditProfiling';
import ViewProfile from './pages/profiling/ViewProfile';
import Lead from './pages/leads/Lead';
import CreateLead from './pages/leads/CreateLead';
import EditLead from './pages/leads/EditLead';
import ViewLead from './pages/leads/ViewLead';
import Customer from './pages/customers/Customer';
import CreateCustomer from './pages/customers/CreateCustomer'
import EditCustomer from './pages/customers/EditCustomer';
import ViewCustomer from './pages/customers/ViewCustomer';
import Sale from './pages/sales/Sale';
import User from './pages/users/User';
import Localization from './pages/configurations/localization/Localization';
import Currency from './pages/configurations/currency/Currency';
import GeneralSettings from './pages/configurations/general settings/GeneralSettings';
import ModuleSettings from './pages/configurations/module settings/ModuleSettings';


function App() {

  const [moduleSettings, setModuleSettings] = useState(null);
  const [sidebarData, setSidebarData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const settingsResponse = await axios.get('/api/modulesettings');
        setModuleSettings(settingsResponse.data);


        const sidebarResponse = await axios.get('/api/sidebardata');
        setSidebarData(sidebarResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);


  const isRouteDisabled = (routeName) => {
    const route = moduleSettings?.data.value.find(item => item.name === routeName);
    return route ? route.value : false;
  };




  return (
    <Routes>
      <Route index path="/" name="Home" element={<Dashboard />} />


      {/* Profiling */}
      {!isRouteDisabled("Profiling") && (
        <>
          <Route path='profiling' element={<Profiling />} />
          <Route path='profiling/create' element={<CreateProfiling />} />
          <Route path='profiling/edit/:id' element={<EditProfiling />} />
          <Route path='profiling/view/:id' element={<ViewProfile />} />
        </>
      )}


      {/* Leads */}
      {!isRouteDisabled("Leads") && (
        <>
          <Route path='leads' element={<Lead />} />
          <Route path='leads/create' element={<CreateLead />} />
          <Route path='leads/edit/:id' element={<EditLead />} />
          <Route path='leads/view/:id' element={<ViewLead />} />
        </>
      )}


      {/* Customers */}
      {!isRouteDisabled("Customers") && (
        <>
          <Route path='customers' element={<Customer />} />
          <Route path='customers/create' element={<CreateCustomer />} />
          <Route path='customers/edit/:id' element={<EditCustomer />} />
          <Route path='customers/view/:id' element={<ViewCustomer />} />
        </>
      )}


      {/* Users */}
      {!isRouteDisabled("Users") && (
        <>
          <Route path='users' element={<User />} />
          <Route path='users/create' element={<User />} />
          <Route path='users/edit/:id' element={<User />} />
        </>
      )}

      {/* Sales */}
      {!isRouteDisabled("Sales") && (
        <>
          <Route path='sales' element={<Sale />} />
          <Route path='sales/create' element={<Sale />} />
          <Route path='sales/edit/:id' element={<Sale />} />
        </>
      )}

      {/* Configurations */}
      {!isRouteDisabled("Localization") && <Route path='localization' element={<Localization />} />}
      {!isRouteDisabled("Currency") && <Route path='currency' element={<Currency />} />}
      {!isRouteDisabled("General Settings") && <Route path='general-settings' element={<GeneralSettings />} />}
      {!isRouteDisabled("Module Settings") && <Route path='module-settings' element={<ModuleSettings />} />}

      <Route path="*" element={<NoMatch />} />
    </Routes>
  )
}

export default App;
