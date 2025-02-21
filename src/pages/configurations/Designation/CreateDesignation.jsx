import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import AppSidebar from '../../../components/AppSidebar';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import DesignationService from '../../../services/DesignationService';
import CustomersService from '../../../services/CustomersService';
import DepartmentService from '../../../services/DepartmentService';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';

const CreateDesignation = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, control, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const [companyList, setCompanyList] = useState([]);
    const [departmentList, setDepartmentList] = useState([]);

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const response = await CustomersService.listAll();
                console.log(response.data.data)
                const companyList = response.data.data;
                const formattedCompanyList = companyList.map((company) => ({
                    value: company.id,
                    label: company.company,
                }));
                setCompanyList(formattedCompanyList);
            } catch (err) {
                toast.error('Failed to load companies');
            }
        };

        const fetchDepartment = async () => {
            try {
                const response = await DepartmentService.listAll();
                console.log(response.data.data)
                const departmentList = response.data.data;
                const formattedDepartmentList = departmentList.map((department) => ({
                    value: department.id,
                    label: department.name,
                }));
                setDepartmentList(formattedDepartmentList);
            } catch (err) {
                toast.error('Failed to load departments');
            }
        };

        fetchDepartment();
        fetchCompanies();
    }, []);

    const onSubmit = async (data) => {
        setLoading(true);
        const requestBody = {
            data: {
                ...data,
                company_id: data.company ? data.company.value : null,
                department_id: data.department ? data.department.value : null,
            }
        };
        try {
            const response = await DesignationService.create(requestBody);
            if (response.status === 201) {
                toast.success('Designation created successfully');
                setTimeout(() => {
                    navigate('/designations');
                }, 2000);
            }
        } catch (error) {
            toast.error('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader title='Create Designation' button_label2="Back"
               link_to2="/designations" className2="btn btn-primary btn-sm text-white" />
                            <div className="card p-4">
                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                        {/* Department Name */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Name</label>
                                                <input
                                                    type="text"
                                                    {...register('name', {
                                                        required: 'Name is required',
                                                        minLength: { value: 3, message: 'Name must be at least 3 characters' }
                                                    })}
                                                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                                />
                                                {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Companies List*/}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Company</label>
                                                <Controller
                                                    name="company"
                                                    control={control}
                                                    rules={{ required: "Company field is required" }}
                                                    defaultValue=""
                                                    render={({ field }) => (
                                                        <Select
                                                            {...field}
                                                            options={companyList}
                                                            closeMenuOnSelect={true}
                                                            isClearable={true}
                                                        />
                                                    )}
                                                />
                                                {errors?.company && <div className="invalid-feedback d-block">{errors?.company?.message}</div>}
                                                <hr />
                                            </div>
                                        </div>

                                        {/* Department List*/}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Department</label>
                                                <Controller
                                                    name="department"
                                                    control={control}
                                                    rules={{ required: "Department field is required" }}
                                                    defaultValue=""
                                                    render={({ field }) => (
                                                        <Select
                                                            {...field}
                                                            options={departmentList}
                                                            closeMenuOnSelect={true}
                                                            isClearable={true}
                                                        />
                                                    )}
                                                />
                                                {errors?.department && <div className="invalid-feedback d-block">{errors?.department?.message}</div>}
                                                <hr />
                                            </div>
                                        </div>

                                        {/* Description Box */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Description</label>
                                                <textarea
                                                    {...register('description', {
                                                        required: 'Description is required',
                                                        minLength: { value: 10, message: 'Description must be at least 10 characters' }
                                                    })}
                                                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                                    rows="4"
                                                />
                                                {errors.description && <div className="invalid-feedback">{errors.description.message}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Creating...' : 'Create'}
                                    </button>
                                </form>
                                <ToastContainer />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CreateDesignation;