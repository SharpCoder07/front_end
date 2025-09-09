import { GoOrganization } from "react-icons/go";
import { RxDotFilled } from "react-icons/rx";
import { CiGlobe } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";

const CustomerTitle = ({ customer }) => {
    return (
        <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center ms-3">
                <GoOrganization size={50} className="text-primary custom-gradient p-3 rounded" />
            </div>
            <div>
                <h2 className="ms-3 mb-2">{customer.company}</h2>

                <div className="ms-3 d-flex align-items-center">
                    {/* Status Badge */}
                    <div
                        className={`fs-5 border pe-3 rounded-5 d-flex align-items-center
                        ${customer.status === "active" ? "border-success text-success custom-bg-active" : ""}
                        ${customer.status === "inactive" ? "border-danger text-danger custom-bg-inactive" : ""}
                        ${customer.status === "blacklisted" ? "border-dark text-dark custom-bg-blacklisted" : ""}
                      `}
                    >
                        <RxDotFilled
                            size={20}
                            className={
                                customer.status === "active"
                                    ? "text-success"
                                    : customer.status === "inactive"
                                        ? "text-danger"
                                        : customer.status === "blacklisted"
                                            ? "text-dark"
                                            : ""
                            }
                        />
                        {customer?.status?.charAt(0).toUpperCase() + customer?.status?.slice(1)}
                    </div>

                    {/* Employee Count */}
                    <p className="ms-3 mb-0 text-secondary fs-5 fw-light d-flex align-items-center">
                        <RxDotFilled className="me-1 mb-1" />
                        {customer.employee_count} employees
                    </p>

                    {/* Social Icons */}
                    {customer.website && (
                        <a
                            href={customer.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary ms-3"
                            aria-label="Visit company website"
                            title="Company Website"
                        >
                            <CiGlobe />
                        </a>
                    )}

                    {customer.linkedin_url && (
                        <a
                            href={customer.linkedin_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary ms-2"
                            aria-label="Visit company LinkedIn profile"
                            title="LinkedIn Profile"
                        >
                            <CiLinkedin />
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CustomerTitle;
