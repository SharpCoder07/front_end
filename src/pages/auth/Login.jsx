import { useEffect } from "react"

export default function Login(){
    useEffect(() => {
       document.getElementsByTagName('body')[0].className = 'd-flex align-items-center bg-auth border-top border-top-2 border-primary'; 
    });

    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                <div className="col-12 col-md-5 col-xl-4 my-5">
                    <h1 className="display-4 text-center mb-3">
                    Sign in
                    </h1>
                    <form>
                    <div className="form-group">
                        <label className="form-label">
                        Email Address
                        </label>
                        <input type="email" className="form-control" placeholder="name@address.com"/>
                    </div>
                    <div className="form-group">
                        <div className="row">
                        <div className="col">
                            <label className="form-label">
                            Password
                            </label>
                        </div>
                        <div className="col-auto">
                            <a href="password-reset-cover.html" className="form-text small text-body-secondary">
                            Forgot password?
                            </a>
                        </div>
                        </div> 
                        <div className="input-group input-group-merge">
                        <input className="form-control" type="password" placeholder="Enter your password" />
                        <span className="input-group-text">
                            <i className="fe fe-eye"></i>
                        </span>
                        </div>
                    </div>
                    <button className="btn btn-lg w-100 btn-primary mb-3">
                        Sign in
                    </button>
                    </form>
                </div>
                </div>
            </div>
        </>
    )
}