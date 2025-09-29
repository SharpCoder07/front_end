import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useVendorActions from "./hooks/useVendorActions";
import SidebarContainer from "../../../components/Sidebars/SidebarContainer";
import { useSidebar } from "../../../contexts/SidebarContext";
import AppHeader from "../../../components/AppHeader";
import PageHeader from "../../../components/PageHeader";
import { IoMdArrowBack } from "react-icons/io";
import { useForm } from "react-hook-form";

const EditVendor = () => {

    const [user, setUser] = useState({});
    const { id } = useParams();
    const navigate = useNavigate();
    const { showFullSidebar } = useSidebar();

    const { vendor, fetchVendorById, vendorLoading, editVendor } = useVendorActions();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const handleUserData = (user) => {
        setUser(user);
    }    
    useEffect(() => {
        let isMounted = true;
        const fetchData = async () => {
            if (!id) return;
            try {
                if (isMounted) {
                    const response = await fetchVendorById(id);
                    if (isMounted && response?.data?.vendor) {
                        reset(response.data.vendor);
                    }
                }
            } catch (err) {
                console.error("Error in fetch vendor:", err);
                throw err;
            }
        };

        fetchData();
        return () => { isMounted = false };

    }, [id, fetchVendorById, reset]);

    const onSubmit = async (formData) => {
        try {
            console.log("formData", formData)
            const { __typename, id, createdBy, createdAt, ...updateData } = formData;

            await editVendor({ id, data: updateData });
            navigate(-1);
        } catch (err) {
            console.error("Error updating vendor:", err);
            throw err;
        }
    };

    const handleBack = () => {
        navigate(-1);
    };

    if (vendorLoading) return <p>Loading vendor...</p>;

    return (
        <>
            <SidebarContainer />
            <div className={`main-content ${showFullSidebar ? "" : "expanded"}`}>
                <AppHeader userData={handleUserData} />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <div className="custom-body-color">
                                <PageHeader
                                    user={user}
                                    title={"Edit Vendor"}
                                    module="vendor"
                                    buttons={[
                                        {
                                            label: (
                                                <span className="d-flex align-items-center gap-2">
                                                    <IoMdArrowBack size={15} />
                                                    Back
                                                </span>
                                            ),
                                            className:
                                                "btn btn-sm ms-2 bg-recent-activity border border-dark me-2",
                                            attributes: { onClick: handleBack },
                                        },
                                    ]}
                                />
                                <div className="card p-4">
                                {/* ===== Vendor Edit Form ===== */}
                                    <form onSubmit={handleSubmit(onSubmit)} className="p-4">
                                        <div className="mb-3">
                                            <label className="form-label">Company</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("company", { required: "Company is required" })}
                                            />
                                            {errors.company && (
                                                <span className="text-danger">{errors.company.message}</span>
                                            )}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Official Email</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                {...register("official_email")}
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Official Phone</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                {...register("official_phone")}
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Status</label>
                                            <select className="form-select" {...register("status")}>
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                        </div>

                                        <button type="submit" className="btn btn-primary">
                                            Save Changes
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EditVendor;
