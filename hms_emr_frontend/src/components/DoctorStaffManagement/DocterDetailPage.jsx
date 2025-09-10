import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
const API_BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;

const defaultImage = "https://i.ibb.co/j9hyV5Ng/Vector-3.png";

const DoctorDetailPage = () => {
  const { id } = useParams();
  const { get } = useApi();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        const response = await get(`${endpoints.getDoctorDetailsById}/${id}`);
        if (isMounted) {
          if (response.status) {
            setDoctor(response.data);
          } else {
            setError("Failed to load doctor details.");
          }
        }
      } catch (err) {
        if (isMounted) setError("Failed to load doctor details.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchDoctor();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const [showContact, setShowContact] = useState(false);
  const [showBiography, setShowBiography] = useState(false);
  const [showAppointments, setShowAppointments] = useState(false);

  if (loading) return <p className="text-center">Loading doctor details...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!doctor) return <p className="text-center">Doctor not found.</p>;

  const { biography, contactInfo, appointmentSlots } = doctor;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 max-w-4xl w-full bg-white shadow-lg rounded-2xl p-6 transition-transform transform hover:scale-105">
        <div className="text-center md:w-1/3">
          <img
            className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-3 rounded-full object-cover"
            src={biography?.doctorProfile ? `${API_BASE_URL}/${biography.doctorProfile}` : defaultImage}
            alt={biography?.fullName}
            style={{ maxWidth: "200px", maxHeight: "300px" }}
          />
          <h2 className="text-2xl font-bold text-gray-900">{biography?.fullName}</h2>
          <p className="text-gray-600 text-lg">{biography?.specialization}</p>
          <p className="text-gray-500">Experience: {biography?.experience}</p>
          <p className="text-gray-500">Hospital: {biography?.hospitalLocation}</p>
        </div>

        <div className="row mt-2">
          {/* Contact Info Section */}
          <div className="col-md-4 my-1 pt-3">
            <div className="container-md-box card d-flex flex-column justify-between" style={{ minHeight: 220, position: "relative" }}>
              {showContact && (
                <div className="mt-4 ms-2">
                  <p className="text-gray-500">Email: {contactInfo.email}</p>
                  <p className="text-gray-500">Phone: {contactInfo.phoneNumber}</p>
                  <p className="text-gray-500">Address: {contactInfo.address}</p>
                </div>
              )}
              <div className="position-absolute w-100 text-center" style={{ bottom: "10px" }}>
                <button
                  onClick={() => setShowContact(!showContact)}
                  className="mt-4 px-4 py-2 bg-blue-500 text-dark w-75 rounded-lg hover:bg-blue-600 transition text-gray-800"
                >
                  {showContact ? "Hide Contact Info" : "Show Contact Info"}
                </button>
              </div>
            </div>
          </div>

          {/* Biography Section */}
          <div className="col-md-4 my-1 pt-3">
            <div className="container-md-box card d-flex flex-column justify-center" style={{ minHeight: 220, position: "relative" }}>
              {showBiography && (
                <div className="mt-2 pt-3 px-3">
                  <p className="text-gray-500">Medical License: {biography?.medicalLicenseNo}</p>
                  <p className="text-gray-500">Work Hours: {biography?.workHours}</p>
                  <p className="text-gray-500">Gender: {biography?.gender}</p>

                </div>
              )}
              <div className="position-absolute w-100 text-center" style={{ bottom: "10px" }}>
                <button
                  onClick={() => setShowBiography(!showBiography)}
                  className="mt-4 px-4 py-2 bg-green-500 text-dark w-75 rounded-lg hover:bg-green-600 transition text-gray-800"
                >
                  {showBiography ? "Hide Biography" : "Show Biography"}
                </button>
              </div>
            </div>
          </div>

          {/* Appointment Slots Section */}
          <div className="col-md-4 my-1 pt-3">
            <div className="container-md-box card d-flex flex-column justify-between" style={{ minHeight: 220, position: "relative" }}>
              {showAppointments && (
                <div className="pt-2">
                  <ul className="text-gray-500">
                    {appointmentSlots.length > 0 ? (
                      appointmentSlots.map((slot, index) => (
                        <li key={index}>{`${slot.dayOfWeek}: ${slot.startTime} - ${slot.endTime}`}</li>
                      ))
                    ) : (
                      <li>No available slots.</li>
                    )}
                  </ul>
                </div>
              )}
              <div className="position-absolute w-100 text-center" style={{ bottom: "10px" }}>
                <button
                  onClick={() => setShowAppointments(!showAppointments)}
                  className="mt-4 px-4 py-2 bg-purple-500 text-dark w-75 rounded-lg hover:bg-purple-600 transition text-gray-800"
                >
                  {showAppointments ? "Hide Appointment Slots" : "Show Appointment Slots"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetailPage;
