import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const EditStaff = () => {
    const {id}=useParams()
  const { patch, get } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [staff,setStaff]=useState([])

  useEffect(()=>{
    const fetchStaff=async()=>{
        try {
            
            const response=await get(`${endpoints.getStaffById}/${id}`);
        setStaff(response.data)

        } catch (error) {
            console.log("Error",error.message)
            
        }
        const response=await get(`${endpoints.getStaffById}/${id}`);
        setStaff(response.data)

        

    }
    fetchStaff();

  },[])

  const initialValues = {
  fullName: staff?.fullName || "",
  email: staff?.email || "",
  phone: staff?.phone || "",
  gender: staff?.gender || "",
  dob: staff?.dob || "",
  address: staff?.address || "",
  departmentId: staff?.departmentId || "",
  designation: staff?.designation || "",
  joiningDate: staff?.joiningDate || "",
  status: staff?.status || "Active",
};


  const validationSchema = Yup.object().shape({
    fullName: Yup.string().required("Full name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Phone number is required"),
    gender: Yup.string().oneOf(["Male", "Female", "Other"]).required("Gender is required"),
    dob: Yup.date().required("Date of birth is required"),
    address: Yup.string().required("Address is required"),
    departmentId: Yup.string().required("Department ID is required"),
    designation: Yup.string().required("Designation is required"),
    joiningDate: Yup.date().required("Joining date is required"),
    status: Yup.string().oneOf(["Active", "Inactive"]).required("Status is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await patch(`${endpoints.updateStaff}/${id}`, values);

      const successMessage = response.message || "Staff added successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();

      setTimeout(() => {
        navigate("/staffhistory");
      }, 1500);
    } catch (error) {
      const errorMessage = error.message || "Failed to add Staff";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Update  Staff</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik initialValues={initialValues}  enableReinitialize={true} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ values }) => (
            <Form>
              <div className="row">
                {[
                  { name: "fullName", label: "Full Name" },
                  { name: "email", label: "Email", type: "email" },
                  { name: "phone", label: "Phone" },
                  { name: "gender", label: "Gender" },
                  { name: "dob", label: "Date of Birth", type: "date" },
                  { name: "address", label: "Address" },
                  { name: "departmentId", label: "Department ID" },
                  { name: "designation", label: "Designation" },
                  { name: "joiningDate", label: "Joining Date", type: "date" },
                  { name: "status", label: "Status" },
                ].map(({ name, label, type = "text" }) => (
                  <div className="col-md-6 mb-3" key={name}>
                    <label>{label}</label>
                    <Field type={type} name={name} className="form-control" />
                    <ErrorMessage name={name} component="small" className="text-danger" />
                  </div>
                ))}

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Update Staff"}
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

export default EditStaff;
