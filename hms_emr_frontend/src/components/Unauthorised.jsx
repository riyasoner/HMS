import React from "react";
import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100">
      <h1 className="text-danger">403 - Unauthorized</h1>
      <p className="text-muted">You do not have permission to view this page.</p>
      <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
        Go to Login
      </button>
    </div>
  );
};

export default Unauthorized;
