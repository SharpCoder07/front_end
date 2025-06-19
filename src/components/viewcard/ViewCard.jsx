import InfoRow from './InfoRow';
import { useState } from 'react';


const ViewCard = ({ data, fields, handleShowStatusModal, handleShowPriorityModal }) => {  
    const [isUnmasked, setIsUnmasked] = useState(false);
    const toggleMask = (key) => {
        setIsUnmasked((prev) => (prev === key ? null : key));
    }
    return (
        <div className="col-12 col-md-12 col-lg-12">
            <div className="container-fluid card p-4 d-flex">
                <div className="row">
                    {fields?.map((field, index) => (
                        <InfoRow
                            key={`field-${index}`}
                            label={field.label}
                            value={data?.[field.key]}
                            render={field.render}
                            mask={field.mask}
                            onToggle={() => toggleMask(field.key)}
                            isUnmasked={isUnmasked === field.key}
                            onEdit={field.key === 'status' ? handleShowStatusModal : field.key === 'priority' ? handleShowPriorityModal : null}
                            isAttachment={field.key === 'attachment' || field.key === 'description'}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ViewCard;
