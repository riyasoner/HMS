const DoctorMyProfile = ({
    doctors,
    userType,
    handleSearch,
    searchQuery,
    setSearchQuery
}) => {


    return <>
       <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <div className="heading">
          <div className="row head">
            <div className="col-sm-8 my-1">
              <h2 className="mb-3 fw-bold">
                {userType === "doctor" ? "My Profile" : "Doctor Profiles"}
              </h2>
              <nav>
                <small className="text-muted">
                  Home / {userType === "doctor" ? "My Profile" : "Doctor & Staff Management / Doctor Profiles"}
                </small>
              </nav>
            </div>
            {userType === "admin" && (
              <div className="col-sm-2 my-1">
                <input
                  className="form-control me-2 mt-1 border-secondary"
                  type="search"
                  placeholder="Search..."
                  aria-label="Search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    handleSearch(e.target.value);
                  }}
                />
              </div>
            )}
            {userType === "admin" && (
              <div className="col-sm-2 my-1 text-end">
                <Link to="/add_doctor">
                  <button className="btn btn-success w-100">+ Add Doctor</button>
                </Link>
              </div>
            )}
          </div>
        </div>
        <div className="row mt-5">
          {doctors.length > 0 ? (
            doctors.map((doctor) => (
              <div key={doctor.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-2 " style={userType === "doctor" ? { marginLeft: "350px" } : {}}>
                <div className="doctor-card text-center p-3">
                  <img
                    src={doctor.doctorProfile ? `${API_BASE_URL}/${doctor.doctorProfile}` : defaultImage}
                    alt={doctor.fullName}
                    className="img-fluid rounded-circle"
                  />
                  <h5 className="doctor-name mt-4">Dr. {doctor.fullName}</h5>
                  <p className="doctor-specialty">{doctor.specialization}</p>
                  <p className="rating fw-bold">★★☆☆☆</p>
                  <Link to={`/scheduleAppointmentList`}>
                    <button className="btn btn-dark px-2 py-1 fw-semibold my-1 w-100">
                      View Appointments
                    </button>
                  </Link>
                  <Link to={`/doctor/${doctor.id}`}>
                    <button className="btn btn-primary my-1 px-4 py-1 w-75 fw-semibold">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No doctors available.</p>
          )}
        </div>
      </div>
    </div>
    </>
}
export default DoctorMyProfile;