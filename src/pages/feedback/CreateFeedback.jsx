import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { FaStar } from 'react-icons/fa';
import { useLocation } from "react-router-dom";
import FeedbackService from '../../services/FeedbackService';
import { toast, ToastContainer } from 'react-toastify';


const CreateFeedback = () => {
    const { register, handleSubmit, control, formState: { errors } } = useForm();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get("data");
    const decodedData = encodedData ? JSON.parse(atob(encodedData)) : null;
    var logo = "/assets/img/logo.png";
    const noImage = "/assets/img/no-picture-available.jpg";

    const onSubmit = async (data) => {
        try {
            data.product_id = decodedData?.product_id;
            data.employee_id = decodedData?.employee_id || null;
            if (data.rating >= 4) {
                console.log('Rating is 4 or more.');
            }
            const response = await FeedbackService.create(data);
            if (response?.status === 201) {
                toast.success("Feedback submitted successfully!");
            } else {
                toast.error("Failed to submit feedback.");
            }
        } catch (error) {
            toast.error(error?.message || error.response?.data?.message || "An error occurred");
        }
    };

    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-5 col-xl-6 my-5">
                        <div className="card mt-4">
                            <div className="card-header">
                                <h2 className="card-title">Feedback</h2>
                                <img src={decodedData?.image || logo} alt="Product" className="img-fluid" height={"100px"} width={"100px"} />
                            </div>
                            <div className="card-body">
                                <div className="text-center">
                                    <h2 className=" mb-3">Your opinion matters!</h2>
                                    <p className='text-body-secondary justify-content-center'>Wroffy Technology Pvt Ltd request you to share your exprience for your recent order with us. Please take a moment to review your recent purchase</p>
                                    <hr />
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="mb-3 text-center">
                                            <label className="form-label">Rate this product</label>
                                            <p>
                                                <img src={decodedData?.image || noImage} alt="Product" className="img-fluid" height={"150px"} width={"150px"} />
                                            </p>
                                            <Controller
                                                name="rating"
                                                control={control}
                                                rules={{ required: "Rating is required" }}
                                                render={({ field }) => (
                                                    <div>
                                                        {[...Array(5)].map((_, index) => {
                                                            const starValue = index + 1;
                                                            return (
                                                                <FaStar
                                                                    key={index}
                                                                    size={25}
                                                                    className="mx-1"
                                                                    color={starValue <= field.value ? "#ffc107" : "#e4e5e9"}
                                                                    onClick={() => field.onChange(starValue)}
                                                                />
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                            />
                                            {errors.rating && <div className="text-danger">{errors.rating.message}</div>}
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Description</label>
                                            <textarea
                                                className={`form-control ${errors.feedback ? "is-invalid" : ""}`}
                                                {...register("feedback", {
                                                    required: "Feedback description is required",
                                                    maxLength: {
                                                        value: 255,
                                                        message: "Description cannot exceed 255 characters",
                                                    },
                                                })}
                                                rows="3"
                                                placeholder="Enter feedback description"
                                            ></textarea>
                                            {errors.feedback && <div className="invalid-feedback">{errors.feedback.message}</div>}
                                        </div>

                                        {/* Submit Button */}
                                        <div className="text-center">
                                            <button type="submit" className="btn btn-primary">Submit Feedback</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
};

export default CreateFeedback;
