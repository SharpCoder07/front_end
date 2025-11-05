import { useState, useCallback } from 'react';
import IndustryTypeService from '../services/IndustryTypeService';
import { handleApiError } from '../handlers/ValidationErrorHandler';
import { useForm } from 'react-hook-form';

const useIndustryTypes = () => {
  const [industryTypes, setIndustryTypes] = useState([]);
  const { setError } = useForm();

  const fetchIndustryTypes = useCallback(async () => {
    try {
      const response = await IndustryTypeService.listAll();
      if (response.status === 200 && response.data.success) {
        setIndustryTypes(response.data.data);
      }
    } catch (error) {
      handleApiError(error, setError);
      console.error('Error fetching industry types:', error);
    }
  }, [setError]);

  return { industryTypes, fetchIndustryTypes };
};

export default useIndustryTypes;
