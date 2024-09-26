import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import AppSidebar from '../../../components/AppSidebar';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import RequestHandler from '../RequestHandler';

const CONFIG_API_URL = 'http://98.70.125.62/api/v1';

const GeneralSettings = () => {
    const { generalId } = useParams();
    const [formData, setFormData] = useState({
        companyName: '',
        companyDomain: '',
    });
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const fetchConfiguration = async () => {
            if (generalId) {
                setLoading(true);
                try {
                    const response = await axios.get(`${CONFIG_API_URL}/configurations/${generalId}`);
                    if (response.data) {
                        setFormData({
                            companyName: response.data.companyName,
                            companyDomain: response.data.companyDomain,
                        });
                        setImagePreview(response.data.imagePath);
                        setIsEditing(true);
                    }
                } catch (error) {
                    console.error('Failed to fetch configuration:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchConfiguration();
    }, [generalId]);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.companyName) newErrors.companyName = 'Company is required';
        if (!formData.companyDomain) newErrors.companyDomain = 'Company domain is required';
        return newErrors;
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
    
        const formErrors = validateForm();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }
    
        const logoPath = image ? `uploads/${image.name}` : '';
        const requestBody = RequestHandler(formData, "General Settings", "settings", logoPath);
    
        console.log(requestBody)
    
        const formDataToSend = new FormData();
        for (const key in requestBody.data) {
            formDataToSend.append(key, JSON.stringify(requestBody.data[key]));
        }
    
        if (image) {
            formDataToSend.append('image', image);
        }
    
        setLoading(true);
        try {
            let response;
            if (isEditing) {
               
                response = await axios.put(`${CONFIG_API_URL}/configurations/${generalId}`, formDataToSend, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
            } else {
                
                response = await axios.post(`${CONFIG_API_URL}/configurations`, formDataToSend, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
            }
    
            if (response.data && response.data.status) {
                alert(response.data.data.message);
                setFormData({
                    companyName: '',
                    companyDomain: '',
                });
                setImage(null);
                setImagePreview(null);
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.data) {
                const validationErrors = error.response.data.data.errors || [];
                validationErrors.forEach(err => {
                    console.error(`${err.field}: ${err.message}`);
                    setErrors(prev => ({ ...prev, [err.field]: err.message }));
                });
            } else {
                console.error('Failed to submit data:', error);
            }
        } finally {
            setLoading(false);
        }
    };
    

    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12 col-lg-10 col-xl-12">
                            <PageHeader title='General Settings' />
                            <div className="card p-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-12 col-md-12">
                                        <div className="form-group">
                                                <label className="form-label">Company Logo</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    onChange={handleImageChange}
                                                    accept="image/*"
                                                />
                                                <hr />
                                        </div>
                                        {imagePreview && (
                                                <div className="form-group">
                                                    
                                                    <img src={imagePreview} alt="Preview" style={{ width: '200px', height: 'auto' }} />
                                                </div>
                                        )}
                                            <div className="form-group">
                                                <label className="form-label">Company Name</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="companyName"
                                                    value={formData.companyName}
                                                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                                />
                                                {errors.companyName && <div className="text-danger">{errors.companyName}</div>}
                                                <hr />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Company Main Domain</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="companyDomain"
                                                    value={formData.companyDomain}
                                                    onChange={(e) => setFormData({ ...formData, companyDomain: e.target.value })}
                                                />
                                                {errors.companyDomain && <div className="text-danger">{errors.companyDomain}</div>}
                                                <hr />
                                            </div>
                                            
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'Saving...' : 'Save'}
                                    </button>
                                </form>
                                <hr className="my-5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default GeneralSettings;
