import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaRegEdit, FaEye, FaEyeSlash } from 'react-icons/fa';

const VendorViewCard = ({data, attributes}) => {

    const isFullWidth = false;
    const renderField = (field, index) => {
        console.log("field", field);
        const value = data?.[field.key];

        console.log("value", value);

        return (
            <div key={`field-${field.key}-${index}`} className={`d-flex justify-content-between flex-wrap`} >
                <label className="form-label text-secondary" style={{ fontFamily: "sans-serif" }}>
                    {field.label}:
                </label>
                &nbsp;
                <span className="d-flex align-items-center gap-1">
                    <label className="mb-0">
                        {value ?? '-'}
                    </label>
                </span>
            </div>
        )
    }
    return (
        <>
            <div className="row mt-5 mx-4 mt-3">
                {
                    attributes?.length > 0 && (
                        attributes.map((attrib, idx) => (
                            <div className={isFullWidth ? "col-12 col-md-12" : "col-12 col-md-6"}>
                                <div key={`attrib-${idx}`} className="card p-4 mb-3">
                                    <h3 className="mb-4">{attrib.label}</h3>
                                    <div className="row">
                                        { attrib?.fields?.map(renderField) }
                                    </div>
                                </div>
                            </div>
                        ))
                    )
                    }
            </div>
        </>
    );
};

export default VendorViewCard;
