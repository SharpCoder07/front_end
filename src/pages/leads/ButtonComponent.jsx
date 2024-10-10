import React from 'react';

const ButtonComponent = ({ onOpenModal }) => {
  
  return (

    <>
      <div className="card mt-5">
        <div className="card-header">

          <button onClick={onOpenModal} type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#staticBackdrop"> + New Lead</button>

          <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">Import Leads</button>


        </div>

      </div>


    </>



  );
};

export default ButtonComponent;
