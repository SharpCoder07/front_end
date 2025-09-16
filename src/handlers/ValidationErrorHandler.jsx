import { toast } from 'react-toastify';

export const handleApiError = (error, setError, fallbackMessage = 'Something went wrong', fieldMap = {}) => {
  if (error?.errors && Array.isArray(error.errors)) {
    error.errors.forEach((fieldError) => {
      const message = extractValidationMessage(fieldError.message);
      const backendFieldName = fieldError.field;
      const frontendFieldName = fieldMap[backendFieldName] || backendFieldName;
      if (frontendFieldName) {
        setError(frontendFieldName, {
          type: 'manual',
          message,
        });
        toast.error(`${message}`);
      }
    });
  } else {
    // General errors (non-validation errors), set them globally or on a specific field
    const message =
      error?.response?.data?.message || error?.message || fallbackMessage;

    // Set a global error (or specific field if you choose)
    setError('global', {
      type: 'manual',
      message,
    });
    toast.error(`${message}`);
  }
};

// Helper to extract nested validation messages
const extractValidationMessage = (messageObj) => {
  if (typeof messageObj === 'string') return messageObj;
  if (typeof messageObj === 'object' && messageObj !== null) {
    const firstKey = Object.keys(messageObj)[0];
    return messageObj[firstKey] || 'Invalid input';
  }
  return 'Invalid input';
};
