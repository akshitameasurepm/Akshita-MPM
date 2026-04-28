import React, { useState } from "react";

const ClientFilters: React.FC = () => {
  const [clientId, setClientId] = useState<string>("");
  const [clientName, setClientName] = useState<string>("");

  return (
    <div className="flex-between mt-18">
      <div className="flex gap-3">
        <input
          className="search-input"
          placeholder="Client ID"
          value={clientId}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setClientId(e.target.value)
          }
        />

        <input
          className="search-input"
          placeholder="Client Name"
          value={clientName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setClientName(e.target.value)
          }
        />
      </div>

      <div className="flex gap-3">
        <button className="export-btn">Export</button>
        <button className="btn btn-primary">Add Client</button>
      </div>
    </div>
  );
};

export default ClientFilters;