import React from 'react'
import Customer from './pages/customers/Customer';
import Lead from './pages/leads/Lead';
import Sale from './pages/sales/Sale';
import User from './pages/users/User';
import {Routes, Route} from 'react-router-dom';
import Profiling from './pages/profiling/Profiling';
import CreateProfiling from './pages/profiling/CreateProfiling';
import NoMatch from './pages/NoMatch';
import EditProfiling from './pages/profiling/EditProfiling';
import ImportLeads from './pages/leads/ImportLeads';
import ViewProfile from './pages/profiling/ViewProfile';
import Dashboard from './components/Dashboard';
import "./App.css"


function App() {
  return (
      <Routes>
        <Route index path="/" name="Home" element={<Dashboard/>} />
        <Route path='profiling' element={<Profiling />} />
        <Route path='profiling/edit' element={<EditProfiling />} />
        <Route path='profiling/create' element={<CreateProfiling />} />
        <Route path='profiling/view' element={<ViewProfile />} />

        <Route path='lead' element={<Lead />} />
        <Route path='/importleads' element={<ImportLeads/>} />
        <Route path='lead/overview' element={<Lead />} />
        <Route path='lead/edit/:id' element={<Lead />} />


        <Route path='user' element={<User />}/>
        <Route path='user/create' element={<User />}/>
        <Route path='user/edit/:id' element={<User />}/>

        <Route path='customer' element={<Customer />}/>
        <Route path='customer/create' element={<Customer />}/>
        <Route path='customer/edit/:id' element={<Customer />}/>

        <Route path='sale' element={<Sale />} />
        <Route path='sale/create' element={<Sale />} />
        <Route path='sale/edit/:id' element={<Sale />} />
        
        <Route path="*" element={<NoMatch />} />
      </Routes>
  )
}

export default App;
