import React from "react";

export default function StatsCard({ title, value, icon }) {
  return (
    <div className="card p-3 shadow-sm text-center">
      <div style={{ fontSize: 40 }}>{icon}</div>
      <h5 className="mt-2">{title}</h5>
      <strong style={{ fontSize: 24 }}>{value}</strong>
    </div>
  );
}
