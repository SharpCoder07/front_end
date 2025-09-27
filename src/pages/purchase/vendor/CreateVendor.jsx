import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import SidebarContainer from "../../../components/Sidebars/SidebarContainer";
import { useSidebar } from "../../../contexts/SidebarContext";
import AppHeader from "../../../components/AppHeader";
import PageHeader from "../../../components/PageHeader";
import { IoMdArrowBack } from "react-icons/io";
import useVendorActions from "./hooks/useVendorActions";

const CreateVendor = () => {

  const navigate = useNavigate();
  const { showFullSidebar } = useSidebar();
  const { addVendor, vendorLoading } = useVendorActions();
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
  }
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = async (formData) => {
    try {
      const { __typename, id, createdAt, createdBy, ...createData } = formData;
      await addVendor({data: createData});
      reset()
      navigate(-1); // go back after successful creation
    } catch (err) {
      console.error("Error creating vendor:", err);
    }
  };

  if (vendorLoading) return <p>Creating vendor...</p>;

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
                  title={"Create Vendor"}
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
                {/* ===== Vendor Create Form ===== */}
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
                      Create Vendor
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

export default CreateVendor;
