import { useForm } from "react-hook-form";
import MobileNumberInput from "../../components/MobileNumberInput";
import { useEffect, useState } from 'react';
import Loader from "../../components/Loader";
import { ConvertToInputDate } from "../../utils/DateFormat";

const General = ({ authUserProfile }) => {
  const { register, handleSubmit, control, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(true);

 useEffect(() => {
    if (authUserProfile) {
      setLoading(false);

      // Convert and reset form values when authUserProfile is available
      reset({
        name: authUserProfile?.user?.name || "",
        email: authUserProfile?.user?.email || "",
        phone: authUserProfile?.user?.phone || "",
        dob: ConvertToInputDate(authUserProfile?.dob) || "",
        doj: ConvertToInputDate(authUserProfile?.doj) || "",
        dol: ConvertToInputDate(authUserProfile?.dol) || "",
      });
    }
  }, [authUserProfile, reset]);

  if (loading) {
    return <Loader />;
  }
  const onSubmit = async (data) => {
    console.log("Form submitted with data:", data);
  };
  return (
    <div className="container">
      <div className="row">
        <div className="card mb-4">
          <div className="card-body">
            <h2 className="mb-4">General</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Avatar Upload Section */}
              <div className="row justify-content-between align-items-center mb-4">
                <div className="col">
                  <div className="row align-items-center">
                    <div className="col-auto">
                      <div className="avatar">
                        <img
                          className="avatar-img rounded-circle"
                          src="assets/img/avatars/profiles/avatar-1.jpg"
                          alt="Avatar"
                        />
                      </div>
                    </div>
                    <div className="col ms-n2">
                      <h4 className="mb-1">Your avatar</h4>
                      <small className="text-body-secondary">
                        PNG or JPG no bigger than 1000px wide and tall.
                      </small>
                    </div>
                  </div>
                </div>
                {/* <div className="col-auto">
                  <button type="button" className="btn btn-sm btn-primary">
                    Upload
                  </button>
                </div> */}
              </div>

              <hr className="my-5" />

              {/* Personal Info */}
              <div className="row">
                <div className="col-12 col-md-6">
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" {...register("name")} readOnly/>
                  </div>
                </div>

                <div className="col-12 col-md-6">
                  <div className="form-group">
                    <label className="mb-1">Email address</label>
                    <input type="email" className="form-control"  {...register("email")} readOnly />
                  </div>
                </div>

                <div className="col-12 col-md-6">
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <MobileNumberInput
                      name="phone"
                      control={control}
                      isRequired={true}
                      error={errors?.phone}
                    />
                  </div>
                </div>

                <div className="col-12 col-md-6">
                  <div className="form-group">
                    <label className="form-label">Date of Birth</label>
                     <input type='date' className="form-control" {...register('dob')}  max={new Date().toISOString().split('T')[0]} readOnly/>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              {/* <button type="submit" className="btn btn-primary mt-3">
                Save changes
              </button> */}

              {/* Delete Account */}
              {/* <div className="row justify-content-between">
                <div className="col-12 col-md-6">
                  <h4>Delete your account</h4>
                  <p className="small text-body-secondary mb-md-0">
                    Please note, deleting your account is a permanent action and will not be recoverable once completed.
                  </p>
                </div>
                <div className="col-auto">
                  <button type="button" className="btn btn-danger">
                    Delete
                  </button>
                </div>
              </div> */}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default General;
