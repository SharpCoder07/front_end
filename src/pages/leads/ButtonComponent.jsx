import React from 'react';

const ButtonComponent = (props) => {
  return (
    <button
      type="button"
      className="btn btn-primary mx-2"
      data-bs-toggle="modal"
      data-bs-target={props.id}
    >
      {props.name}
    </button>
  );
};

export default ButtonComponent;
