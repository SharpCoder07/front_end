import React from 'react'
import Sidebar from '../../components/AppSidebar'
import Header from '../../components/AppHeader'

export default function Customer() {
  return (
    <>
      <Sidebar />
      <div className="main-content">
        <Header title = 'Customer' />
      </div>    
    </>
  )
}
