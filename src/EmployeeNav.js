import React from "react";

export default function EmployeeNav({ setPage }) {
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
        onClick={() => setPage("attendance")} 
        style={navButtonStyle}
      >
        Attendance
      </button>
      <button 
        onClick={() => setPage("leave")} 
        style={navButtonStyle}
      >
        Leave
      </button>
      <button 
        onClick={() => setPage("regularization")} 
        style={navButtonStyle}
      >
        Regularization
      </button>
    </div>
  );
}

const navButtonStyle = {
  margin: "0 10px",
  padding: "10px 20px",
  borderRadius: "5px",
  backgroundColor: "#16a085",
  border: "none",
  color: "white",
  cursor: "pointer"
};
