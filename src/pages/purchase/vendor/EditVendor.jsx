import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import SidebarContainer from "../../../components/Sidebars/SidebarContainer";
import { useSidebar } from "../../../contexts/SidebarContext";
import AppHeader from "../../../components/AppHeader";
import PageHeader from "../../../components/PageHeader";
import { IoMdArrowBack } from "react-icons/io";
import useVendorActions from "./hooks/useVendorActions";
import SelectTag from "../../../components/SelectTag";
import { currencyOptions, businessTypeOptions, customerStatusOptions, } from "../../../utils/OptionUtils";
import { formatLabel } from '../../../utils/FormatLabel';
import useCompanyTypes from "../../../hooks/useCompanyTypes";

const EditVendor = () => {
  const [user, setUser] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  const { showFullSidebar } = useSidebar();
  const { vendor, fetchVendorById, vendorLoading, editVendor } = useVendorActions();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting }, control, } = useForm();
  const handleUserData = (user) => setUser(user);
  const { companyTypes, fetchCompanyTypes } = useCompanyTypes();

  const companyTypeOptions = companyTypes.map(companyType => ({
    value: companyType.name || companyType.value,
    label: formatLabel(companyType.name || companyType.value)
  }));

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      if (!id) return;
      try {
        const response = await fetchVendorById(id);
        if (isMounted && response?.data?.vendor) {
          reset(response.data.vendor);
        }
      } catch (err) {
        console.error("Error in fetch vendor:", err);
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, [id, fetchVendorById, reset]);

  const onSubmit = async (formData) => {
    try {
      const { __typename, id, createdBy, createdAt, ...updateData } = formData;
      await editVendor({ id, data: updateData });
      navigate(-1);
    } catch (err) {
      console.error("Error updating vendor:", err);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    fetchCompanyTypes();
  }, [fetchCompanyTypes]);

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
                  <form onSubmit={handleSubmit(onSubmit)} className="p-4">
                    <div className="row g-4">
                      {/* Company */}
                      <div className="col-md-6">
                        <label className="form-label">Company</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("company", { required: "Company is required" })}
                        />
                        {errors.company && <span className="text-danger">{errors.company.message}</span>}
                      </div>

                      {/* Company Type */}
                      <div className="col-md-6">
                        <label className="form-label">Company Type</label>
                        <SelectTag
                          name="company_type"
                          control={control}
                          label="Company Type"
                          options={companyTypeOptions}
                        />
                      </div>

                      {/* Business Type */}
                      <div className="col-md-6">
                        <label className="form-label">Business Type</label>
                        <SelectTag
                          name="business_type"
                          control={control}
                          label="Business Type"
                          options={businessTypeOptions}
                        />
                      </div>

                      {/* Associated OEM */}
                      <div className="col-md-6">
                        <label className="form-label">Associated OEM</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("associated_oem")}
                        />
                      </div>

                      {/* PAN No */}
                      <div className="col-md-6">
                        <label className="form-label">PAN No</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("pan_no")}
                        />
                      </div>

                      {/* MSME */}
                      <div className="col-md-6">
                        <label className="form-label">MSME</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("msme")}
                        />
                      </div>

                      {/* GST No */}
                      <div className="col-md-6">
                        <label className="form-label">GST No</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("gst_no")}
                        />
                      </div>

                      {/* CIN No */}
                      <div className="col-md-6">
                        <label className="form-label">CIN No</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("cin_no")}
                        />
                      </div>

                      {/* Official Email */}
                      <div className="col-md-6">
                        <label className="form-label">Official Email</label>
                        <input
                          type="email"
                          className="form-control"
                          {...register("official_email")}
                        />
                      </div>

                      {/* Official Phone */}
                      <div className="col-md-6">
                        <label className="form-label">Official Phone</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("official_phone")}
                        />
                      </div>

                      {/* Website */}
                      <div className="col-md-6">
                        <label className="form-label">Website</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("website")}
                        />
                      </div>

                      {/* Employee Count */}
                      <div className="col-md-6">
                        <label className="form-label">Employee Count</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("employee_count")}
                        />
                      </div>

                      {/* Currency */}
                      <div className="col-md-6">
                        <label className="form-label">Currency</label>
                        <SelectTag
                          name="currency"
                          control={control}
                          label="Currency"
                          options={currencyOptions}
                        />
                      </div>

                      {/* Address */}
                      <div className="col-md-6">
                        <label className="form-label">Address</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("address")}
                        />
                      </div>

                      {/* City */}
                      <div className="col-md-6">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("city")}
                        />
                      </div>

                      {/* State */}
                      <div className="col-md-6">
                        <label className="form-label">State</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("state")}
                        />
                      </div>

                      {/* Zipcode */}
                      <div className="col-md-6">
                        <label className="form-label">Zipcode</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("zipcode")}
                        />
                      </div>

                      {/* Country */}
                      <div className="col-md-6">
                        <label className="form-label">Country</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("country")}
                        />
                      </div>

                      {/* Credit Limit */}
                      <div className="col-md-6">
                        <label className="form-label">Credit Limit</label>
                        <input
                          type="number"
                          step="0.01"
                          className="form-control"
                          {...register("credit_limit")}
                        />
                      </div>

                      {/* Payment Terms */}
                      <div className="col-md-6">
                        <label className="form-label">Payment Terms</label>
                        <input
                          type="text"
                          className="form-control"
                          {...register("payment_terms")}
                        />
                      </div>

                      {/* Status */}
                      <div className="col-md-12">
                        <label className="form-label">Status</label>
                        <SelectTag
                          name="status"
                          control={control}
                          label="Status"
                          options={customerStatusOptions}
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="text-end">
                        <button
                          type="submit"
                          className="btn btn-primary btn-sm"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                              Saving...
                            </>
                          ) : (
                            "Save"
                          )}
                        </button>
                      </div>
                    </div>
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
