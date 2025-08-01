
const SampleSidebar = () => {
  return (
    <div>

<div data-bs-theme="">
      <nav className="navbar navbar-vertical navbar-vertical-sm fixed-start navbar-expand-md" id="sidebarSmall">
        <div className="container-fluid">
      
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#sidebarSmallCollapse" aria-controls="sidebarSmallCollapse" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
      
          <a className="navbar-brand" href="index-2.html">
            <img src="assets/img/logo.svg" className="navbar-brand-img 
            mx-auto" alt="..."/>
          </a>
      
          <div className="navbar-user d-md-none">
      
            <div className="dropdown">
      
              <a href="#" id="sidebarSmallIcon" className="dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <div className="avatar avatar-sm avatar-online">
                  <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..."/>
                </div>
              </a>
      
              <div className="dropdown-menu dropdown-menu-end" aria-labelledby="sidebarSmallIcon">
                <a href="profile-posts.html" className="dropdown-item">Profile</a>
                <a href="account-general.html" className="dropdown-item">Settings</a>
                <hr className="dropdown-divider"/>
                <a href="sign-in.html" className="dropdown-item">Logout</a>
              </div>
      
            </div>
      
          </div>
      
          <div className="collapse navbar-collapse" id="sidebarSmallCollapse">
      
            <form className="mt-4 mb-3 d-md-none">
              <div className="input-group input-group-rounded input-group-merge input-group-reverse">
                <input className="form-control" type="search" placeholder="Search" aria-label="Search"/>
                <div className="input-group-text">
                  <span className="fe fe-search"></span>
                </div>
              </div>
            </form>
      
            <hr className="navbar-divider d-none d-md-block mt-0 mb-3"/>
      
            <ul className="navbar-nav">
              <li className="nav-item dropend">
                <a className="nav-link dropdown-toggle active" id="sidebarSmallDashboards" href="#" data-bs-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="true" title="Dashboards">
                  <i className="fe fe-home"></i> <span className="d-md-none">Dashboards</span>
                </a>
                <ul className="dropdown-menu" aria-labelledby="sidebarSmallDashboards">
                  <li className="dropdown-header d-none d-md-block">
                    <h6 className="text-uppercase mb-0">Dashboards</h6>
                  </li>
                  <li>
                    <a href="index-2.html" className="dropdown-item active">
                      Default
                    </a>
                  </li>
                  <li>
                    <a href="dashboard-project-management.html" className="dropdown-item ">
                      Project Management
                    </a>
                  </li>
                  <li>
                    <a href="dashboard-ecommerce.html" className="dropdown-item ">
                      E-Commerce
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropend">
                <a className="nav-link dropdown-toggle " id="sidebarSmallPages" href="#" data-bs-toggle="dropdown" data-bs-auto-close="outside" role="button" aria-haspopup="true" aria-expanded="false">
                  <i className="fe fe-file"></i> <span className="d-md-none">Pages</span>
                </a>
                <ul className="dropdown-menu" aria-labelledby="sidebarSmallPages">
                  <li className="dropdown-header d-none d-md-block">
                    <h6 className="text-uppercase mb-0">Pages</h6>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle " href="#" id="sidebarSmallAccount" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Account
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallAccount">
                      <a className="dropdown-item " href="account-general.html">
                        General
                      </a>
                      <a className="dropdown-item " href="account-billing.html">
                        Billing
                      </a>
                      <a className="dropdown-item " href="account-members.html">
                        Members
                      </a>
                      <a className="dropdown-item " href="account-security.html">
                        Security
                      </a>
                      <a className="dropdown-item " href="account-notifications.html">
                        Notifications
                      </a>
                    </div>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle " href="#" id="sidebarSmallCrm" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      CRM
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallCrm">
                      <a className="dropdown-item " href="crm-contacts.html">
                        Contacts
                      </a>
                      <a className="dropdown-item " href="crm-companies.html">
                        Companies
                      </a>
                      <a className="dropdown-item " href="crm-deals.html">
                        Deals
                      </a>
                    </div>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle " href="#" id="sidebarSmallProfile" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Profile
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallProfile">
                      <a className="dropdown-item " href="profile-posts.html">
                        Posts
                      </a>
                      <a className="dropdown-item " href="profile-groups.html">
                        Groups
                      </a>
                      <a className="dropdown-item " href="profile-projects.html">
                        Projects
                      </a>
                      <a className="dropdown-item " href="profile-files.html">
                        Files
                      </a>
                      <a className="dropdown-item " href="profile-subscribers.html">
                        Subscribers
                      </a>
                    </div>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle " href="#" id="sidebarSmallProject" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Project
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallProject">
                      <a className="dropdown-item " href="project-overview.html">
                        Overview
                      </a>
                      <a className="dropdown-item " href="project-files.html">
                        Files
                      </a>
                      <a className="dropdown-item " href="project-reports.html">
                        Reports
                      </a>
                      <a className="dropdown-item " href="project-new.html">
                        New project
                      </a>
                    </div>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle " href="#" id="sidebarSmallTeam" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Team
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallTeam">
                      <a className="dropdown-item " href="team-overview.html">
                        Overview
                      </a>
                      <a className="dropdown-item " href="team-projects.html">
                        Projects
                      </a>
                      <a className="dropdown-item " href="team-members.html">
                        Members
                      </a>
                      <a className="dropdown-item " href="team-new.html">
                        New team
                      </a>
                    </div>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle " href="#" id="sidebarSmallFeed" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Feed
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallFeed">
                      <a className="dropdown-item " href="feed.html">
                        Platform
                      </a>
                      <a className="dropdown-item " href="social-feed.html">
                        Social
                      </a>
                    </div>
                  </li>
                  <li>
                    <a className="dropdown-item " href="wizard.html">
                      Wizard
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item " href="kanban.html">
                      Kanban
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item " href="orders.html">
                      Orders
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item " href="invoice.html">
                      Invoice
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item " href="pricing.html">
                      Pricing
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item" data-bs-toggle="tooltip" data-bs-placement="right" data-template='<div className="tooltip d-none d-md-block" role="tooltip"><div className="arrow"></div><div className="tooltip-inner"></div></div>' title="Widgets">
                <a className="nav-link " href="widgets.html">
                  <i className="fe fe-grid"></i> <span className="d-md-none">Widgets</span>
                </a>
              </li>
              <li className="nav-item dropend">
                <a className="nav-link dropdown-toggle" id="sidebarSmallAuth" href="#" data-bs-toggle="dropdown" data-bs-auto-close="outside" role="button" aria-haspopup="true" aria-expanded="false">
                  <i className="fe fe-user"></i> <span className="d-md-none">Auth</span>
                </a>
                <ul className="dropdown-menu" aria-labelledby="sidebarSmallAuth">
                  <li className="dropdown-header d-none d-md-block">
                    <h6 className="text-uppercase mb-0">Authentication</h6>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle" href="#" id="sidebarSmallSignIn" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Sign in
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallSignIn">
                      <a className="dropdown-item" href="sign-in-cover.html">
                        Cover
                      </a>
                      <a className="dropdown-item" href="sign-in-illustration.html">
                        Illustration
                      </a>
                      <a className="dropdown-item" href="sign-in-basics.html">
                        Basic
                      </a>
                    </div>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle" href="#" id="sidebarSmallSignUp" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Sign up
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallSignUp">
                      <a className="dropdown-item" href="sign-up-cover.html">
                        Cover
                      </a>
                      <a className="dropdown-item" href="sign-up-illustration.html">
                        Illustration
                      </a>
                      <a className="dropdown-item" href="sign-up.html">
                        Basic
                      </a>
                    </div>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle" href="#" id="sidebarSmallPassword" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Password reset
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallPassword">
                      <a className="dropdown-item" href="password-reset-cover.html">
                        Cover
                      </a>
                      <a className="dropdown-item" href="password-reset-illustration.html">
                        Illustration
                      </a>
                      <a className="dropdown-item" href="password-reset.html">
                        Basic
                      </a>
                    </div>
                  </li>
                  <li className="dropend">
                    <a className="dropdown-item dropdown-toggle" href="#" id="sidebarSmallError" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                      Error
                    </a>
                    <div className="dropdown-menu" aria-labelledby="sidebarSmallError">
                      <a className="dropdown-item" href="error-illustration.html">
                        Illustration
                      </a>
                      <a className="dropdown-item" href="error.html">
                        Basic
                      </a>
                    </div>
                  </li>
                </ul>
              </li>
              <li className="nav-item d-md-none">
                <a className="nav-link" href="#sidebarOffcanvasActivity" data-bs-toggle="offcanvas" aria-controls="sidebarOffcanvasActivity">
                  <span className="fe fe-bell"></span> Notifications
                </a>
              </li>
            </ul>
      
           
            <hr className="navbar-divider my-3"/>
      
           
            <ul className="navbar-nav mb-md-4">
              <li className="nav-item dropend">
                <a className="nav-link dropdown-toggle " id="sidebarSmallBasics" href="#" data-bs-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false" title="Basics">
                  <i className="fe fe-clipboard"></i> <span className="d-md-none">Basics</span>
                </a>
                <ul className="dropdown-menu" aria-labelledby="sidebarSmallBasics">
                  <li className="dropdown-header d-none d-md-block">
                    <h6 className="text-uppercase mb-0">Basics</h6>
                  </li>
                  <li>
                    <a href="docs/getting-started.html" className="dropdown-item ">
                      Getting Started
                    </a>
                  </li>
                  <li>
                    <a href="docs/design-file.html" className="dropdown-item ">
                      Design File
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link " href="docs/components.html" data-bs-toggle="tooltip" data-bs-placement="right" data-template='<div className="tooltip d-none d-md-block" role="tooltip"><div className="arrow"></div><div className="tooltip-inner"></div></div>' title="Components">
                  <i className="fe fe-book-open"></i> <span className="d-md-none">Components</span>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " href="docs/changelog.html" data-bs-toggle="tooltip" data-bs-placement="right" data-template='<div className="tooltip d-none d-md-block" role="tooltip"><div className="arrow"></div><div className="tooltip-inner"></div></div>' title="Changelog">
                  <i className="fe fe-git-branch"></i> <span className="d-md-none">Changelog</span> <span className="badge bg-primary ms-auto d-md-none">v2.3.0</span>
                </a>
              </li>
            </ul>
      
           
            <div className="mt-auto"></div>
      
              <div className="mb-4" data-bs-toggle="tooltip" data-bs-placement="right" data-template='<div className="tooltip d-none d-md-block" role="tooltip"><div className="arrow"></div><div className="tooltip-inner"></div></div>' title="Customize">
                <a className="btn w-100 btn-primary" data-bs-toggle="offcanvas" href="#offcanvasDemo" aria-controls="offcanvasDemo">
                  <i className="fe fe-sliders"></i> <span className="d-md-none ms-2">Customize</span>
                </a>
              </div>
      
              <div className="navbar-user d-none d-md-flex flex-column" id="sidebarSmallUser">
      
               
                <a className="navbar-user-link mb-3" data-bs-toggle="offcanvas" href="#sidebarOffcanvasSearch" aria-controls="sidebarOffcanvasSearch">
                  <span className="icon">
                    <i className="fe fe-search"></i>
                  </span>
                </a>
      
               
                <a className="navbar-user-link mb-3" data-bs-toggle="offcanvas" href="#sidebarOffcanvasActivity" aria-controls="sidebarOffcanvasActivity">
                  <span className="icon">
                    <i className="fe fe-bell"></i>
                  </span>
                </a>
      
               
                <div className="dropend">
      
                 
                  <a href="#" id="sidebarSmallIconCopy" className="dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                    <div className="avatar avatar-sm avatar-online">
                      <img src="assets/img/avatars/profiles/avatar-1.jpg" className="avatar-img rounded-circle" alt="..."/>
                    </div>
                  </a>
      
                 
                  <div className="dropdown-menu" aria-labelledby="sidebarSmallIconCopy">
                    <a href="profile-posts.html" className="dropdown-item">Profile</a>
                    <a href="account-general.html" className="dropdown-item">Settings</a>
                    <hr className="dropdown-divider"/>
                    <a href="sign-in.html" className="dropdown-item">Logout</a>
                  </div>
      
                </div>
      
              </div>
      
          </div>
      
        </div>
      </nav>
    </div>


    </div>
  )
}

export default SampleSidebar