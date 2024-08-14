import React from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'

const CreateProfiling = () => {
  return (
    <>
    <div className="main-content">
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 col-xl-8">
              <PageHeader title = 'Profiling' />
              {/* Form */}
              <form>
                <div className="row justify-content-between align-items-center">
                  <div className="col-12 col-md-6">
                    {/* Name */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        Name
                      </label>
                      {/* Input */}
                      <input type="text" name="name" required className="form-control" />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* Email address */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="mb-1">
                        Email address
                      </label>
                      {/* Input */}
                      <input type="email" name="email" required className="form-control" />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* Phone no */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="mb-1">
                        Phone no
                      </label>
                      {/* Input */}
                      <input type="phone" name="phone" required className="form-control" />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* Mobile No */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="mb-1">
                        Mobile No
                      </label>
                      {/* Input */}
                      <input type="phone" name="mobile" required className="form-control" />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* Address */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        Address
                      </label>
                      {/* Input */}
                      <textarea name="address" className="form-control" rows={1}></textarea>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* City */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        City
                      </label>
                      {/* Input */}
                      <input type="text" name="city" className="form-control" />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* State */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        State
                      </label>
                      {/* Input */}
                      <input type="text" name="state" className="form-control" />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* Country */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        Country
                      </label>
                      {/* Input */}
                      <input type="text" name="country" className="form-control" />
                    </div>
                  </div>
                </div> 
                {/* / .row */}
                <div className="row">
                  <div className="col-12 col-md-6">
                    {/* Company */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        Company
                      </label>
                      {/* Input */}
                      <input type="text" name="company" required className="form-control" />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* Department */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        Department
                      </label>
                      {/* Input */}
                      <input type="text" name="department" className="form-control" />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    {/* Company */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        Designation
                      </label>
                      {/* Input */}
                      <input type="text" name="designation" className="form-control" />
                    </div>
                  </div>
                  <div className="col-12">
                    {/* Description */}
                    <div className="form-group">
                      {/* Label */}
                      <label className="form-label">
                        Description
                      </label>
                      {/* Input */}
                      <textarea name="description" className="form-control" rows={3}></textarea>
                    </div>
                  </div>
                </div> 
                {/* / .row */}
                {/* Button */}
                <button className="btn btn-primary">
                  Save                
                </button>
              </form>
              <hr className="my-5" />
            </div>
          </div>
        </div>
      </div>  
    </div>
    </>
  )
}

export default CreateProfiling