import { useState, useEffect } from 'react';
import AppHeader from '../../components/AppHeader';
import PageHeader from '../../components/PageHeader';
import RequestHandler from './RequestHandler';
import configurationService from '../../services/ConfigurationsServices';
import {toast} from 'react-toastify';
import SidebarContainer from '../../components/Sidebars/SidebarContainer';
import { useSidebar } from '../../contexts/SidebarContext';

const ModuleSettings = () => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [modules, setModules] = useState([]);
  const { showFullSidebar } = useSidebar();
  const [user, setUser] = useState({});
  const handleUserData = (user) => {
    setUser(user);
  }

  useEffect(() => {
    const fetchModules = async () => {
      try {
        setLoading(true);
        const response = await configurationService.getAllModules();
        setModules(response.data.data);
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || "An error occurred fetching modules");
        console.error('Error fetching modules:', error);
      }finally {
            setLoading(false);
        }
    };

    fetchModules();
  }, []);

  const handleChange = (e) => {
    const { name, type, checked } = e.target;

    if (modules.some(module => module.name === name)) {
      // If the checkbox is for a parent module
      setFormData(prevFormData => {
        const updatedFormData = { ...prevFormData, [name]: checked };
        // Enable/disable all child checkboxes based on the parent checkbox
        const module = modules.find(module => module.name === name);
        if (module.child) {
          module.child.forEach(child => {
            updatedFormData[child] = checked; // Set child checkbox state based on parent
          });
        }
        return updatedFormData;
      });
    } else {
      // If the checkbox is for a child module
      setFormData(prevFormData => ({
        ...prevFormData,
        [name]: type === 'checkbox' ? checked : e.target.value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const requestBody = await RequestHandler(formData, "Module Settings", "Module", null, true);
      console.log(requestBody)

      await configurationService.createConfiguration(requestBody);

    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error creating module settings configuration');
      console.error('Failed to submit module settings configuration', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
        <SidebarContainer />
        <div className={`main-content ${showFullSidebar ? '' : 'expanded'}`}>
        <AppHeader userData={handleUserData} />
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 col-lg-10 col-xl-12">
              <PageHeader title="Module Settings" user={user}
                module="configuration" />
              <div className="card p-4">
                {loading && (
                    <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                  {modules.map((module) => (
                    <div className="form-group" key={module.name}>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          name={module.name}
                          checked={formData[module.name] || false}
                          onChange={handleChange}
                          id={module.name}
                        />
                        <label className="form-check-label" htmlFor={module.name}>
                          <h3>{module.name}</h3>
                        </label>
                      </div>

                      {module.child && module.child.length > 0 && (
                        <ul className="ms-4" style={{ listStyleType: 'none', padding: 0 }}>
                          {module.child.map((child) => (
                            <li key={child}>
                              <div className="form-check form-switch">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  name={child}
                                  checked={formData[child] || false}
                                  onChange={handleChange}
                                  id={child}
                                />
                                <label className="form-check-label" htmlFor={child}>
                                  {child}
                                </label>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                      <hr />
                    </div>
                  ))}

                  <div className='text-end'>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModuleSettings;
