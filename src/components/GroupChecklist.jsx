import React, { useEffect } from 'react';
import { useFieldArray } from 'react-hook-form';

export const GroupChecklist = ({ control, data, register }) => {
    const { fields: groupFields, replace } = useFieldArray({
        control,
        name: 'checklists', // This is where the dynamic groups are stored
    });

    useEffect(() => {
        replace(data); // Sync the provided data with the form state
    }, [data, replace]);

    return (
        <div className="row mt-3">
            {groupFields.map((group, groupIndex) => (
                <div key={group.id} className="col-md-3">
                    <div className="mb-3">
                        <h4>{group.name}</h4>
                    </div>
                    {/* Group Checklists */}
                    {group.checklists && group.checklists.length > 0 ? (
                        group.checklists.map((checklist, checklistIndex) => (
                            <div key={checklist.id} className="form-check form-switch mb-2">
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    {...register(`checklists.${groupIndex}.checklists.${checklistIndex}.isChecked`)}
                                    id={`switch-${checklist.id}`} // Unique ID for each switch
                                    value={checklist.id} // Store checklist ID in the checkbox value
                                />
                                <label 
                                    className="form-check-label"
                                    htmlFor={`switch-${checklist.id}`} // Label for switch
                                >
                                    {checklist.name}
                                </label>
                            </div>
                        ))
                    ) : (
                        <p className="text-muted">No checklists available</p>
                    )}
                </div>
            ))}
        </div>
    );
};

export default GroupChecklist;
