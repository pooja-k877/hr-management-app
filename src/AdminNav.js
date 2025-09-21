import React from "react";

export default function AdminNav({ setPage }) {
  return (
    <div style={{
      width: "100%",
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "10px",
      display: "flex",
      justifyContent: "center",
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: 1000
    }}>
      <button 
        onClick={() => setPage("dashboard")} 
        style={navButtonStyle}
      >
        Dashboard
      </button>
      <button 
        onClick={() => setPage("pendingLeaves")} 
        style={navButtonStyle}
      >
        Pending Leaves
      </button>
      <button 
        onClick={() => setPage("employeeData")} 
        style={navButtonStyle}
      >
        Employee Data
      </button>
    </div>
  );
}

const navButtonStyle = {
  margin: "0 10px",
  padding: "10px 20px",
  borderRadius: "5px",
  backgroundColor: "#2980b9",
  border: "none",
  color: "white",
  cursor: "pointer"
};
