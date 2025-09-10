import { Link, useNavigate } from "react-router-dom";
import endpoints from "../../api/endPoints";
import { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import { debounce } from "lodash";
import './DoctorProfile.css'
import "react-toastify/dist/ReactToastify.css";
import { isValidAddress, isValidDOB, isValidEmail, isValidFullName, isValidGender, isValidPhoneNumber } from "../../validation/customValidation";
import { toast, ToastContainer } from "react-toastify";
import ChangePasswordModal from "./PasswordChangeModal";
const API_BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;

const defaultImage = "https://i.ibb.co/j9hyV5Ng/Vector-3.png";

const DoctorProfiles = () => {
  const initialFormValue = {
    id: "",
    firstName: '',
    lastName: '',
    gender: '',
    phoneNumber: '',
    email: '',
    dateOfBirth: '',
    hospitalLocation: '',
    specialization: '',
    address: "",
    profilePicture: '',
    experience: '',
    medicalLicenseNo: "",
    workHours: ""
  }
  const [formValue, setFormValue] = useState(initialFormValue);
  const [isModal, setIsModal] = useState(false);
  const [formError, setFormError] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(defaultImage);
  const [doctors, setDoctors] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const { get, patch } = useApi();

  const navigate = useNavigate();
  const userType = localStorage.getItem("userType")
  // Fetch doctors with search query
  const fetchDoctors = async (query = "") => {
    try {
      let response;
      if (userType === "doctor") {
        response = await get(`${endpoints.getDoctorProfile}`);
        setFormValue({
          id: response?.data?.id,
          fullName: response?.data?.fullName,
          gender: response?.data?.gender,
          phoneNumber: response?.data?.phoneNumber,
          email: response?.data?.email,
          dateOfBirth: response?.data?.dob,
          hospitalLocation: response?.data?.hospitalLocation,
          specialization: response?.data?.specialization,
          address: response?.data?.address,
          profilePicture: response?.data?.doctorProfile,
          experience: response?.data?.experience,
          medicalLicenseNo: response?.data?.medicalLicenseNo,
          workHours: response?.data?.workHours,
        })
      } else {
        response = await get(`${endpoints.getAllDoctors}?search=${query}`);
        setDoctors(response.data || []);
      }
    } catch (error) {
      console.error("Error fetching Doctors:", error);
    }
  };

  // Debounced search function
  const handleSearch = debounce((query) => {
    fetchDoctors(query);
  }, 500); // Delays API call by 500ms

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      const file = files[0];
      setSelectedFile(file); // Store the file
      setPreviewImage(URL.createObjectURL(file)); // Generate preview URL
    } else {
      setFormValue((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  console.log('selected file ', selectedFile)

  const handleValidation = () => {
    const err = {};
    isValidFullName(formValue.fullName, err, 'fullName');
    isValidEmail(formValue.email, err, 'email');
    isValidPhoneNumber(formValue.phoneNumber, err, 'phoneNumber');
    isValidGender(formValue.gender, err, 'gender');
    isValidDOB(formValue.dateOfBirth, err, 'dateOfBirth');
    isValidAddress(formValue.address, err, 'address');

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = handleValidation();
    setFormError(error);
    if (!(Object.keys(error).length)) {
      try {
        const formData = await appendData()
        const response = await patch(`${endpoints.updateDoctor}`, formData);
        toast.success(response.message)
      }
      catch (err) {
        toast.error(response.message)
      }
    }
  }



  const appendData = () => {
    const formData = new FormData(); // Correctly initialize FormData
    formData.append('fullName', formValue.fullName);
    formData.append('dob', formValue.dateOfBirth);
    formData.append('gender', formValue.gender);
    formData.append('email', formValue.email);
    formData.append('phoneNumber', formValue.phoneNumber);
    formData.append('address', formValue.address);

    if (selectedFile) {
      formData.append('doctorProfile', selectedFile); // Append file
    }

    return formData; // Return the formData if needed
  };

  const handleCloseModal = (setFormValues, setErrors) => {
    setFormValues({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    })
    setErrors({})
    setIsModal(false)

  }

  return (<>
    <ToastContainer />
    <ChangePasswordModal show={isModal} handleClose={handleCloseModal} userId={formValue?.id} />
    {userType === "doctor" ? <>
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

            </div>
          </div>
          <div className="doctor-profile-section">
            <div className="row mt-3 user-my-profile">
              <div className="col-md-3 mb-3 mb-sm-0">
                <div className="card">
                  <div className="card-body">
                    <div className="text-dark fw-medium text-capitalize" style={{ fontSize: '16px', letterSpacing: '0.44px', lineHeight: 'normal' }}>
                      <h5 class="card-title text-center">{doctors[0]?.fullName}</h5>
                    </div>
                    <div className="form-group edit-profile mt-4 mb-5 user-profile-form-image-croper">
                      <img className="avatar my-profile-avtar-img" alt="doctor-profile-photo" src={selectedFile ? previewImage : formValue?.profilePicture} />
                      <div className="avatar-edit">
                        <label htmlFor="imageUpload">
                          <div className="edit-profile-plus-icon">
                            <div className="circle-background-my-profile">
                              {formValue?.profilePicture ? <i className="fa fa-pencil"></i> : <i className="fa fa-plus"></i>}
                            </div>
                          </div>
                        </label>
                        <input
                          id="file-input"
                          type="file"
                          className="hidden-file-input"
                          accept=".jpg,.png,.jpeg,.webp"
                          name="image"
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                  </div>
                </div>
              </div>
              <div className="col-md-9 mb-sm-0">
                <div className="useredit-form card">
                  <div className="card-body">
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-lg-6 col-md-6 mt-1">
                          <label>
                            Full Name<small className="small-err">*</small>
                          </label>
                          <input value={formValue.fullName} onChange={handleChange} placeholder="Please Enter Full Name" className="form-control" name="fullName" />
                          <small className="small-err">{formError?.fullName}</small>
                        </div>
                        <div className="col-lg-6 col-md-6 mt-1">
                          <label>
                            email<small className="small-err">*</small>
                          </label>
                          <input placeholder="Please Enter Email" type="email" className="form-control" name="email" onChange={handleChange} value={formValue.email} />
                          <small className="small-err">{formError?.email}</small>

                        </div>
                      </div>
                      <div className="row">
                        <div className="col-lg-6 col-md-6 mt-1">
                          <label>
                            Phone Number<small className="small-err">*</small>
                          </label>
                          <input value={formValue.phoneNumber} placeholder="Please Enter Phone Number" type="text" className="form-control" onChange={handleChange} name="phoneNumber" />
                          <small className="small-err">{formError?.phoneNumber}</small>

                        </div>
                        <div className="col-lg-6 col-md-6 mt-1">
                          <label>
                            Gender<small className="small-err">*</small>
                          </label>
                          <select
                            name="gender"
                            className="form-select gender-select"
                            aria-label="Default select example"
                            value={formValue.gender || ""}
                            onChange={handleChange}
                          >
                            <option value="" disabled>Please Select Gender</option>
                            <option value="men">Men</option>
                            <option value="women">Women</option>
                            <option value="other">Other</option>
                          </select>
                          <small className="small-err">{formError?.gender}</small>

                        </div>


                      </div>
                      <div className="row">
                        <div className="col-lg-6 col-md-6 mt-1">
                          <label>
                            Date of Birth<small className="small-err">*</small>
                          </label>
                          <input
                            onChange={handleChange}
                            value={formValue?.dateOfBirth ? formValue.dateOfBirth.split("T")[0] : ""}
                            placeholder="Please Enter DOB"
                            type="date"
                            className="form-control"
                            name="dateOfBirth"
                            required
                            max={new Date(new Date().setDate(new Date().getDate() - 1))
                              .toISOString()
                              .split("T")[0]}
                          />
                          <small className="small-err">{formError?.dateOfBirth}</small>

                        </div>
                        <div className="col-lg-6 col-md-6 mt-1">
                          <label>
                            address<small className="small-err">*</small>
                          </label>
                          <input
                            onChange={handleChange}
                            value={formValue.address}
                            placeholder="Please Enter Address" type="text" className="form-control" name="address" />
                          <small className="small-err">{formError?.address}</small>
                        </div>

                      </div>
                      <div className="btn-section mt-4 mb-2">
                        <div className="change-password">
                          <button onClick={() => setIsModal(true)} type="button" class="btn btn-primary">Change Password</button>
                        </div>
                        <div className="change-password">
                          <button type="submit" class="btn btn-success">Save</button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </> : <>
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
                <div
                  key={doctor.id}
                  className="col-12 col-sm-6 col-md-4 col-lg-3 mb-2"
                  style={userType === "doctor" ? { marginLeft: "350px" } : {}}
                >
                  <div className="doctor-card text-center p-3">
                    {/* Doctor Profile Image */}
                    <img
                      src={doctor.doctorProfile ? `${API_BASE_URL}/${doctor.doctorProfile}` : defaultImage}
                      alt={doctor.fullName}
                      className="img-fluid rounded-circle"
                      onError={(e) => { e.target.src = defaultImage; }}
                      style={{ width: "100px", height: "100px", objectFit: "cover" }} // Added styling
                    />

                    {/* Doctor Details */}
                    <h5 className="doctor-name mt-3">Dr. {doctor.fullName}</h5>
                    <p className="doctor-specialty">{doctor.specialization}</p>
                    <p className="rating fw-bold">★★☆☆☆</p>

                    {/* Buttons Section */}
                    <div className="d-flex flex-column gap-2 mt-3">
                      <Link to={`/scheduleAppointmentList/${doctor.id}`}>
                        <button className="btn btn-dark fw-semibold w-100">
                          View Appointments
                        </button>
                      </Link>

                      <Link to={`/doctor/${doctor.id}`}>
                        <button className="btn btn-primary fw-semibold w-100">
                          View Details
                        </button>
                      </Link>

                      <Link to={`/doctor/telemedicine/${doctor.id}`}>
                        <button className="btn btn-success fw-semibold w-100">
                          Telemedicine
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center">No doctors available.</p>
            )}
          </div>
        </div>
      </div>
    </>}
  </>

  );
};

export default DoctorProfiles;
