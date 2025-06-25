const Forbidden403 = () => {
    return (
        <div className="container">
            <div className="row justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
                <div className="col-12 col-md-6 text-center">
                    <h6 className="text-uppercase text-danger mb-3">🚫 Access Denied</h6>
                    <h1 className="display-4 fw-bold mb-4">403 - Forbidden</h1>
                    <p className="text-body-secondary mb-4">
                        You do not have permission to access this page or perform this action.
                    </p>
                    <a href="/dashboard" className="btn btn-md btn-primary">
                        Return to Dashboard
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Forbidden403;
