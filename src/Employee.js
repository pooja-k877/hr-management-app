import React, { useState } from "react";
import EmployeeNav from "./EmployeeNav";

export default function Employee() {
  const [page, setPage] = useState("dashboard");
  const [attendance, setAttendance] = useState([]);
  const [halfDays, setHalfDays] = useState(0);
  const [wifiDisconnected, setWifiDisconnected] = useState(0);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [leave, setLeave] = useState("");

  const markAttendance = () => {
    const today = new Date().toLocaleDateString();
    if (wifiDisconnected >= 2) {
      setHalfDays(halfDays + 1);
      alert("Wi-Fi disconnected more than twice! Marked as half-day.");
    } else {
      setAttendance([...attendance, today]);
    }
  };

  const simulateWifiDisconnect = () => {
    setWifiDisconnected(wifiDisconnected + 1);
    alert("Wi-Fi disconnected!");
  };

  const applyLeave = () => {
    if (leave) {
      setLeaveRequests([...leaveRequests, { reason: leave, status: "Pending" }]);
      setLeave("");
    } else {
      alert("Enter reason for leave");
    }
  };

  // Render content based on selected page
  const renderContent = () => {
    switch(page) {
      case "dashboard":
        return (
          <div style={{ marginTop: "100px" }}>
            <h2>Dashboard</h2>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={cardStyle}>
                <h3>Present</h3>
                <p>{attendance.length}</p>
              </div>
              <div style={cardStyle}>
                <h3>Half-Days</h3>
                <p>{halfDays}</p>
              </div>
              <div style={cardStyle}>
                <h3>Wi-Fi Disconnects</h3>
                <p>{wifiDisconnected}</p>
              </div>
            </div>
          </div>
        );
      case "attendance":
        return (
          <div style={{ marginTop: "100px" }}>
            <h2>Attendance</h2>
            <button onClick={markAttendance} style={actionButtonStyle}>Mark Attendance</button>
            <button onClick={simulateWifiDisconnect} style={actionButtonStyle}>Simulate Wi-Fi Disconnect</button>
            <ul>
              {attendance.map((day, index) => (
                <li key={index} style={{ color: "#2ecc71" }}>✅ {day}</li>
              ))}
            </ul>
          </div>
        );
      case "leave":
        return (
          <div style={{ marginTop: "100px" }}>
            <h2>Leave Requests</h2>
            <input
              type="text"
              placeholder="Reason for leave"
              value={leave}
              onChange={(e) => setLeave(e.target.value)}
              style={{ padding: "10px", margin: "10px", borderRadius: "5px" }}
            />
            <button onClick={applyLeave} style={actionButtonStyle}>Apply Leave</button>
            <ul>
              {leaveRequests.map((l, index) => (
                <li key={index}>
                  {l.reason} - <span style={{ color: l.status === "Pending" ? "yellow" : "green" }}>{l.status}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      case "regularization":
        return (
          <div style={{ marginTop: "100px" }}>
            <h2>Regularization Requests</h2>
            <p>Feature coming soon...</p>
          </div>
        );
      default:
        return null;
    }
  }

  return (
    <div style={{ textAlign: "center", color: "white" }}>
      <EmployeeNav setPage={setPage} />
      {renderContent()}
    </div>
  );
}

const cardStyle = {
  backgroundColor: "#16a085",
  padding: "15px",
  borderRadius: "10px",
  margin: "10px",
  width: "150px"
};

const actionButtonStyle = {
  margin: "5px",
  padding: "10px 20px",
  borderRadius: "5px",
  backgroundColor: "#2980b9",
  color: "white",
  border: "none",
  cursor: "pointer"
};
