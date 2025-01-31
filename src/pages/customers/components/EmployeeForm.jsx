import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import DepartmentService from "../../../services/DepartmentService";
import { ToastContainer } from "react-toastify";

const EmployeeForm = (props) => {
    const {register, handleSubmit, control, setValue, reset, formState: {errors}} = useForm({
        defaultValues: props.editData
    });
    const [departments, setDepartments] = useState([]);
    const [selectedDesignations, setSelectedDesignations] = useState([]);

    
    const onSubmit = async(data) => {
        try{
            props.onSubmit(data)
            reset();
        }catch(error){
            console.log("Error in add contact person", error)
        }
    }

    useEffect(() => {
        const fetchDepartments = async() => {
            try{
                const response = await DepartmentService.listAll();
                const departmentData = response.data.data;
                setDepartments(departmentData);
                if (props.editData?.department_id) {
                        const selectedDepartment = departmentData.find(dept => dept.id === props.editData.department_id);
                        setSelectedDesignations(selectedDepartment?.designations || []);
                }
                reset(props.editData || {});
            }catch(error){
                console.error("Error in get departments", error);
            }
        }

        fetchDepartments();
    }, [props.editData, reset])

    const handleDepartmentChange = (department_id) =>{
        setValue('designation_id', '');
        if(!department_id){
            setSelectedDesignations([]);
            return ;
        }
        const selectedDepartment = departments.find((department) => department.id === parseInt(department_id, 10));
        setSelectedDesignations(selectedDepartment?.designations || []);
    }
    const handlePhoneInputChange = (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    };

    const handleCancel = () => {
        props.toggleView(props.tab, 'card');
    };

    return (
        <>
            <div className="container-fluid">
                <div className="card row p-4">
                    <div className="card-header">
                        <div className="card-title">
                            <div className="row align-items-end">
                                <div className="col">
                                    <h2 className="header-title">
                                        {props.company}
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card-body">
                        <form id="customer-form" onSubmit={handleSubmit(onSubmit)}>
                            <div className="row">
                                <div className="col-12 col-md-12 mb-4">
                                    <div className="form-group">
                                        <label className="form-label">First Name</label>
                                        <input
                                            type="text"
                                            {...register('first_name', {
                                            required: 'First name field is required.',
                                            validate: value => typeof value === 'string' || 'First Name must be a string'
                                            })}
                                            className={`form-control ${errors.first_name ? 'is-invalid' : ''}`}
                                        />
                                        {errors.first_name && <div className="text-danger">{errors.first_name.message}</div>}
                                    </div>
                                </div>
                                <div className="col-12 col-md-12 mb-4">
                                    <div className="form-group">
                                        <label className="form-label">Last Name</label>
                                        <input
                                            type="text"
                                            {...register('last_name', {
                                            validate: value => typeof value === 'string' || 'Last Name must be a string'
                                            })}
                                            className={`form-control ${errors.last_name ? 'is-invalid' : ''}`}
                                        />
                                        {errors.last_name && <div className="text-danger">{errors.last_name.message}</div>}
                                    </div>
                                </div>
                                <input type="hidden"     
                                    {...register('customer_id')} 
                                    defaultValue={props.customerId} 
                                />
                                <div className="col-12 col-md-12">
                                    <div className="form-group pb-4">
                                        <label className="mb-1 form-label">Email address</label>
                                        <input
                                            type="email"
                                            {...register('email', { 
                                            required: "The email field is required.",
                                            pattern: {
                                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                message: "Email must be a valid email address"
                                            }
                                            })}
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                        />
                                        {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                                    </div>
                                </div>
                                <div className="col-12 col-md-12 mb-4">
                                    <div className="form-group pb-4">
                                        <label className="mb-1 form-label">Phone no</label>
                                        <input
                                            type="tel"
                                            maxLength={10}
                                            {...register('phone',{
                                            required: "The phone number field is required.",
                                            minLength: {
                                                value: 10,
                                                message: "The phone number must be 10 digits number"
                                            },
                                            maxLength: {
                                                value: 10,
                                                message: "The phone number must be 10 digits number"
                                            },
                                            pattern: {
                                                value: /^[0-9]+$/,
                                                message: "Phone number must contain only digits"
                                            }
                                            })}
                                            onInput={handlePhoneInputChange}
                                            className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                                        />
                                        {errors.phone && <div className="text-danger">{errors.phone.message}</div>}
                                    </div>

                                    <div className="form-group">
                                        <label>Gender</label>
                                        <Controller
                                            name="gender"
                                            control={control}
                                            rules={{ required: "Please select a gender" }}
                                            render={({ field }) => (
                                                <div>
                                                    <div className="form-check">
                                                        <input
                                                            {...field}
                                                            type="radio"
                                                            id="male"
                                                            value="male"
                                                            checked={field.value === "male"}
                                                            className="form-check-input"
                                                        />
                                                        <label htmlFor="male" className="form-check-label">
                                                            Male
                                                        </label>
                                                    </div>
                                                    <div className="form-check">
                                                        <input
                                                            {...field}
                                                            type="radio"
                                                            id="female"
                                                            value="female"
                                                            checked={field.value === "female"}
                                                            className="form-check-input"
                                                        />
                                                        <label htmlFor="female" className="form-check-label">
                                                            Female
                                                        </label>
                                                    </div>
                                                    <div className="form-check">
                                                        <input
                                                            {...field}
                                                            type="radio"
                                                            id="other"
                                                            value="other"
                                                            checked={field.value === "other"}
                                                            className="form-check-input"
                                                        />
                                                        <label htmlFor="other" className="form-check-label">
                                                            Other
                                                        </label>
                                                    </div>
                                                </div>
                                            )}
                                        />
                                        {errors.gender && <span className="text-danger">{errors.gender.message}</span>}
                                    </div>

                                    <div className="form-group pb-4">
                                        <label className="mb-1 form-label">Department</label>
                                        <Controller
                                            name="department_id"
                                            control={control}
                                            rules={{ required: "Please select a department" }}
                                            {...register('department_id')}
                                            render={({field}) => (
                                                <select 
                                                    {...field}
                                                    value={field.value || ""} 
                                                    onChange={(e) => {
                                                        const departmentId = e.target.value;
                                                        field.onChange(departmentId);
                                                        handleDepartmentChange(departmentId);
                                                    }}
                                                    className="form-select"
                                                >
                                                    <option value="">Select Department</option>
                                                    {departments.map((department) => (
                                                        <option key={department.id} value={department.id}>{department.name}</option>
                                                    ))}
                                                </select>
                                            )}
                                        />
                                        {errors.department_id && <div className="text-danger">{errors.department_id.message}</div>}
                                    </div>
                                    <div className="form-group pb-4">
                                        <label className="mb-1 form-label">Designation</label>

                                        <Controller
                                            name="designation_id"
                                            control={control}
                                            rules={{ required: "Please select a designation" }}
                                            {...register('designation_id')}
                                            render={({field}) => (
                                                <select 
                                                    {...field}
                                                    value={field.value || ""}
                                                    disabled={!selectedDesignations.length}
                                                    className="form-select">
                                                    <option value="">Select Designation</option>
                                                    { selectedDesignations.map((designation) => (
                                                        <option key={designation.id} value={designation.id}>{designation.name}</option>
                                                    ))
                                                    }
                                                </select> 
                                            )}
                                        />
                        
                                        {errors.designation_id && <div className="text-danger">{errors.designation_id.message}</div>}
                                    </div>
                                    <div className="form-group">
                                        <label>Is Contact Person?</label>
                                        <Controller
                                            name="is_contact_person"
                                            {...register('is_contact_person')}
                                            control={control}
                                            render={({ field }) => (
                                                <div className="form-check">
                                                    <input
                                                        {...field}
                                                        type="checkbox"
                                                        id="is_contact_person"
                                                        className="form-check-input"
                                                    />
                                                    <label htmlFor="is_contact_person" className="form-check-label">
                                                        Yes
                                                    </label>
                                                </div>
                                            )}
                                        />
                                        {errors.is_contact_person && <span className="text-danger">{errors.is_contact_person.message}</span>}
                                    </div>
                                    {/* <div className="form-group pb-4">
                                        <label className="mb-1 form-label">Status</label>
                                        <select {...register('status')} 
                                            className="form-select">
                                            <option value="">Select</option>
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </select>                         
                                        {errors.status && <div className="text-danger">{errors.status.message}</div>}
                                    </div> */}
                                </div>
                            </div>
                            <button type="submit" className="btn btn-primary">
                                {props.editData?.id ? 'Update' : 'Save'}     
                            </button>
                            <button
                                type="submit"
                                className="btn btn-secondary mx-1"
                                onClick={handleCancel}
                            >
                                cancel
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <ToastContainer/>
        </>
    )
}
export default EmployeeForm;