import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const AddPharmacist = () => {
  const { post } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
const navigate=useNavigate();

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNo: "",
    country: "",
    city: "",
    state: "",
    gender: "",
    qualification: "",
    yearsOfExperience: "",
    profileImage: null,
    
   
  };

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
    phoneNo: Yup.string().matches(/^\d{10}$/, "Must be a valid phone number").required("Phone number is required"),
    country: Yup.string().required("Country is required"),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    gender: Yup.string().oneOf(["male", "female", "other"], "Invalid gender").required("Gender is required"),
    qualification: Yup.string().required("Qualifications are required"),
    yearsOfExperience: Yup.string().required("Experience is required"),
    profileImage: Yup.mixed(),
  
    
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    const formData = new FormData();

    for (const key in values) {
      if (key === "profileImage" && values[key]) {
        formData.append(key, values[key]);
      } else {
        formData.append(key, values[key]);
      }
    }

    try {
      const response = await post(endpoints.createPharmacist, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const successMessage = response.message || "Pharmacist added successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
        resetForm();
        setTimeout(()=>
        {
          navigate(-1)
        },1500)
      
    } catch (error) {
      const errorMessage = error.message || "Failed to add pharmacist";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Add Pharmacist</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ setFieldValue }) => (
            <Form>
              <div className="row">
                {[
                  { name: "firstName", label: "First Name" },
                  { name: "lastName", label: "Last Name" },
                  { name: "email", label: "Email", type: "email" },
                  { name: "password", label: "Password", type: "password" },
                  { name: "phoneNo", label: "Phone Number" },
                  { name: "country", label: "Country" },
                  { name: "city", label: "City" },
                  { name: "state", label: "State" },
                  { name: "qualification", label: "Qualifications" },
                  { name: "yearsOfExperience", label: "Year of Experience" },
                   
                ,
                ].map(({ name, label, type = "text" }) => (
                  <div className="col-md-6 mb-3" key={name}>
                    <label>{label}</label>
                    <Field type={type} name={name} className="form-control" />
                    <ErrorMessage name={name} component="small" className="text-danger" />
                  </div>
                ))}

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
                  <label>Profile Image</label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={(e) => setFieldValue("profileImage", e.target.files[0])}
                  />
                </div>

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Adding..." : "Add Pharmacist"}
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

export default AddPharmacist;
