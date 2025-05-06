import React from "react";
import { useForm } from "react-hook-form";

export default function ForgetPassword() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    // const [error, setError] = useState('');
    // const [alert, setAlert] = useState(false);
    // const [showPassword, setShowPassword] = useState(true);
    // const { auth, login } = useAuth();
    // const navigate = useNavigate();
    // const location = useLocation();

    const onSubmit = async (data) => {
        try {
            console.log("Data submitted:", data);
            // const response = await AuthService.forgetPassword({ data });
            // if (response.status === 200) {
            //     setAlert(true);
            //     setError(response.message);
            //     console.log(response.message);
            // } else {
            //     setAlert(true);
            //     setError(response.message);
            //     console.log(response.message);
            // }
        } catch (error) {
            // setAlert(true);
            // setError(error.message);
            console.error("Error on forget password:", error);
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
        </div>
    );
}