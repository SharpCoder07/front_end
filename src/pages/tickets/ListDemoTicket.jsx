import React from 'react'
import { ToastContainer } from 'react-toastify';

const ListDemoTicket = () => {
    return (
        <>
            <table className="table table-sm table-nowrap">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope='col'>Ticket No</th>
                        <th scope="col">Plan Name</th>
                        <th scope="col">Customer Name</th>
                        <th scope="col">Title</th>
                        <th scope="col">Assign To</th>
                        <th scope="col">Created On</th>
                        <th scope="col">Closed On</th>
                        <th scope="col">Status</th>
                        <th scope="col">Priority</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>12345</td>
                        <td>Basic Plan</td>
                        <td>John Doe</td>
                        <td>Issue with payment</td>
                        <td>Jane Smith</td>
                        <td>2023-10-01</td>
                        <td>2023-10-05</td>
                        <td><span className="badge bg-success">Closed</span></td>
                        <td><span className="badge bg-warning">High</span></td>
                        <td><button className="btn btn-primary">View</button></td>
                    </tr>
                </tbody>
            </table>
            {/* <div className="text-center">No data found</div> */}
            <ToastContainer />
        </>
    )
}

export default ListDemoTicket