import React, { useState } from "react";
import AppSidebar from "../../components/AppSidebar";
import AppHeader from "../../components/AppHeader";
import PageHeader from "../../components/PageHeader";
import { useForm } from "react-hook-form";
import RolesService from "../../services/RolesService";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const CreateRole = () => {
    const [error, setError] = useState('');
    const [alert, setAlert] = useState(false);
    const {register, handleSubmit, formState: {errors}, reset } = useForm();
    const navigate = useNavigate();
    const onSubmit = async(data) => {
        console.log(data);
        try{
            await RolesService.create({data});
            toast.success('Role created successfully!');
            reset();
            setTimeout(() => {
                navigate('/role');
            }, 1000);
        }catch(error){
            console.log("Error in creating role", error);
            setAlert(true);
            setError(error.message)
        }
    }
    return (
        <>
        <AppSidebar />
        <div className="main-content">
            <AppHeader title = 'Role' />
            <div className="container-fluid">
                <div className="row justify-content-center">
                    <div className="col-12 ">
                        <PageHeader title="Role" button_label="Create Role" link_to="create" className="btn btn-primary" />
                        {alert && (
                            <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                <strong> {error}!</strong>
                                <button type="button" onClick={() =>setAlert(false)} className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                            </div>
                        )}
                        <div className="container-fluid">
                            <div className="card row p-4">
                                <form id="customer-form" onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        <div className="col-12 col-md-12 mb-4">
                                            <div className="form-group">
                                            <label className="form-label">Name</label>
                                            <input
                                                type="text"
                                                {...register('name', {
                                                required: 'The name field is required.',
                                                validate: value => typeof value === 'string' || 'Name must be a string'
                                                })}
                                                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                            />
                                            {errors.name && <div className="text-danger">{errors.name.message}</div>}
                                            </div>
                                        </div>
                                        <div className="col-12 col-md-12">
                                            <div className="form-group pb-4">
                                            <label className="mb-1 form-label">Label</label>
                                            <input type="text" {...register('label' )} className={`form-control ${errors.label ? 'is-invalid' : ''}`}/>
                                            {errors.label && <div className="invalid-feedback">{errors.label.message}</div>}
                                            </div>
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-primary">
                                    Save
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <ToastContainer/>
        </>
    )
}
export default CreateRole