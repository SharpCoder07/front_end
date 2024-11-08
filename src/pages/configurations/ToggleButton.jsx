import React from 'react';

const ToggleButton = ({ setModuleSettingsEnabled }) => {
  const handleToggle = () => {
    setModuleSettingsEnabled(prevState => !prevState);
  };

  return (
    <button onClick={handleToggle}>
      Toggle Module Settings
    </button>
  );
};

export default ToggleButton;
