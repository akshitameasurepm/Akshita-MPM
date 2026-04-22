import React from "react";

type AddClientModalProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * AddClientModal
 * Placeholder modal — wire up your actual add-client form fields here.
 */
const AddClientModal: React.FC<AddClientModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        id="notificationBackdrop"
        className="modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div
        className="modal modal-lg add-client-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="addClientModalTitle"
      >
        <div className="modal-header">
          <h3 id="addClientModalTitle">Add Client</h3>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p
            style={{
              color: "#888",
              padding: "2rem",
              textAlign: "center",
            }}
          >
            Add Client form content goes here.
            <br />
            Migrate tabs and form fields from{" "}
            <code>add-client-modal.htm</code>.
          </p>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={() => alert("Save logic here")}
          >
            Save Client
          </button>
        </div>
      </div>
    </>
  );
};

export default AddClientModal;