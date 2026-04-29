import React,{useState} from "react";
import PageHeader from "../layout/PageHeader";
import ClientListToolbar from "./ClientListToolbar";
import ActiveFilters from "./ActiveFilters";
import ClientTable from "./ClientTable";
import PaginationBar from "./PaginationBar";
import ColumnFilterPopup from "./ColumnFilterPopup";
import AddClientModal from "./AddClientModal";
import { useClientList,Client } from "../../hooks/useClientList";

import "../../styles/css/theme/variables.css";
import "../../styles/css/globals.css";
import "../../styles/css/listClients.css";

const ClientListPage: React.FC = () => {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null); 
  const [showClientPopup, setShowClientPopup] = useState<boolean>(false);  
  const handleClientClick = (client: Client) => { 
        setSelectedClient(client);  
          setShowClientPopup(true);  
           };
  const {
    
    loading,        // ← add this
    //error,          // ← add this

    // search
    clientIdSearch,
    setClientIdSearch,
    clientNameSearch,
    setClientNameSearch,
    clientTypeFilter,
    setClientTypeFilter,

    // data
    paginated,
    totalPages,
    safeCurrentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    PAGE_SIZE_OPTIONS,
    rangeLabel,

    // column filter
    columnFilters,
    activeFilters,
    filterPopup,
    filterCondition,
    setFilterCondition,
    filterInput,
    setFilterInput,
    openFilterPopup,
    closeFilterPopup,
    applyColumnFilter,
    clearColumnFilter,

    // modal
    showAddModal,
    setShowAddModal,

    // actions
    exportToExcel,
  } = useClientList();

  return (
    <div className="content-wrapper">
      {/* ── Header banner ───────────────────────────── */}
      <PageHeader
        title="Client List"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Client List" },
        ]}
      />

      <div className="component-wrapper">
        {/* ── Toolbar */}
        <ClientListToolbar
          clientIdSearch={clientIdSearch}
          setClientIdSearch={setClientIdSearch}
          clientNameSearch={clientNameSearch}
          setClientNameSearch={setClientNameSearch}
          clientTypeFilter={clientTypeFilter}
          setClientTypeFilter={setClientTypeFilter}
          onExport={exportToExcel}
          onAddClient={() => setShowAddModal(true)}
        />

        {/* ── Active filters */}
        <ActiveFilters
          activeFilters={activeFilters}
          onClear={clearColumnFilter}
        />

        {/* ── Table */}
        <div className="table-container card">
          <div className="tableScroll">

            {/* ── Loading state */}
            {loading && (
              <p style={{ padding: 24, textAlign: "center", color: "#6b7280" }}>
                Loading clients…
              </p>
            )}

            {/* ── Error state */}
            {/* {error && (
              <p style={{ padding: 24, textAlign: "center", color: "red" }}>
                Failed to load: {error}
              </p>
            )} */}

            {/* ── Table — only renders when data is ready */}
            {/* {!loading && !error && (
              <ClientTable
                clients={paginated}
                columnFilters={columnFilters}
                onFilterIconClick={openFilterPopup}
              />
            )} */}
            {!loading  && (
              <ClientTable
                clients={paginated}
                columnFilters={columnFilters}
                onFilterIconClick={openFilterPopup}
               onClientClick={handleClientClick} 
              />
            )}
          </div>

          {/* ── Pagination */}
          <PaginationBar
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            rangeLabel={rangeLabel}
            pageSizeOptions={PAGE_SIZE_OPTIONS}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size: number) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
          />

          {/* ── Column filter popup */}
          <ColumnFilterPopup
            filterPopup={filterPopup}
            filterCondition={filterCondition}
            setFilterCondition={setFilterCondition}
            filterInput={filterInput}
            setFilterInput={setFilterInput}
            onApply={applyColumnFilter}
            onClear={clearColumnFilter}
            onClose={closeFilterPopup}
          />
        </div>
      </div>

      {/* ── Modal */}
      <AddClientModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  );
  
};


export default ClientListPage;