import React, { useEffect, useState } from 'react'
import AppSidebar from '../../components/AppSidebar'
import AppHeader from '../../components/AppHeader'
import PageHeader from '../../components/PageHeader'
import { Link } from 'react-router-dom'
import { Button, Modal } from 'react-bootstrap'
import PermissionsServices from '../../services/PermissionsService'

export const ListPermission = () => {
    const [loading, setLoading] = useState(false);
    const [rows, setRows] = useState([]);
    useEffect(() => {
        setLoading(true); 
        const fetchPermissions = async() =>{
            try{
                const permissions = await PermissionsServices.getAll();
                setRows(permissions.data.data);
            }catch(error){
                console.error('Error fetching users:', error);
                throw new Error(error);
            }finally{
                setLoading(false);
            }
        }
        fetchPermissions();
    }, [])
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader title='Users' />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 ">
                            <PageHeader title="Permissions" button_label="Create Permission" link_to="create" className="btn btn-primary" />

                            <div className="tab-content">
                                <div className="tab-pane fade show active" id="permissionsListPane" role="tabpanel" aria-labelledby="contactsListTab">
                                    <div className="card">
                                        <div className="card-header">
                                            <div className="row align-items-center">
                                                <div className="col">
                                                    <form>
                                                        <div className="input-group input-group-flush input-group-merge input-group-reverse">
                                                            <input
                                                                className="form-control list-search"
                                                                type="search"
                                                                placeholder="Search"
                                                            />
                                                            <span className="input-group-text">
                                                                <i className="fe fe-search" />
                                                            </span>
                                                        </div>
                                                    </form>
                                                </div>

                                                <div className="col-auto">
                                                    <div className="dropdown">
                                                        <button
                                                            className="btn btn-sm btn-white"
                                                            type="button"
                                                            data-bs-toggle="dropdown"
                                                            data-bs-auto-close="outside"
                                                            aria-haspopup="true"
                                                            aria-expanded="false"
                                                        >
                                                            <i className="fe fe-sliders me-1" /> Filter <span className="badge bg-primary ms-1 d-none">0</span>
                                                        </button>
                                                        <form className="dropdown-menu dropdown-menu-end dropdown-menu-card" style={{ width: '550px' }}>
                                                        <div className="card-header">
                                                            <h4 className="card-header-title">Filters</h4>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="list-group list-group-flush mt-n4 ">
                                                            <div className="list-group-item">
                                                                <div className="row">
                                                                <div className="col-6">
                                                                    <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    name="company"
                                                                    placeholder="Enter Company"
                                                                    />  
                                                                </div>
                                                                <div className="col-6">
                                                                    <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    name="gst_no"
                                                                    placeholder="Enter GST Number"
                                                                    />
                                                                </div>
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="list-group-item">
                                                                <div className="row">
                                                                <div className="col-6">
                                                                    <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    name="phone"
                                                                    placeholder="Enter Phone"
                                                                    />
                                                                </div>
                                                                <div className="col-6">
                                                                    <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    name="groups"

                                                                    />
                                                                </div>
                                                                </div>
                                                            </div>
                                                            
                                                            </div>
                                                        </div>
                                                        <div className="card-footer">
                                                            <button className="btn btn-sm btn-primary" type="submit">Apply</button>
                                                        </div>
                                                        </form>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="table-responsive">
                                            {loading ? (
                                                <div className="text-center">Loading...</div>
                                            ) : (
                                                <table className="table table-sm table-hover table-nowrap card-table">
                                                    <thead>
                                                        <tr>
                                                            <th scope="col">
                                                                <div className="form-check mb-n2">
                                                                    <input
                                                                        className="form-check-input list-checkbox-all"
                                                                        id="listCheckboxAll"
                                                                        type="checkbox"
                                                                        // checked ={rows.length && rows.length > 0}
                                                                        // onChange={handleSelectAllChange}
                                                                    />
                                                                </div>
                                                            </th>
                                                            <th scope="col">
                                                                <Link className="list-sort text-body-secondary" >Name</Link>
                                                            </th>
                                                            <th scope="col">
                                                                <Link className="list-sort text-body-secondary">Module</Link>
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="list fs-base">
                                                    {rows.map((row) => (
                                                        <tr key={row.id}>
                                                            <td>
                                                                <div className="form-check">
                                                                    <input
                                                                    className="form-check-input list-checkbox"
                                                                    id={`listCheckbox${row.id}`}
                                                                    type="checkbox"
                                                                    // checked={selectedRows.includes(row.id)}
                                                                    // onChange={() => handleCheckboxChange(row.id)}
                                                                    />
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <Link to={`/permission/${row.id}/edit`}> <span className="tables-company text-reset" to="">{row.name}</span></Link>
                                                            </td>
                                                            <td>
                                                                <span className="tables-vatNumber">{row.module}</span>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    </tbody>
                                                </table>
                                            )}
                                        </div>

                                        {/* Delete Confirmation Modal */}
                                        <Modal show="">
                                            <Modal.Header closeButton>
                                                <Modal.Title>Confirm Deletion</Modal.Title>
                                            </Modal.Header>
                                            <Modal.Body>Are you sure you want to delete the selected item?</Modal.Body>
                                            <Modal.Footer>
                                                {/* <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>Cancel</Button> */}
                                                <Button
                                                    variant="danger"
                                                    onClick={() => {
                                                        //   handleDelete(selectedRows[0]);
                                                    }}
                                                >
                                                    Delete
                                                </Button>
                                            </Modal.Footer>
                                        </Modal>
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
