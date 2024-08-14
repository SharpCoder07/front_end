import React from 'react'
import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import Customer from './pages/customers/Customer';
import Lead from './pages/leads/Lead';
import Sale from './pages/sales/Sale';
import User from './pages/users/User';
import {Routes, Route} from 'react-router-dom';
import Profiling from './pages/profiling/Profiling';
import CreateProfiling from './pages/profiling/CreateProfiling';
import NoMatch from './pages/NoMatch';
import EditProfiling from './pages/profiling/EditProfiling';

function App() {
  return (
      <Routes>
        <Route index path="/" name="Home" element={<Layout />} />
        <Route path='dashboard' element={<Dashboard />}/>
        <Route path='profiling' element={<Profiling />} />
          {/* <Route path='create' element={<CreateDailing />} /> */}
          {/* <Route path="*" element={<NoMatch />} /> */}
        {/* </Route> */}
        <Route path='profiling/create' element={<CreateProfiling />} />
        <Route path='profiling/edit/:id' element={<EditProfiling />} />

        <Route path='user' element={<User />}/>
        <Route path='user/create' element={<User />}/>
        <Route path='user/edit/:id' element={<User />}/>

        <Route path='customer' element={<Customer />}/>
        <Route path='customer/create' element={<Customer />}/>
        <Route path='customer/edit/:id' element={<Customer />}/>

        <Route path='lead' element={<Lead />} />
        <Route path='lead/create' element={<Lead />} />
        <Route path='lead/edit/:id' element={<Lead />} />

        <Route path='sale' element={<Sale />} />
        <Route path='sale/create' element={<Sale />} />
        <Route path='sale/edit/:id' element={<Sale />} />
        
        <Route path="*" element={<NoMatch />} />
      </Routes>
  )
}

export default App;
