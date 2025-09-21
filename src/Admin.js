import React, { useState } from "react";
import AdminNav from "./AdminNav";

export default function Admin() {
  const [page, setPage] = useState("dashboard");

  // Sample employee data
  const [employees, setEmployees] = useState([
    { name: "John Doe", email: "john@example.com", attendance: 12, leave: 3 },
    { name: "Jane Smith", email: "jane@example.com", attendance: 14, leave: 1 },
    { name: "Bob Brown", email: "bob@example.com", attendance: 15, leave: 0 }
  ]);

  const [pendingLeaves, setPendingLeaves] = useState([
    { name: "John Doe", reason: "Vacation", status: "Pending" },
    { name: "Jane Smith", reason: "Sick", status: "Pending" }
  ]);

  // Approve or reject leave
  const handleLeaveAction = (index, action) => {
    const updatedLeaves = [...pendingLeaves];
    updatedLeaves[index].status = action;
    setPendingLeaves(updatedLeaves);
  };

  const renderContent = () => {
    switch(page) {
      case "dashboard":
        const totalEmployees = employees.length;
        const approvedLeaves = pendingLeaves.filter(l => l.status === "Approved").length;
        const pending = pendingLeaves.filter(l => l.status === "Pending").length;
        return (
          <div style={{ marginTop: "100px", textAlign: "center" }}>
            <h2>Dashboard</h2>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={cardStyle}>Total Employees: {totalEmployees}</div>
              <div style={cardStyle}>Pending Leaves: {pending}</div>
              <div style={cardStyle}>Approved Leaves: {approvedLeaves}</div>
            </div>
          </div>
        );
      case "pendingLeaves":
        return (
          <div style={{ marginTop: "100px", textAlign: "center" }}>
            <h2>Pending Leave Requests</h2>
            <table style={{ margin: "auto", borderCollapse: "collapse", width: "80%" }}>
              <thead>
                <tr style={{ backgroundColor: "#2980b9", color: "white" }}>
                  <th style={thTdStyle}>Employee Name</th>
                  <th style={thTdStyle}>Reason</th>
                  <th style={thTdStyle}>Status</th>
                  <th style={thTdStyle}>Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingLeaves.map((l, index) => (
                  <tr key={index}>
                    <td style={thTdStyle}>{l.name}</td>
                    <td style={thTdStyle}>{l.reason}</td>
                    <td style={{ ...thTdStyle, color: l.status === "Pending" ? "orange" : "green" }}>{l.status}</td>
                    <td style={thTdStyle}>
                      {l.status === "Pending" && (
                        <>
                          <button onClick={() => handleLeaveAction(index, "Approved")} style={actionButtonStyle}>Approve</button>
                          <button onClick={() => handleLeaveAction(index, "Rejected")} style={actionButtonStyle}>Reject</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "employeeData":
        return (
          <div style={{ marginTop: "100px", textAlign: "center" }}>
            <h2>Employee Data</h2>
            <table style={{ margin: "auto", borderCollapse: "collapse", width: "80%" }}>
              <thead>
                <tr style={{ backgroundColor: "#2980b9", color: "white" }}>
                  <th style={thTdStyle}>Name</th>
                  <th style={thTdStyle}>Email</th>
                  <th style={thTdStyle}>Attendance</th>
                  <th style={thTdStyle}>Leave Balance</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((e, index) => (
                  <tr key={index}>
                    <td style={thTdStyle}>{e.name}</td>
                    <td style={thTdStyle}>{e.email}</td>
                    <td style={thTdStyle}>{e.attendance}</td>
                    <td style={thTdStyle}>{e.leave}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ color: "white" }}>
      <AdminNav setPage={setPage} />
      {renderContent()}
    </div>
  );
}

// Styles
const cardStyle = {
  backgroundColor: "#16a085",
  padding: "15px",
  borderRadius: "10px",
  margin: "10px",
  width: "200px",
  textAlign: "center"
};

const thTdStyle = {
  border: "1px solid #ddd",
  padding: "10px"
};

const actionButtonStyle = {
  margin: "5px",
  padding: "5px 10px",
  borderRadius: "5px",
  border: "none",
  cursor: "pointer",
  backgroundColor: "#16a085",
  color: "white"
};
