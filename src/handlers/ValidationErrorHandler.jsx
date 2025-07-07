import { toast } from 'react-toastify';

export const handleApiError = (error, fallbackMessage = 'Something went wrong') => {
  if (error?.errors && Array.isArray(error.errors)) {
    error.errors.forEach((fieldError) => {
      const message = extractValidationMessage(fieldError.message);
      toast.error(`${message}`);
    });
  } else {
    const message =
      error?.response?.data?.message || error?.message || fallbackMessage;
    toast.error(message);
    console.error('API Error:', error);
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
