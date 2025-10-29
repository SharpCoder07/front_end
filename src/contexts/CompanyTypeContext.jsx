import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import CompanyTypeService from '../services/CompanyTypeService';

const CompanyTypeContext = createContext();

export const CompanyTypeProvider = ({ children }) => {
  const [companyTypes, setCompanyTypes] = useState([]);

  useEffect(() => {
    const fetchCompanyTypes = async () => {
      try {
        const response = await CompanyTypeService.listAll();
        if (response.status === 200 && response.data.success) {
          setCompanyTypes(response.data.data);
        }
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
          error?.message ||
          'Error while fetching company types'
        );
        console.error('Error fetching company types:', error);
      } 
    };

    fetchCompanyTypes();
  }, []);

  return (
    <CompanyTypeContext.Provider value={{ companyTypes}}>
      {children}
    </CompanyTypeContext.Provider>
  );
};

export const useCompanyTypes = () => useContext(CompanyTypeContext);
