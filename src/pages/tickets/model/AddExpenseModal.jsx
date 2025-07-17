import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import UploadFile from '../../../components/UploadFile';

const AddExpenseModal = ({
    show,
    onClose,
    handleSubmit,
    onSubmit,
    register,
    errors,
    setValue,
    addExpenseData,
}) => {
    const [uploadedUrls, setUploadedUrls] = useState([]);

    useEffect(() => {
        if (addExpenseData) {
            setValue("id", addExpenseData.id);
            setValue("amount", addExpenseData.amount || "");
            setValue("travelled_by", addExpenseData.travelled_by || "");
            setValue("is_approved", addExpenseData.is_approved || false);
            if (addExpenseData?.bill_image) {
                setUploadedUrls([addExpenseData.bill_image]);
                setValue("bill_image", [addExpenseData.bill_image]);
            }
        } else {
            setValue("id", null);
            setValue("amount", "");
            setValue("travelled_by", "");
            setValue("is_approved", false);
            setValue("bill_image", []);
            setUploadedUrls([]);
        }
    }, [addExpenseData, setValue]);

    const handleFileUpload = (urls) => {
        setUploadedUrls(urls);
        setValue("bill_image", urls);
    };

    return (
        <Modal show={show} onHide={onClose}>
            <Modal.Header closeButton>
                <Modal.Title>{addExpenseData ? 'Edit Expense' : 'Add Expense'}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <input type="hidden" {...register('id')} />
                    <div className="mb-3">
                        <label className="form-label">Amount</label>
                        <input
                            type="text"
                            className="form-control"
                            {...register('amount', {
                                required: 'Amount is required',
                                maxLength: {
                                    value: 255,
                                    message: 'Amount must be less than 255 characters',
                                }
                            })}
                        />
                        {errors?.amount?.message && <small className="text-danger">{errors.amount.message}</small>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Travelled By</label>
                        <input
                            type="text"
                            className="form-control"
                            {...register('travelled_by', {
                                required: 'Travelled By is required',
                                maxLength: {
                                    value: 255,
                                    message: 'Travelled By must be less than 255 characters',
                                }
                            })}
                        />
                        {errors?.travelled_by?.message && <small className="text-danger">{errors.travelled_by.message}</small>}
                    </div>

                    <div className="mb-3 form-check">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="is_approved"
                            {...register('is_approved')}
                        />
                        <label className="form-check-label" htmlFor="is_approved">
                            Approved
                        </label>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Bill Image</label>
                        <UploadFile
                            folderName="support-ticket"
                            onFileUpload={handleFileUpload}
                            defaultFiles={uploadedUrls} // support showing old file
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        {addExpenseData ? 'Update Expense' : 'Submit Expense'}
                    </button>
                </form>
            </Modal.Body>
        </Modal>
    );
};

export default AddExpenseModal;
