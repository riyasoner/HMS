import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const AddDoctor = () => {
  const navigate = useNavigate();
  const { post } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(""); 

  const initialValues = {
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    phoneNumber: "",
    address: "",
    specialization: "",
    medicalLicenseNo: "",
    experience: "",
    workHours: "",
    hospitalLocation: "",
    doctorProfile: null,
    consultationFees:""
  };

  const validationSchema = Yup.object().shape({
    fullName: Yup.string().required("Full name is required"),
    consultationFees: Yup.number().required("Consultation Fees  is required"),
    dob: Yup.date().required("Date of birth is required"),
    gender: Yup.string().oneOf(["male", "female", "other"], "Invalid gender").required("Gender is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phoneNumber: Yup.string().matches(/^\d{10}$/, "Must be a valid phone number").required("Phone number is required"),
    address: Yup.string(),
    specialization: Yup.string().required("Specialization is required"), 
    medicalLicenseNo: Yup.string().required("Medical license number is required"),
    experience: Yup.string(),
    workHours: Yup.string(),
    hospitalLocation: Yup.string(),
    doctorProfile: Yup.mixed(),
  });

  const handleSubmit = async (values) => {
    setLoading(true);
    const formData = new FormData();

    for (const key in values) {
      if (key === "doctorProfile" && values[key]) {
        formData.append(key, values[key]); 
      } else {
        formData.append(key, values[key]);
      }
    }

    try {
      const response = await post(endpoints.addDoctor, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const successMessage = response.message || "Doctor added successfully!";
      setMessage(successMessage); 

    } catch (error) {
      console.error("Error adding doctor:", error);
      const errorMessage = error.message || "Failed to add doctor";
      setMessage(errorMessage);
      toast.error(errorMessage); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Add Doctor</h2>

        {message && <div className="alert alert-info">{message}</div>} 

        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ setFieldValue }) => (
            <Form>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Full Name</label>
                  <Field type="text" name="fullName" className="form-control" />
                  <ErrorMessage name="fullName" component="small" className="text-danger" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Date of Birth</label>
                  <Field type="date" name="dob" className="form-control" />
                  <ErrorMessage name="dob" component="small" className="text-danger" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Gender</label>
                  <Field as="select" name="gender" className="form-control">
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </Field>
                  <ErrorMessage name="gender" component="small" className="text-danger" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Email</label>
                  <Field type="email" name="email" className="form-control" />
                  <ErrorMessage name="email" component="small" className="text-danger" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Phone Number</label>
                  <Field type="text" name="phoneNumber" className="form-control" />
                  <ErrorMessage name="phoneNumber" component="small" className="text-danger" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Address</label>
                  <Field type="text" name="address" className="form-control" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Specialization</label>
                  <Field type="text" name="specialization" className="form-control" />
                  <ErrorMessage name="specialization" component="small" className="text-danger" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Medical License No.</label>
                  <Field type="text" name="medicalLicenseNo" className="form-control" />
                  <ErrorMessage name="medicalLicenseNo" component="small" className="text-danger" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Experience</label>
                  <Field type="text" name="experience" className="form-control" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Work Hours</label>
                  <Field type="text" name="workHours" className="form-control" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Hospital Location</label>
                  <Field type="text" name="hospitalLocation" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label>Consultation Fees</label>
                  <Field type="number" name="consultationFees" className="form-control" />
                  <ErrorMessage name="consultationFees" component="small" className="text-danger" />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Profile Picture</label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={(e) => setFieldValue("doctorProfile", e.target.files[0])}
                  />
                </div>

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Adding..." : "Add Doctor"}
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddDoctor;
