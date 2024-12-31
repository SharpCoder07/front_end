import React from 'react'
import { Link } from 'react-router-dom'
import { BsFillTrashFill } from "react-icons/bs";
import { FaEye } from "react-icons/fa";


export const Ticket = (props) => {
    const statusClasses = {
        open: 'bg-danger',
        disputed: 'bg-warning',
        reopened: 'bg-primary',
        closed: 'bg-success',
    };
    const priorityClasses = {
        high: 'bg-danger',
        medium: 'bg-warning',
        low: 'bg-primary',
        urgent: 'bg-success',
    }
    const handleEdit = (record) => {
        console.log(record);
    }
    const handleDelete = (id) => {
        console.log(id);
    }
    return (
        <>
            <div className="container-fluid">
                <div className="card row">
                    <div className="card-header">
                        <div className="card-title">
                            <div className="row align-items-end">
                                <div className="col">
                                    <h2 className="header-title">
                                        {props?.company}
                                    </h2>
                                </div>
                                <div className="col-auto">
                                    <a href="#!" className="btn btn-primary btn-sm">
                                        Create Ticket
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card-body">
                        <div className="list-group list-group-flush list-group-activity my-n3">
                            {/* Example static content */}
                            <div className="list-group-item">
                                <div className="row">
                                    <div className="table-responsive">
                                        <table className="table table-sm table-hover table-nowrap card-table">
                                            <thead>
                                                <tr>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Plan Name</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Description</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Checklist</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Priority</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Status</Link>
                                                    </th>
                                                    <th scope="col">
                                                        <Link className="list-sort text-body-secondary">Action</Link>
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="list fs-base">
                                                {props.tickets.map((row) => (
                                                    <tr key={row.id}>
                                                        <td>
                                                            <Link to="#" onClick={() => handleEdit(row)}> <span className="tables-company text-reset" to="">{row.plan?.name}</span></Link>
                                                        </td>
                                                        <td>
                                                            <span className="tables-description">{row.description}</span>
                                                        </td>
                                                        <td>
                                                            <span className="tables-checklist_name">{row.checkList?.name}</span>
                                                        </td>
                                                        <td >
                                                            <span className={`tables-priority badge ${priorityClasses[row?.priority] || 'bg-secondary'}`}>{row?.priority}</span>
                                                        </td>
                                                        <td>
                                                            <span className={`tables-status badge ${statusClasses[row?.status] || 'bg-secondary'}`}>{row?.status}</span>
                                                        </td>
                                                        <td>
                                                            <td><Link to='' onClick={() => handleEdit(row.id)}><FaEye /></Link> | <Link to='' onClick={() => handleDelete(row.id)}><BsFillTrashFill /></Link></td>
                                                            
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
