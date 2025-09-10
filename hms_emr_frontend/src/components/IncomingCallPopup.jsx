import React from "react";

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const popupStyle = {
  backgroundColor: "#fff",
  padding: "2rem",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
  width: "300px",
};

const buttonGroupStyle = {
  marginTop: "1.5rem",
  display: "flex",
  justifyContent: "space-between",
};

const buttonStyle = {
  padding: "0.5rem 1rem",
  border: "none",
  borderRadius: "5px",
  fontWeight: "bold",
  cursor: "pointer",
  width: "45%",
};

const acceptButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#28a745",
  color: "white",
};

const rejectButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#dc3545",
  color: "white",
};

const IncomingCallPopup = ({ caller, onAccept, onReject }) => {
  return (
    <div style={overlayStyle}>
      <div style={popupStyle}>
        <h3>Incoming Call</h3>
        <p>Doctor {caller} is calling you...</p>
        <div style={buttonGroupStyle}>
          <button style={acceptButtonStyle} onClick={onAccept}>Accept</button>
          <button style={rejectButtonStyle} onClick={onReject}>Reject</button>
        </div>
      </div>
    </div>
  );
};

export default IncomingCallPopup;
