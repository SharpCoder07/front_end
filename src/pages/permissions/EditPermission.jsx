import React, { useEffect, useState } from 'react'
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { Controller, useForm } from 'react-hook-form';
import AsyncSelect from 'react-select/async';
import { toast, ToastContainer } from 'react-toastify';
import PermissionsService from '../../services/PermissionsService';
import { useNavigate, useParams } from 'react-router-dom';
import { permissions } from '../../permissions';
import ConfigurationService from '../../services/ConfigurationsServices';

const EditPermission = () => {
    const {control, formState: {errors}, setError, handleSubmit, reset} = useForm();
    const [selectedModule, setSelectedModule] = useState(null);
    const [selectedPermission, setSelectedPermission] = useState(null);

    const { id: permissionId } = useParams();
    const navigate = useNavigate();
    useEffect(() => {
        const fetchPermission = async() => {
            try{
                if(permissionId){
                    const permission = await PermissionsService.getById(permissionId);
                    reset(permission.data.data);
                    if (permission.data?.data?.module) {
                        setSelectedModule({
                            value: permission.data?.data?.module,
                            label: permission.data?.data?.module,
                        });
                        setSelectedPermission({
                            value: permission.data?.data?.name,
                            label: permission.data?.data?.name,
                        });
                    }
                }
            }catch(error){
                console.error('Error in fetch permission by id:', error);
                throw new Error(error);
            }
        }
        fetchPermission();
    }, [permissionId, reset])

    const onSubmit = async(data) => {
        try{
            if(permissionId){
                await PermissionsService.update(permissionId, {data});
                toast.success('Permission updated successfully!');
                setTimeout(() => {
                    navigate('/permission');
                }, 1000);
            }
        }catch(error){
            console.log("error status", error.errors);
            if(error.errors){
                error.errors.forEach((fieldError) => {
                    console.log("fieldError", fieldError)
                    setError(fieldError.field, {
                        type: 'manual',
                        message: fieldError.message?.isNotEmpty || fieldError.message?.isIn || fieldError.message 
                    })
                });
            }else{
                console.error('Error in create permission:', error);
                throw new Error(error);
            }
        }
    } 
    const fetchModules = async() => {
        try{
            const result = await ConfigurationService.getAllModules();
            if(result && Array.isArray(result.data.data)){
                return result.data.data.map(module => ({
                    value: module.name,
                    label: module.label
                }));
            }else{
                console.error('Expected an array in result.data.data, but got:', result.data);
                return [];
            }
        }catch(error){
            console.error('Error fetching users:', error);
            return [];
        }
    }

    const fetchPermissions = async() =>{
        try{
            const result = await permissions;
            if(result && Array.isArray(result)){
                return result.map(permission => ({
                    value: permission,
                    label: permission
                }));
            }else{
                console.error('Expected an array in result, but got:', result.data);
                return [];
            }
        }catch(error){
            console.error('Error fetching users:', error);
            return [];
        }
    }


  return (
    <>
        <AppSidebar />
        <div className="main-content">
            <AppHeader />
            <div className="container-fluid">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10 col-xl-12">
                        <PageHeader
                            title='Permission'
                            button_label4=""
                            link_to1=""
                            button_disabled=""
                        />
                        <div className="container-fluid">
                            <div className="card row p-4">
                                <form id="customer-form" onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row">
                                    <div className="col-12 col-md-12 mb-4">
                                        <div className="form-group">
                                        <label className="form-label">Module</label>
                                        <Controller 
                                            name="module" 
                                            control={control}
                                            rules={{ required: "Module is required" }}
                                            render={({field}) => (
                                            <AsyncSelect 
                                                {...field} 
                                                cacheOptions 
                                                defaultOptions 
                                                loadOptions={fetchModules} 
                                                onChange={(selectedOption) => {
                                                    setSelectedModule(selectedOption);
                                                    field.onChange(selectedOption ? selectedOption.value : null);
                                                }} 
                                                value={selectedModule} 
                                                placeholder="Select a module"/>
                                            )}
                                        />
                                        {errors.module && <div className="text-danger">{errors.module.message}</div>}
                                        </div>
                                    </div>                      
                                    <div className="col-12 col-md-12 mb-4">
                                        <div className="form-group">
                                        <label className="form-label">Name</label>
                                        <Controller 
                                            name="name" 
                                            control={control}
                                            rules={{ required: "Module is required" }}
                                            render={({field}) => (
                                            <AsyncSelect 
                                                {...field} 
                                                cacheOptions 
                                                defaultOptions 
                                                loadOptions={fetchPermissions} 
                                                onChange={(selectedOption) => {
                                                setSelectedPermission(selectedOption);
                                                field.onChange(selectedOption ? selectedOption.value : null);
                                                }} 
                                                value={selectedPermission} 
                                                placeholder="Select a name"/>
                                            )}
                                        />
                                        {errors.name && <div className="text-danger">{errors.name.message}</div>}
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

export default EditPermission;