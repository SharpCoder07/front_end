import { City, Country, State } from "country-state-city";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Select from "react-select";

const AddressFormComponent = (props) => {
    const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm({
        defaultValues: props.editData || {}
    });

    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);
    const selectedCountry = watch("country");
    const selectedState = watch("state");

    useEffect(() => {
        const countryList = Country.getAllCountries();
        setCountries(countryList.map(country => ({
            value: country.isoCode,
            label: country.name
        })));
    }, []);

    useEffect(() => {
        if (selectedCountry) {
            const stateList = State.getStatesOfCountry(selectedCountry);
            setStates(stateList.map(state => ({
                value: state.isoCode,
                label: state.name
            })));
        }
    }, [selectedCountry]);

    useEffect(() => {
        if (selectedState) {
            const cityList = City.getCitiesOfState(selectedCountry, selectedState);
            setCities(cityList.map(city => ({
                value: city.name,
                label: city.name
            })));
        }
    }, [selectedState, selectedCountry]);

    useEffect(() => {
        if (props.editData) {
            reset(props.editData);
        }
    }, [props.editData, reset]);

    useEffect(() => {
        if (props.customerId) {
            setValue('customer_id', props.customerId);
        }
    }, [props.customerId, setValue]);
    
    const onFormSubmit = async (data) => {
        const isSuccess = await props.onSubmit(data); // make onSubmit return a success flag
        if (!isSuccess) return;
        reset();
        props.toggleView(props.tab, 'card');
    };

    const handleCancel = () => {
        props.toggleView(props.tab, 'card');
    };

    const fields = [
        { name: 'address', label: 'Address', type: 'text', isRequired: true },
        { name: 'country', label: 'Country', type: 'react-select', options: countries, isRequired: true },
        { name: 'state', label: 'State', type: 'react-select', options: states, isRequired: true },
        { name: 'city', label: 'City', type: 'react-select', options: cities, isRequired: true },
        { name: 'zipcode', label: 'Zip Code', type: 'text', isRequired: true },
        { name: 'gst_no', label: 'GST No', type: 'text', isRequired: false },
        { name: 'customer_id', type: 'hidden', defaultValue: props.customerId, isRequired: true }
    ];

    return (
        <>
                <div className="card row p-4 mt-3 mx-5">
                    <div className="card-body">
                        <form onSubmit={handleSubmit(onFormSubmit)}>
                            <div className="row">
                                {fields.map(({ name, label, type, options, defaultValue, isRequired }) => {
                                    if (type === 'react-select') {
                                        return (
                                            <div key={name} className="col-12 col-md-6 mb-4">
                                                <label className="form-label">{label}</label>
                                                <Select
                                                    {...register(name, { required: isRequired ? `${label} is required.` : false })}
                                                    options={options}
                                                    onChange={selectedOption => {
                                                        // Update the form value when the user selects an option
                                                        setValue(name, selectedOption?.value);
                                                    }}
                                                    getOptionLabel={e => e.label}
                                                    getOptionValue={e => e.value}
                                                    value={options.find(option => option.value === watch(name))}
                                                />
                                                {errors[name] && <small className="text-danger">{errors[name].message}</small>}
                                            </div>
                                        );
                                    } else if (type === 'text') {
                                        return (
                                            <div key={name} className="col-12 col-md-6 mb-4">
                                                <label className="form-label">{label}</label>
                                                <input
                                                    type={type}
                                                    {...register(name, {
                                                        required: isRequired ? `${label} is required.` : false,
                                                        ...(name === 'zipcode' && {
                                                            pattern: {
                                                                value: /^\d{6}$/,
                                                                message: 'Zip Code must be exactly 6 digits.'
                                                            }
                                                        }),
                                                        ...(name === 'gst_no' && {
                                                            setValueAs: (v) => (v == null ? '' : String(v)),
                                                            pattern: {
                                                                value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                                                                message: 'Invalid GST No format.'
                                                            }
                                                        })
                                                    })}
                                                    className="form-control"
                                                />
                                                {errors[name] && <small className="text-danger">{errors[name].message}</small>}
                                            </div>
                                        );
                                    } else if (type === 'hidden') {
                                        return (
                                            <input
                                                key={name}
                                                type="hidden"
                                                {...register(name)}
                                                defaultValue={defaultValue}
                                            />
                                        );
                                    }
                                    return null;
                                })}
                            </div>

                            <div className="row d-flex justify-content-end">
                                <div className="col-auto">
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-danger me-2"
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-sm btn-primary">
                                        {props.editData?.id ? 'Update' : 'Save'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
        </>
    );
};

export default AddressFormComponent;
