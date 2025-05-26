import React from 'react';

const EmployeesTab = ({ employees }) => {
  return (
    <>
      {employees?.length > 0 ? (
       <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
          <table className="table table-striped mb-0">
            <thead className="bg-light position-sticky top-0">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Designation</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{`${employee.first_name} ${employee.last_name}`}</td>
                  <td>{employee.email}</td>
                  <td>{employee.phone}</td>
                  <td>{employee.department?.name || 'N/A'}</td>
                  <td>{employee.designation?.name || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className='text-center'>No subscriptions found</p>
      )}
    </>
  );
};

export default EmployeesTab;