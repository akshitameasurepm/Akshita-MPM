import React from "react";
import MainHeader from "./components/layout/MainHeader";
import Sidebar from "./components/layout/Sidebar";
import ClientListPage from "./components/clientList/ClientListPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <MainHeader />

      <div
        style={{
          display: "flex",
          flex: 1,
          overflow: "hidden",
        }}
      >
        <Sidebar />

        <main style={{ flex: 1, overflowY: "auto" }}>
          <ClientListPage />
        </main>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"   
      />
    </div>
  );
};

export default App;