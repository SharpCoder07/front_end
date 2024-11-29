import React from "react";
import { useForm } from "react-hook-form";

const AddressFormComponent = (props) => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const handleCancel = () => {
        props.toggleView(props.tab, 'card');
    };

    const onFormSubmit = (data) => {
        props.onSubmit(data)
        reset();
        props.toggleView(props.tab, 'card');
    }
    return (
        <>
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
                            className="btn btn-primary mx-1"
                        >
                            Save
                        </button>
                        <button
                            type="submit"
                            className="btn btn-secondary mx-1"
                            onClick={handleCancel}
                        >
                            cancel
                        </button>
                    </div>
                </div>
            </form>
        </>
    )
}
export default AddressFormComponent;