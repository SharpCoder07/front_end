import { useState, useCallback } from 'react';
import ConfigurationsServices from '../services/ConfigurationsServices';
import { handleApiError } from '../handlers/ValidationErrorHandler';
import { useForm } from 'react-hook-form';

const usePaymentTerms = () => {
  const [paymentTerms, setPaymentTerms] = useState([]);
  const { setError } = useForm();

  const fetchPaymentTerms = useCallback(async () => {
    try {
      const response = await ConfigurationsServices.getAllConfiguration({
        name: "PaymentTerms",
        type: "configurations",
      });

      if (response.status === 200 && response.data.success) {
        setPaymentTerms(response.data.data.configuration);
      }
    } catch (error) {
      handleApiError(error, setError);
      console.error('Error fetching payment terms:', error);
    }
  }, [setError]);

  return {paymentTerms, fetchPaymentTerms};
};

export default usePaymentTerms;
