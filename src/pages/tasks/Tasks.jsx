import React from 'react';
import PageHeader from '../../components/PageHeader';
import AppHeader from '../../components/AppHeader';
import AppSidebar from '../../components/AppSidebar';

const Tasks = () => {
  return (
    <div>
      <AppSidebar />

      <div className="main-content">
        <AppHeader />

        <div className="container-fluid">
          <div className='row justify-content-center'>
            <div className="col-12">
              <PageHeader title="Task Summary" button_label="Create Task" link_to="create" className="btn btn-primary" />
              <div className="card p-4">

                <div className="row">
                  {/* Task Not Started */}
                  <div className="col-md-2 col-sm-4 col-6 mb-3">
                    <div className='border-end pe-3'>
                      <h3 className='text-muted'><span className='text-secondary'>0</span> Not Started</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>0</span></p>
                    </div>
                  </div>

                  {/* Task In Progress */}
                  <div className="col-md-2 col-sm-4 col-6 mb-3">
                    <div className='border-end pe-3'>
                      <h3 className='text-info'><span className='text-secondary'>0</span> In Progress</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>0</span></p>
                    </div>
                  </div>

                  {/* Task Testing */}
                  <div className="col-md-2 col-sm-4 col-6 mb-3">
                    <div className='border-end pe-3'>
                      <h3 className='text-primary'><span className='text-secondary'>0</span> Testing</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>0</span></p>
                    </div>
                  </div>

                  {/* Task Awaiting Feedback */}
                  <div className="col-md-3 col-sm-4 col-6 mb-3">
                    <div className='border-end pe-3'>
                      <h3 className='text-warning'><span className='text-secondary'>0</span> Awaiting Feedback</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>0</span></p>
                    </div>
                  </div>

                  {/* Task Complete */}
                  <div className="col-md-2 col-sm-4 col-6 mb-3">
                    <div className=''>
                      <h3 className='text-success'><span className='text-secondary'>0</span> Complete</h3>
                      <p>Tasks assigned to me: <span className='text-secondary'>0</span></p>
                    </div>
                  </div>
                </div>
                <hr />

              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
