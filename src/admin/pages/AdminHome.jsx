import React from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../layout/AdminLayout";

export default function AdminHome() {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <AdminLayout />
    </div>
  );
}
