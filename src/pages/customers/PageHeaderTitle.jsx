import { GoOrganization } from "react-icons/go";
import { RxDotFilled } from "react-icons/rx";
import { CiGlobe } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";

const PageHeaderTitle = ({ titleCard = {} }) => {
    const {
        company = "N/A",
        status = "inactive",
        website = "",
        linkedin_url = "",
        employee_count = "0",
    } = titleCard;

    return (
        <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center ms-3">
                <GoOrganization size={50} className="text-primary custom-gradient p-3 rounded" />
            </div>
            <div>
                <h2 className="ms-3 mb-2">{company}</h2>

                <div className="ms-3 d-flex align-items-center">
                    {/* Status Badge */}
                    <div
                        className={`fs-5 border pe-3 rounded-5 d-flex align-items-center
                        ${status === "active" ? "border-success text-success custom-bg-active" : ""}
                        ${status === "inactive" ? "border-danger text-danger custom-bg-inactive" : ""}
                        ${status === "blacklisted" ? "border-dark text-dark custom-bg-blacklisted" : ""}
                      `}
                    >
                        <RxDotFilled
                            size={20}
                            className={
                                status === "active"
                                    ? "text-success"
                                    : status === "inactive"
                                        ? "text-danger"
                                        : status === "blacklisted"
                                            ? "text-dark"
                                            : ""
                            }
                        />
                        {status?.charAt(0).toUpperCase() + status?.slice(1)}
                    </div>

                    {/* Employee Count */}
                    <p className="ms-3 mb-0 text-secondary fs-5 fw-light d-flex align-items-center">
                        <RxDotFilled className="me-1 mb-1" />
                        {employee_count} employees
                    </p>

                    {/* Social Icons */}
                    {website && (
                        <a
                            href={website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary ms-3"
                            aria-label="Visit company website"
                            title="Company Website"
                        >
                            <CiGlobe />
                        </a>
                    )}

                    {linkedin_url && (
                        <a
                            href={linkedin_url}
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

export default PageHeaderTitle;
