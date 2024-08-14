import React from 'react'
import Sidebar from '../../components/AppSidebar'
import Header from '../../components/AppHeader'

export default function User() {
  return (
    <>
      <Sidebar />
      <div className="main-content">
        <Header title = 'Users' />
      </div>
    </>
  )
}
