
import React from "react";

export default function App() {
  const modules = [
    "Usajili wa Wanafunzi",
    "Usimamizi wa Watumiaji",
    "Ada na Malipo",
    "Mitihani na Matokeo",
    "Mahudhurio",
    "Matangazo ya Shule",
    "SMS kwa Wazazi",
    "Ripoti za Shule"
  ];

  return (
    <div style={{
      fontFamily: "Arial",
      padding: 20,
      maxWidth: 1000,
      margin: "auto"
    }}>
      <header style={{
        background: "#14532d",
        color: "white",
        padding: 25,
        borderRadius: 12,
        textAlign: "center"
      }}>
        <h1>Birgitta Nursery School</h1>
        <p>School Management System</p>
        <p>Kibaya, Kiteto</p>
      </header>

      <h2>Karibu kwenye Mfumo wa Shule</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(190px,1fr))",
        gap: 15
      }}>
        {modules.map((item, index) => (
          <div key={index} style={{
            padding: 20,
            background: "#f0fdf4",
            border: "1px solid #bbf7d0",
            borderRadius: 10
          }}>
            <h3>{item}</h3>
          </div>
        ))}
      </div>

      <footer style={{
        textAlign: "center",
        marginTop: 30
      }}>
        © 2026 Birgitta Nursery School
      </footer>
    </div>
  );
}
