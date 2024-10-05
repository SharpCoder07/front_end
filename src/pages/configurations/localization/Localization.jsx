import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import AppSidebar from '../../../components/AppSidebar';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import RequestHandler from '../RequestHandler';
import configurationService from '../../../Services/ConfigurationsServices';

const TIMEZONE_API_URL = 'http://worldtimeapi.org/api/timezone';

const Localization = () => {
    const { localizationId } = useParams();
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
            if (localizationId) {
                setLoading(true);
                try {
                    const response = await configurationService.getConfiguration(localizationId);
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
    }, [localizationId]);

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

        const requestBody = RequestHandler(formData, "configuration 1", "optional", null, true);
        console.log(requestBody);

        setLoading(true);
        try {
            const response = isEditing
            ? await configurationService.updateConfiguration(localizationId, requestBody)
            : await configurationService.createConfiguration(requestBody);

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
                            <PageHeader title='Localization' />
                            <div className="card p-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        {/* Date Format Select */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Date Format</label>
                                                <select
                                                    name="dateFormat"
                                                    className="form-select"
                                                    aria-label="Date Format"
                                                    onChange={handleChange}
                                                    value={formData.dateFormat}
                                                >
                                                    <option value="">Select Date Format</option>
                                                    <option value="d-m-y">d-m-y</option>
                                                    <option value="d/m/y">d/m/y</option>
                                                    <option value="d.m.y">d.m.y</option>
                                                    <option value="m-d-y">m-d-y</option>
                                                    <option value="m/d/y">m/d/y</option>
                                                    <option value="m.d.y">m.d.y</option>
                                                </select>
                                                {errors.dateFormat && <div className="text-danger">{errors.dateFormat}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Time Format Select */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Time Format</label>
                                                <select
                                                    name="timeFormat"
                                                    className="form-select"
                                                    aria-label="Time Format"
                                                    onChange={handleChange}
                                                    value={formData.timeFormat}
                                                >
                                                    <option value="">Select Time Format</option>
                                                    <option value="12h">12 hours</option>
                                                    <option value="24h">24 hours</option>
                                                </select>
                                                {errors.timeFormat && <div className="text-danger">{errors.timeFormat}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Timezone Select */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Default Timezone</label>
                                                <select
                                                    name="timeZone"
                                                    className="form-select"
                                                    aria-label="Default Timezone"
                                                    onChange={handleChange}
                                                    value={formData.timeZone}
                                                >
                                                    <option value="">Select Timezone</option>
                                                    {timezones.map(timezone => (
                                                        <option key={timezone.id} value={timezone.id}>{timezone.name}</option>
                                                    ))}
                                                </select>
                                                {errors.timeZone && <div className="text-danger">{errors.timeZone}</div>}
                                                <hr />
                                            </div>
                                        </div>
                                        {/* Language Select */}
                                        <div className="col-12 col-md-12">
                                            <div className="form-group">
                                                <label className="form-label">Default Language</label>
                                                <select
                                                    name="languageFormat"
                                                    className="form-select"
                                                    aria-label="Default Language"
                                                    onChange={handleChange}
                                                    value={formData.languageFormat}
                                                >
                                                    <option value="">Select Language</option>
                                                    <option value="en">English</option>
                                                </select>
                                                {errors.languageFormat && <div className="text-danger">{errors.languageFormat}</div>}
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

export default Localization;
