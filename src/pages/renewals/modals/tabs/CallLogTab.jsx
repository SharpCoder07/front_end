import React from 'react'

const CallLogTab = ({callLogs}) => {
  return (
  //   <div className="table-responsive">
  //               <table className="table table-hover table-sm">
  //                 <thead>
  //                   <tr>
  //                     <th scope="col">ID</th>
  //                     <th scope="col">Type</th>
  //                     <th scope="col">Status</th>
  //                     <th scope="col">Feedback Type</th>
  //                     <th scope="col">Response</th>
  //                     <th scope="col">Reschedule</th>
  //                     <th scope="col">Remarks</th>
  //                     <th scope="col">Called By</th>
  //                   </tr>
  //                 </thead>
  //                 <tbody className="list fs-base">
  //                   {callLogs && Array.isArray(callLogs) && callLogs.length > 0 ? (
  //                     callLogs.map((row, index) => (
  //                       <tr key={row?.id}>
  //                         <td>{index + 1}</td>
  //                         <td>{row?.type || 'Type not found'}</td>
  //                         <td>{row?.status || 'Status not found'}</td>
  //                         <td>{row?.feedback_type || 'Feedback type not found'}</td>
  //                         <td>{row?.response || 'Response not found'}</td>
  //                         <td>{row?.rescheduled_at || 'Reschedule date not found'}</td>
  //                         <td>{row?.remarks || 'Remarks not found'}</td>
  //                         <td>{row?.calledBy?.name || 'Calledby not found'}</td>
  //                       </tr>
  //                     ))
  //                   ) : (
  //                     <tr>
  //                       <td colSpan="8" className='text-center'>No call logs available</td>
  //                     </tr>
  //                   )}
  //                 </tbody>
  //               </table>

  //             </div>
  <div>Call Log</div>
  )
}

export default CallLogTab