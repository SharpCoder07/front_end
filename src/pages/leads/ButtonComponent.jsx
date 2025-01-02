import React from 'react';

const ButtonComponent = ({ name, onOpenModal }) => {
  return (
    <button
      type="button"
      className="btn btn-primary mx-2"
      onClick={onOpenModal} 
    >
      {name}
    </button>
  );
};

export default ButtonComponent;


