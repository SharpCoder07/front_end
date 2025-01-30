import React, { useEffect, useState } from 'react'
import AppSidebar from '../../components/AppSidebar';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import { Controller, useForm } from 'react-hook-form';
import PermissionsService from '../../services/PermissionsService';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import AsyncSelect from 'react-select/async';
import ConfigurationService from '../../services/ConfigurationsServices';
import { permissions } from '../../utils/permissions';

const CreatePermission = () => {
    const {control, formState: {errors}, setError, handleSubmit, register} = useForm();
    const [selectedModule, setSelectedModule] = useState(null);
    const navigate = useNavigate();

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

    const onSubmit = async(data) =>{
        try{
            await PermissionsService.create({data});
            toast.success('Permission created successfully!');
            setTimeout(() => {
                navigate('/permission');
            }, 1000);
        }catch(error){
            console.log("error status", error.errors);
            if(error.errors){
                error.errors.forEach((fieldError) => {
                    console.log("fieldError", fieldError.message)
                    setError(fieldError.field, {
                        type: 'manual',
                        message: fieldError.message?.isNotEmpty || fieldError.message?.UniqueArrayElementConstraint
                    })
                });
            }else{
                console.error('Error in create permission:', error);
                throw new Error(error);
            }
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
                          {   permissions.length > 0 &&
                              permissions.map((permission, index) => (
                                  <div key={index} className="form-check form-switch mb-2">
                                      <input
                                          type="checkbox"
                                          className="form-check-input"
                                          {...register(`name[]`)}
                                          id={`switch-${index}`}
                                          value={permission}
                                      />
                                      <label 
                                          className="form-check-label"
                                          htmlFor={`switch-${index}`}
                                      >
                                          {permission}
                                      </label>
                                  </div>
                              ))
                          }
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
      <ToastContainer />
    </>
  )
}

export default CreatePermission;