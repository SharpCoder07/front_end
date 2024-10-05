import { jwtDecode } from "jwt-decode";

const getCompanyIdFromToken = () => {
    const token = sessionStorage.getItem('token'); 
    if (token) {
        const decoded = jwtDecode(token);
        return decoded.company_id; 
    }
    return null; 
};


const RequestHandler = (formData, name, type, logoPath, includeCompanyId = false) => {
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

    const requestData = {
        data: {
            name: name,
            type: type,
            value: valuesArray,
        },
    };

    
    if (includeCompanyId) {
        const companyId = getCompanyIdFromToken();
        requestData.data.company_id = companyId;
    }

    return requestData;
};

export default RequestHandler;

