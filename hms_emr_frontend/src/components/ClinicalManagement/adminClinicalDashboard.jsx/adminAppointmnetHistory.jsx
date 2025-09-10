import React, { useEffect, useState } from "react";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";
import { FiRefreshCw } from "react-icons/fi";

function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchDate, setSearchDate] = useState("");
  const { get } = useApi();

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await get(endpoints.appointmentHistoryForAdmin);
      if (response.status && response.data.length > 0) {
        setAppointments(response.data);
      } else {
        setAppointments([]);
      }
    } catch (err) {
      setError("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const filteredAppointments = searchDate
    ? appointments.filter((appointment) => {
        const appointmentDate = new Date(appointment.appointmentDate)
          .toISOString()
          .split("T")[0];
        return appointmentDate === searchDate;
      })
    : appointments;

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "completed":
        return "bg-success";
      case "upcoming":
        return "bg-warning";
      case "canceled":
        return "bg-danger";
      case "confirmed":
        return "bg-primary";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="add-appointment-sec">
      <div className="container">
        <div className="appointment-sec">
          <div className="p-3 rounded-3 bg-white">
            <div className="row mb-5">
              <div className="col-md-12 mb-3">
                <div className="card dashboard-card p-3">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="m-0">Appointments History</h5>
                    <div className="d-flex gap-2">
                      <input
                        type="date"
                        className="form-control w-auto"
                        value={searchDate}
                        onChange={(e) => setSearchDate(e.target.value)}
                      />
                      <button
                        className="btn btn-primary d-flex align-items-center"
                        onClick={() => setSearchDate("")}
                      >
                        <FiRefreshCw className="me-1" />
                      </button>
                    </div>
                  </div>

                  {loading ? (
                    <p className="text-center">Loading...</p>
                  ) : error ? (
                    <p className="text-danger text-center">{error}</p>
                  ) : filteredAppointments.length === 0 ? (
                    <p className="text-center text-muted">
                      No appointments found.
                    </p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>S.No</th>
                            <th>Patient Name</th>
                            <th>Patient Email</th>
                            <th>Doctor Name</th>
                            <th>Doctor Email</th>
                            <th>Specialization</th>
                            <th>Date</th>
                            <th>Start Time</th>
                            <th>End Time</th>
                            <th>Status</th>
                            <th>Purpose of Visit</th>
                            <th>Notes</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredAppointments.map((appointment, index) => (
                            <tr key={index}>
                              <td>{index + 1}</td>
                              <td>{appointment.patient?.fullName || "Unknown"}</td>
                              <td>{appointment.user?.email || "Unknown"}</td>
                              <td>{appointment.doctor?.fullName || "Unknown"}</td>
                              <td>{appointment.doctor?.email || "Unknown"}</td>
                              <td>{appointment.doctor?.specialization || "N/A"}</td>
                              <td>
                                {appointment.appointmentDate
                                  ? new Date(appointment.appointmentDate).toLocaleDateString("en-US", {
                                      month: "2-digit",
                                      day: "2-digit",
                                      year: "numeric",
                                    })
                                  : "N/A"}
                              </td>
                              <td>{appointment.appointmentStartTime || "N/A"}</td>
                              <td>{appointment.appointmentEndTime || "N/A"}</td>
                              <td>
                                <span className={`badge ${getStatusBadgeClass(appointment.status)}`}>
                                  {appointment.status || "N/A"}
                                </span>
                              </td>
                              <td>{appointment.purposeOfVisit || "N/A"}</td>
                              <td>{appointment.notes || "N/A"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Appointment;
