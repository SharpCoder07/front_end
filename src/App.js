import React from 'react'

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



  return (
    <Routes>
      <Route index path="/" name="Home" element={<Dashboard />} />




      <Route path='profiling' element={<Profiling />} />
      <Route path='profiling/create' element={<CreateProfiling />} />
      <Route path='profiling/edit/:id' element={<EditProfiling />} />
      <Route path='profiling/view/:id' element={<ViewProfile />} />



      <Route path='leads' element={<Lead />} />
      <Route path='leads/create' element={<CreateLead />} />
      <Route path='leads/edit/:id' element={<EditLead />} />
      <Route path='leads/view/:id' element={<ViewLead />} />




      <Route path='customers' element={<Customer />} />
      <Route path='customers/create' element={<CreateCustomer />} />
      <Route path='customers/edit/:id' element={<EditCustomer />} />
      <Route path='customers/view/:id' element={<ViewCustomer />} />



      <Route path='users' element={<User />} />
      <Route path='users/create' element={<User />} />
      <Route path='users/edit/:id' element={<User />} />



      <Route path='sales' element={<Sale />} />
      <Route path='sales/create' element={<Sale />} />
      <Route path='sales/edit/:id' element={<Sale />} />

      <Route path='localization' element={<Localization />} />
      <Route path='currency' element={<Currency />} />
      <Route path='general-settings' element={<GeneralSettings />} />
      <Route path='module-settings' element={<ModuleSettings />} />

      <Route path="*" element={<NoMatch />} />
    </Routes>
  )
}

export default App;
