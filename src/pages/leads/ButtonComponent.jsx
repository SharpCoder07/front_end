import React from 'react';

const ButtonComponent = ({ onOpenCreateLeadModal, onOpenImportLeadsModal }) => {
  return (
    <div className="card mt-5">
      <div className="card-header">
        <button
          onClick={onOpenCreateLeadModal}
          type="button"
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#createLeadModal"
        >
          + New Lead
        </button>

        <button
          onClick={onOpenImportLeadsModal}
          type="button"
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#importLeadsModal"
        >
          Import Leads
        </button>
      </div>
    </div>
  );
};

export default ButtonComponent;
