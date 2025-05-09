import React from "react";
import { useForm } from "react-hook-form";
import AuthService from "../../services/AuthService";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function ForgetPassword() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate()

    const onSubmit = async (data) => {
        try {
            console.log("Form Data:", data);
            const response = await AuthService.requestPasswordReset({data});
            if (response.status === 200) {
                toast.success("Password reset link sent to your email address. So please check your email.");
            } else {
                toast.error("Failed to send password reset link. Please try again.");
            }
        } catch (error) {
            console.error("Error on forget password:", error);
            toast.error(error?.response?.data?.message || error?.message || "An unknown error occurred during password reset");
        }
    };
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-12 col-md-5 col-xl-4 my-5">
                    <h1 className="display-4 text-center mb-3">Forget Password</h1>
                    <p className="text-muted text-center mb-5">Enter your email address to reset your password.</p>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email address</label>
                            <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} id="email" {...register("email", { required: true })} />
                            {errors.email && <div className="invalid-feedback">Email is required</div>}
                        </div>
                        <button type="submit" className="btn btn-primary w-100">Send Reset Link</button>
                    </form>
                </div>
            </div>
            <ToastContainer/>
        </div>
    );
}