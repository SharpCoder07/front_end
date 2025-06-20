const EmployeesTab = ({ employees }) => {
  return (
    <>
      {employees?.length > 0 ? (
        <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
          <table className="table table-striped mb-0">
            <thead className="bg-light position-sticky top-0">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Designation</th>
                <th>Gender</th>
                <th>Is Contact Person</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{`${employee.first_name} ${employee.last_name}`}</td>
                  <td>{employee.email}</td>
                  <td>{employee.phone}</td>
                  <td>{employee?.designation?.name || 'N/A'}</td>
                  <td>{employee.gender || 'N/A'}</td>
                  <td>{employee.is_contact_person ? 'Yes' : 'No' || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className='text-center'>No employees found</p>
      )}
    </>
  );
};

export default EmployeesTab;