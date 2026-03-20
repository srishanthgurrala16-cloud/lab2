import React, { useState } from "react";

function EmployeeCard({ employee }) {
  return (
    <div style={{ border: "2px solid #4A90E2", padding: "15px", margin: "10px", backgroundColor: "#E3F2FD", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
      <h3 style={{ color: "#1565C0", marginBottom: "10px" }}>{employee.name}</h3>
      <p style={{ color: "#424242", margin: "5px 0" }}>Department: {employee.department}</p>
      <p style={{ color: employee.available ? "#2E7D32" : "#C62828", margin: "5px 0", fontWeight: "bold" }}>
        Availability: {employee.available ? "Available" : "Not Available"}
      </p>
    </div>
  );
}

function AvailabilityPanel({ employee, toggleAvailability }) {
  return (
    <div style={{ margin: "10px", textAlign: "center" }}>
      <button 
        onClick={() => toggleAvailability(employee.id)}
        style={{ 
          backgroundColor: employee.available ? "#FF9800" : "#2196F3", 
          color: "white", 
          border: "none", 
          padding: "10px 20px", 
          borderRadius: "5px", 
          cursor: "pointer", 
          fontSize: "16px",
          transition: "background-color 0.3s"
        }}
      >
         Availability for {employee.name}
      </button>
    </div>
  );
}

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Dimple", department: "HR", available: true },
    { id: 2, name: "Hithesh", department: "IT", available: false },
    { id: 3, name: "Sai pravardhan", department: "Finance", available: true },
    { id: 4, name: "Srishanth", department: "Marketing", available: false }
  ]);

  const toggleAvailability = (id) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id ? { ...emp, available: !emp.available } : emp
      )
    );
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "20px", backgroundColor: "#F5F5F5", minHeight: "100vh", width: "100%" }}>
      <div style={{ maxWidth: "600px", width: "100%", margin: "0 auto" }}>
        <h1 style={{ color: "#7B1FA2", textAlign: "center", marginBottom: "20px" }}>Employee Information Viewer</h1>

        {employees.map((emp) => (
          <div key={emp.id}>
            <EmployeeCard employee={emp} />
            <AvailabilityPanel
              employee={emp}
              toggleAvailability={toggleAvailability}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
