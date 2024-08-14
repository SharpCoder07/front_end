import React from 'react'
import Sidebar from '../../components/AppSidebar'
import Header from '../../components/AppHeader'

export default function Lead() {
  return (
    <>
      <Sidebar />
      <div className="main-content">
        <Header title = 'Leads' />
        <h1>Lead</h1>
      </div>
    </>
  )
}
