import React from 'react'

function Dummy() {
  return (
    <div>


<div class="card">
  <div class="card-header">
    <h4 class="card-header-title">Active Projects</h4>
    <a href="#!" class="btn btn-sm btn-white">Export</a>
  </div>
  <div class="table-responsive mb-0" data-list='{"valueNames": ["project-project", "project-status", "project-progress", "project-date"]}'>
    <table class="table table-sm table-nowrap card-table table-hover">
      <thead>
        <tr>
          <th>
            <a href="#" class="text-body-secondary list-sort" data-sort="project-project">Project</a>
          </th>
          <th>
            <a href="#" class="text-body-secondary list-sort" data-sort="project-status">Status</a>
          </th>
          <th>
            <a href="#" class="text-body-secondary list-sort" data-sort="project-progress">Progress</a>
          </th>
          <th>
            <a href="#" class="text-body-secondary list-sort" data-sort="project-date">Due date</a>
          </th>
          <th class="text-end">Team</th>
          <th></th>
        </tr>
      </thead>
      <tbody class="list">
        <tr>
          <td class="project-project">
            <h4 class="fw-normal mb-1">Update the API</h4>
            <small class="text-body-secondary">Oki Doki Collective</small>
          </td>
          <td class="project-status">
            <span class="badge text-bg-warning-subtle">In progress</span>
          </td>
          <td class="project-progress">
            <div class="d-flex align-items-center">
              <div class="me-3">55%</div>
              <div class="progress progress-sm" style={{minWidth: "40px"}}>
                <div class="progress-bar bg-secondary" role="progressbar" style={{width: "55%"}} aria-valuenow="55" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div>
          </td>
          <td class="project-date">
            <time datetime="2018-10-24">07/24/18</time>
          </td>
          <td class="text-end">
            <div class="avatar-group">
              <a href="profile-posts.html" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                <img src="assets/img/avatars/profiles/avatar-1.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="profile-posts.html" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                <img src="assets/img/avatars/profiles/avatar-2.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="profile-posts.html" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Adolfo Hess">
                <img src="assets/img/avatars/profiles/avatar-3.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="profile-posts.html" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Daniela Dewitt">
                <img src="assets/img/avatars/profiles/avatar-4.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
            </div>
          </td>
          <td class="text-end">
            <div class="dropdown">
              <a href="#" class="dropdown-ellipses dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <i class="fe fe-more-vertical"></i>
              </a>
              <div class="dropdown-menu dropdown-menu-end">
                <a href="#!" class="dropdown-item">Action</a>
                <a href="#!" class="dropdown-item">Another action</a>
                <a href="#!" class="dropdown-item">Something else here</a>
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <td class="project-project">
            <h4 class="fw-normal mb-1">Release v1.2-Beta</h4>
            <small class="text-body-secondary">Oki Doki Collective</small>
          </td>
          <td class="project-status">
            <span class="badge text-bg-warning-subtle">In progress</span>
          </td>
          <td class="project-progress">
            <div class="d-flex align-items-center">
              <div class="me-3">25%</div>
              <div class="progress progress-sm" style={{minWidth: "40px"}}>
                <div class="progress-bar bg-secondary" role="progressbar" style={{width: "25%"}} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div>
          </td>
          <td class="project-date">
            <time datetime="2018-10-24">08/26/18</time>
          </td>
          <td class="text-end">
            <div class="avatar-group justify-content-end">
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                <img src="assets/img/avatars/profiles/avatar-1.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                <img src="assets/img/avatars/profiles/avatar-2.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Adolfo Hess">
                <img src="assets/img/avatars/profiles/avatar-3.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
            </div>
          </td>
          <td class="text-end">
            <div class="dropdown">
              <a href="#" class="dropdown-ellipses dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <i class="fe fe-more-vertical"></i>
              </a>
              <div class="dropdown-menu dropdown-menu-end">
                <a href="#!" class="dropdown-item">Action</a>
                <a href="#!" class="dropdown-item">Another action</a>
                <a href="#!" class="dropdown-item">Something else here</a>
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <td class="project-project">
            <h4 class="fw-normal mb-1">GDPR Compliance</h4>
            <small class="text-body-secondary">Oki Doki Collective</small>
          </td>
          <td class="project-status">
            <span class="badge text-bg-success-subtle">Completed</span>
          </td>
          <td class="project-progress">
            <div class="d-flex align-items-center">
              <div class="me-3">100%</div>
              <div class="progress progress-sm" style={{minWidth: "40px"}}>
                <div class="progress-bar bg-secondary" role="progressbar" style={{width: "100%"}} aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div>
          </td>
          <td class="project-date">
            <time datetime="2018-10-24">06/19/18</time>
          </td>
          <td class="text-end">
            <div class="avatar-group justify-content-end">
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                <img src="assets/img/avatars/profiles/avatar-1.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                <img src="assets/img/avatars/profiles/avatar-2.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Adolfo Hess">
                <img src="assets/img/avatars/profiles/avatar-3.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
            </div>
          </td>
          <td class="text-end">
            <div class="dropdown">
              <a href="#" class="dropdown-ellipses dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <i class="fe fe-more-vertical"></i>
              </a>
              <div class="dropdown-menu dropdown-menu-end">
                <a href="#!" class="dropdown-item">Action</a>
                <a href="#!" class="dropdown-item">Another action</a>
                <a href="#!" class="dropdown-item">Something else here</a>
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <td class="project-project">
            <h4 class="fw-normal mb-1">v1.2 Documentation</h4>
            <small class="text-body-secondary">Oki Doki Collective</small>
          </td>
          <td class="project-status">
            <span class="badge text-bg-danger-subtle">Cancelled</span>
          </td>
          <td class="project-progress">
            <div class="d-flex align-items-center">
              <div class="me-3">0%</div>
              <div class="progress progress-sm" style={{minWidth: "40px"}}>
                <div class="progress-bar bg-secondary" role="progressbar" style={{width: "0%"}} aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div>
          </td>
          <td class="project-date">
            <time datetime="2018-10-24">06/25/18</time>
          </td>
          <td class="text-end">
            <div class="avatar-group justify-content-end">
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                <img src="assets/img/avatars/profiles/avatar-1.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                <img src="assets/img/avatars/profiles/avatar-2.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
            </div>
          </td>
          <td class="text-end">
            <div class="dropdown">
              <a href="#" class="dropdown-ellipses dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <span class="fe fe-more-vertical"></span>
              </a>
              <div class="dropdown-menu dropdown-menu-end">
                <a href="#!" class="dropdown-item">Action</a>
                <a href="#!" class="dropdown-item">Another action</a>
                <a href="#!" class="dropdown-item">Something else here</a>
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <td class="project-project">
            <h4 class="fw-normal mb-1">Plan design offsite</h4>
            <small class="text-body-secondary">Oki Doki Collective</small>
          </td>
          <td class="project-status">
            <span class="badge text-bg-success-subtle">Completed</span>
          </td>
          <td class="project-progress">
            <div class="d-flex align-items-center">
              <div class="me-3">100%</div>
              <div class="progress progress-sm" style={{minWidth: "40px"}}>
                <div class="progress-bar bg-secondary" role="progressbar" style={{width: "100%"}} aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
            </div>
          </td>
          <td class="project-date">
            <time datetime="2018-10-24">06/30/18</time>
          </td>
          <td class="text-end">
            <div class="avatar-group justify-content-end">
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Dianna Smiley">
                <img src="assets/img/avatars/profiles/avatar-1.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Ab Hadley">
                <img src="assets/img/avatars/profiles/avatar-2.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Adolfo Hess">
                <img src="assets/img/avatars/profiles/avatar-3.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
              <a href="#!" class="avatar avatar-xs" data-bs-toggle="tooltip" title="Daniela Dewitt">
                <img src="assets/img/avatars/profiles/avatar-4.jpg" class="avatar-img rounded-circle" alt="..."/>
              </a>
            </div>
          </td>
          <td class="text-end">
            <div class="dropdown">
              <a href="#" class="dropdown-ellipses dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <i class="fe fe-more-vertical"></i>
              </a>
              <div class="dropdown-menu dropdown-menu-end">
                <a href="#!" class="dropdown-item">Action</a>
                <a href="#!" class="dropdown-item">Another action</a>
                <a href="#!" class="dropdown-item">Something else here</a>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
    </div>
  )
}

export default Dummy