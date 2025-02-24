import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

const AddressFormComponent = (props) => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm({defaultValues: props.editData});
    
    const handleCancel = () => {
        props.toggleView(props.tab, 'card');
    };
    useEffect(() => {
        reset(props.editData || {});
    }, [props.editData, reset]);
    
    const onFormSubmit = (data) => {
        props.onSubmit(data)
        reset();
        props.toggleView(props.tab, 'card');
    }
    console.log("test address form component")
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
                        <form onSubmit={handleSubmit(onFormSubmit)}>
                            <div className="row">
                                {['address', 'city', 'state', 'country'].map((field) => (
                                    <div key={field} className="col-12 col-md-6 mb-4">
                                        <div className="form-group">
                                            <label className="form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                                            <input
                                                type="text"
                                                {...register(field, { required: { value: true, message: `The ${field} field is required.` } })}
                                                className="form-control"
                                            />
                                            {errors[field] && (
                                                <small className="text-danger">{errors[field].message}</small>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                <input type="hidden"     
                                    {...register('customer_id')} 
                                    defaultValue={props.customerId} 
                                />
                                <div className="col-12 col-md-6 mb-4">
                                    <div className="form-group">
                                        <label className="form-label">Zip Code</label>
                                        <input
                                            type="text"
                                            maxLength={6}
                                            {...register("zipcode", {
                                                required: { value: true, message: "The zip Code field is required." },
                                                minLength: { value: 6, message: "The zip Code must be a 6-digit number." },
                                                pattern: { value: /^[0-9]+$/, message: "zip Code must be a number conforming to the specified constraints" }
                                            })}
                                            className="form-control"
                                        />
                                        {errors.zipcode && (
                                            <small className="text-danger">{errors.zipcode.message}</small>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="row d-flex justify-content-end">
                                <div className="col-auto">
                                    <button
                                        type="submit"
                                        className="btn btn-sm btn-danger me-2"
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-sm btn-primary"
                                    >
                                        {props.editData?.id ? 'Update' : 'Save'}
                                    </button>  
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default AddressFormComponent;