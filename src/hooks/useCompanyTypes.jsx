import { useState, useEffect } from 'react';
import CompanyTypeService from '../services/CompanyTypeService';
import { handleApiError } from '../handlers/ValidationErrorHandler';
import { useForm } from 'react-hook-form';

const useCompanyTypes = () => {
  const [companyTypes, setCompanyTypes] = useState([]);
  const { setError } = useForm();

  useEffect(() => {
    const fetchCompanyTypes = async () => {
      try {
        const response = await CompanyTypeService.listAll();
        if (response.status === 200 && response.data.success) {
          setCompanyTypes(response.data.data);
        }
      } catch (error) {
        handleApiError(error, setError);
        console.error('Error fetching company types:', error);
      }
    };

    fetchCompanyTypes();
  }, []);

  return { companyTypes };
};

export default useCompanyTypes;
