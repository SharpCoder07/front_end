import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import AppSidebar from '../../../components/AppSidebar';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import RequestHandler from '../RequestHandler';

const TIMEZONE_API_URL = 'http://worldtimeapi.org/api/timezone';
const CONFIG_API_URL = 'Base_url';

const Currency = () => {
    const { currencyId } = useParams();
    const [formData, setFormData] = useState({
        dateFormat: '',
        timeFormat: '',
        timeZone: '',
        languageFormat: '',
    });
    const [timezones, setTimezones] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const fetchTimezones = async () => {
            setLoading(true);
            try {
                const response = await axios.get(TIMEZONE_API_URL);
                setTimezones(response.data.map(timezone => ({
                    id: timezone,
                    name: timezone,
                })));
            } catch (error) {
                console.error('Failed to fetch timezones:', error);
            } finally {
                setLoading(false);
            }
        };

        const fetchConfiguration = async () => {
            if (currencyId) {
                setLoading(true);
                try {
                    const response = await axios.get(`${CONFIG_API_URL}/configurations/${currencyId}`);
                    if (response.data) {
                        setFormData({
                            dateFormat: response.data.dateFormat,
                            timeFormat: response.data.timeFormat,
                            timeZone: response.data.timeZone,
                            languageFormat: response.data.languageFormat,
                        });
                        setIsEditing(true);
                    }
                } catch (error) {
                    console.error('Failed to fetch configuration:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchTimezones();
        fetchConfiguration();
    }, [currencyId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevFormData => ({
            ...prevFormData,
            [name]: value,
        }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.dateFormat) newErrors.dateFormat = 'Date format is required';
        if (!formData.timeFormat) newErrors.timeFormat = 'Time format is required';
        if (!formData.timeZone) newErrors.timeZone = 'Timezone is required';
        if (!formData.languageFormat) newErrors.languageFormat = 'Language is required';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formErrors = validateForm();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        const requestBody = RequestHandler(formData, "configuration 1", "optional");
        console.log(requestBody);

        setLoading(true);
        try {
            const response = isEditing
                ? await axios.put(`${CONFIG_API_URL}/configurations/${currencyId}`, requestBody)
                : await axios.post(CONFIG_API_URL, requestBody);

            if (response.data.status) {
                alert(response.data.data.message);

                setFormData({
                    dateFormat: '',
                    timeFormat: '',
                    timeZone: '',
                    languageFormat: '',
                });
            }
        } catch (error) {
            if (error.response) {

                const validationErrors = error.response.data.data.errors || [];
                validationErrors.forEach(err => {
                    console.error(`${err.field}: ${err.message}`);
                    setErrors(prev => ({ ...prev, [err.field]: err.message }));
                });
            } else {
                console.error('Failed to submit data:', error);
                alert('Something went wrong.');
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
                            <PageHeader title='Currency' />
                            <div className="card p-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        
                                        
                                        {/* Currency Select */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Default Currency</label>
                                                <select
                                                    name="timeZone"
                                                    className="form-select"
                                                    aria-label="Default Timezone"
                                                    onChange={handleChange}
                                                    value={formData.timeZone}
                                                >
                                                    <option value="">Select Currency</option>
                                                    {timezones.map(timezone => (
                                                        <option key={timezone.id} value={timezone.id}>{timezone.name}</option>
                                                    ))}
                                                </select>
                                                {errors.timeZone && <div className="text-danger">{errors.timeZone}</div>}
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

export default Currency;
