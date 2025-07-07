import React from 'react'
// import { DateFormat } from '../../../../utils/DateFormat';
// import { TbTrash } from 'react-icons/tb';


const ListTechVisit = ({visits, loading, superAdmin, handleDeleteClick}) => {
  // const getStatusBadgeClass = (status) => {
  //       switch (status) {
  //           case 'cancelled':
  //               return 'badge bg-danger';
  //           case 'not-available':
  //               return 'badge bg-secondary';
  //           case 'in-progress':
  //               return 'badge bg-info';
  //           case 'meeting-done':
  //               return 'badge bg-primary';
  //           case 'lead-generated':
  //               return 'badge bg-success';
  //           default:
  //               return 'badge bg-dark';
  //       }
  //   };
  return (
   <table className="table table-sm table-hover table-nowrap card-table">
               <thead>
                 <tr>
                   <th>#</th>
                   <th>Visit Id</th>
                   <th>Visit Date</th>
                   <th>Origin</th>
                   <th>Destination</th>
                   <th>Contact Person</th>
                   <th>Mobile</th>
                   <th>Email</th>
                   <th>Purpose</th>
                   <th>Visit By</th>
                   <th>Assigned By</th>
                   <th>Status</th>
                   {superAdmin && <th>Actions</th>}
                 </tr>
               </thead>
               {/* <tbody>
                 {loading ? (
                   <tr>
                     <td colSpan="11" className="text-center">
                       <div className="spinner-border text-primary" role="status">
                         <span className="sr-only">Loading...</span>
                       </div>
                     </td>
                   </tr>
                 ) : visits?.length === 0 ? (
                   <tr>
                     <td colSpan="11" className="text-center">No visits available</td>
                   </tr>
                 ) : (
                  //  visits?.map((visit, index) => {
                    //  const { id } = visit;
                    //  return (
                    //    <tr key={id}>
                    //      <td>{index + 1}</td>
                    //      <td>{id}</td>
                    //      <td>{DateFormat(visit?.visit_date) || 'N/A'}</td>
                    //      <td>{visit?.origin || 'N/A'}</td>
                    //      <td>{visit?.destination || 'N/A'}</td>
                    //      <td>{visit?.contact_person_name || 'N/A'}</td>
                    //      <td>{visit?.contact_person_number || 'N/A'}</td>
                    //      <td>{visit?.contact_person_email || 'N/A'}</td>
                    //      <td>{visit?.purpose || 'N/A'}</td>
                    //      <td>{visit?.createdBy?.name  || 'N/A'}</td>
                    //      <td>{visit?.assignedBy?.name  || 'N/A'}</td>
                    //      <td> <span className={`${getStatusBadgeClass(visit?.status)} cursor-pointer`}>{visit?.status || 'N/A'} </span></td>
                    //      {superAdmin && (
                    //        <td>
                    //          <button
                    //            className="btn btn-sm btn-danger me-2"
                    //            onClick={() => handleDeleteClick(visit)}
                    //          >
                    //            <TbTrash />
                    //          </button>
                    //        </td>
                    //      )}
                    //    </tr>
                    //  );
                  //  })
                 )}
               </tbody> */}
             </table>
  )
}

export default ListTechVisit