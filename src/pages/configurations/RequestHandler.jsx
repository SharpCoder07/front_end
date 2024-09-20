const RequestHandler = (formData, name, type) => {
    return {
        data: {
            name: name, 
            type: type, 
            value: Object.entries(formData).map(([key, value]) => ({
                name: key,
                value: value,
            })),
        },
    };
};

export default RequestHandler;