import React, { useState } from "react";
import ReactTags from "react-tag-input";

const TagsInput = () => {
    const [tags, setTags] = useState([]);
    const handleAddition = (tag) => {
        setTags((prevTags) => {
            return [...prevTags, tag];
        });
    };

    const handleDelete = (index) => {
        setTags(tags.filter((_, i) => i !== index));
    };

    const onTagUpdate = (index, newTag) => {
        setTags(tags.map((tag, i) => (i === index ? newTag : tag)));
    };
    return (
        <>
            <label htmlFor="tags">Tags</label>
            <ReactTags
                tags={tags}
                handleDelete={handleDelete}
                handleAddition={handleAddition}
                onTagUpdate={onTagUpdate}
                allowNew={true}
                classNames={{
                    tags: 'mt-3',
                    selected: 'pe',
                    tagInputField: 'form-control mt-2',
                    remove: 'btn btn-danger btn-sm mx-2',
                }}
                placeholder="Add tags..."
            />
        </>
    );
};

export default TagsInput;