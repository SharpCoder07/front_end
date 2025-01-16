import React from 'react'

export const SystemLogs = () => {
    return (
        <div class="col-12 col-md-12 col-lg-4 mb-4">
            <div class="card">
                <div class="card-header">
                    <h4 class="card-header-title">Recent Activity</h4><a class="small" href="#!">View all</a>
                </div>
                <div class="card-body">
                    <div class="list-group list-group-flush list-group-activity my-n3">
                        <div class="list-group-item">
                            <div class="row">
                                <div class="col-auto">
                                    <div class="avatar avatar-sm">
                                        <div class="avatar-title fs-lg bg-primary-subtle rounded-circle text-primary"><i
                                            class="fe fe-mail"></i></div>
                                    </div>
                                </div>
                                <div class="col ms-n2">
                                    <h5 class="mb-1">Launchday 1.4.0 update email sent</h5>
                                    <p class="small text-gray-700 mb-0">Sent to all 1,851 subscribers over a 24 hour period</p>
                                    <small class="text-body-secondary">2m ago</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
