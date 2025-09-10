import { Link } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;
const defaultImage = "https://i.ibb.co/j9hyV5Ng/Vector-3.png";

const DoctorProfileCard = ({ doctor, userType }) => {
  if (userType === "doctor") {
    return (
      <div className="doctor-profile-card p-4 rounded shadow-sm bg-light text-center">
        {/* Banner */}
        <div className="doctor-banner position-relative">
          <div className="bg-primary text-white py-3 rounded-top">
            <h4 className="fw-bold">My Profile</h4>
          </div>
          <img
            src={doctor.doctorProfile ? `${API_BASE_URL}/${doctor.doctorProfile}` : defaultImage}
            alt={doctor.fullName}
            className="doctor-profile-img rounded-circle border border-white position-absolute start-50 translate-middle"
            style={{
              width: "120px",
              height: "120px",
              objectFit: "cover",
              top: "50px",
            }}
          />
        </div>

        {/* Details */}
        <div className="mt-5 pt-4">
          <h5 className="fw-bold">Dr. {doctor.fullName}</h5>
          <p className="text-muted">{doctor.specialization}</p>

          <div className="d-flex justify-content-center gap-2 mt-3">
            <Link to={`/scheduleAppointmentList`}>
              <button className="btn btn-outline-primary px-4">My Appointments</button>
            </Link>
            <Link to={`/doctor/${doctor.id}`}>
              <button className="btn btn-primary px-4">Edit Profile</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-card text-center p-4 shadow rounded bg-white">
      <img
        src={doctor.doctorProfile ? `${API_BASE_URL}/${doctor.doctorProfile}` : defaultImage}
        alt={doctor.fullName}
        className="img-fluid rounded-circle border border-secondary"
        style={{ width: "100px", height: "100px", objectFit: "cover" }}
      />
      <h5 className="doctor-name mt-3 fw-bold">Dr. {doctor.fullName}</h5>
      <p className="doctor-specialty text-muted">{doctor.specialization}</p>
      <p className="rating fw-bold text-warning">★★☆☆☆</p>

      <Link to={`/scheduleAppointmentList`}>
        <button className="btn btn-outline-dark px-3 py-1 fw-semibold w-100 my-1">
          View Appointments
        </button>
      </Link>
      <Link to={`/doctor/${doctor.id}`}>
        <button className="btn btn-primary px-4 py-1 fw-semibold w-100 my-1">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default DoctorProfileCard;
