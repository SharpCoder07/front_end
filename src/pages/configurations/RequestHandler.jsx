const RequestHandler = (formData, name, type, logoPath) => {
    
    const valuesArray = Object.entries(formData).map(([key, value]) => ({
        name: key,
        value: value,
    }));


    if (logoPath) {
        valuesArray.push({
            name: "company logo",
            value: logoPath,
        });
    }

    return {
        data: {
            name: name,
            type: type,
            value: valuesArray,
        },
    };
};

export default RequestHandler;
