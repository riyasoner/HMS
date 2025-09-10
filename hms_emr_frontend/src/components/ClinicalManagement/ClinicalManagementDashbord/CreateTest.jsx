// import { useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import useApi from "../../../hooks/useApi";
// import endpoints from "../../../api/endPoints";
// import { toast, ToastContainer } from "react-toastify";

// const CreateTest = () => {
//     const navigate = useNavigate();
//     const location = useLocation();
//     const testId = location.state?.testId || null;
//     const [patients, setPatients] = useState([])
//     const [testData, setTestData] = useState({
//         patientId: "",
//         doctorId: "",
//         labId: "",
//         testName: "",
//         testType: "Radiology",
//         testDate: "",
//         results: "",
//         resultDate: null,
//         status: "Pending",
//         comments: "",
//         amount: ""
//     });

//     const [labs, setLabs] = useState([]);
//     const { post, get, patch } = useApi();
//     const userType = localStorage.getItem("userType");



//     useEffect(() => {
//         const fetchLabs = async () => {
//             try {
//                 const response = await get(endpoints.getAllLabs);
//                 if (response.status && Array.isArray(response.data)) {
//                     setLabs(response.data);
//                 } else {
//                     console.error("Failed to fetch labs.");
//                 }
//             } catch (error) {
//                 console.error("Error fetching labs:", error);
//                 toast.error(error.message || "Error fetching lab list.");
//             }
//         };

//         fetchLabs();
//         fetchPatient();
//     }, []);

//     const fetchPatient = async () => {
//         try {
//             const res = await get(endpoints.getAllPatients)
//             setPatients(res?.data || [])

//         } catch (error) {
//             console.log("Error fetchng Patient", error)

//         }
//     }

//     useEffect(() => {
//         if (testId) {
//             const fetchTestById = async () => {
//                 try {
//                     const response = await get(`${endpoints.getTestById}/${testId}`);

//                     if (response.status) {
//                         const { data } = response;

//                         setTestData({
//                             patientId: data.patientId || "",
//                             doctorId: data.doctorId || "",
//                             labId: data.labId || "",
//                             testName: data.testName || "",
//                             testType: data.testType || "Radiology",
//                             testDate: data.testDate ? data.testDate.split("T")[0] : "",
//                             resultDate: data.resultDate ? data.resultDate.split("T")[0] : "",
//                             results: data.results || "",
//                             status: data.status || "Pending",
//                             comments: data.comments || ""
//                         });
//                     } else {
//                         toast.error("Failed to fetch test details.");
//                     }
//                 } catch (error) {
//                     console.error("Error fetching test:", error);
//                 }
//             };

//             fetchTestById();
//         }
//     }, [testId]);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setTestData({ ...testData, [name]: value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const payload = {
//             ...testData,
//             resultDate: testData.resultDate ? testData.resultDate : null
//         };

//         try {
//             let response;

//             if (testId) {
//                 response = await patch(`${endpoints.updateTest}/${testId}`, payload);  // Send `payload`
//             } else {
//                 response = await post(endpoints.addTest, payload);  // Send `payload`
//             }

//             if (response.status) {
//                 toast.success(response.message || (testId ? "Test updated successfully!" : "Test added successfully!"));

//                 // Navigate back to lab module after a short delay
//                 setTimeout(() => {
//                     navigate(-1);
//                 }, 2000);
//             }
//         } catch (error) {
//             console.error("Error saving test:", error);
//             toast.error(error.message || "Something went wrong.");
//         }
//     };
//     return (
//         <div className="container mt-4">
//             <ToastContainer />
//             <div className="card shadow-lg p-4">
//                 <button
//                     className="btn btn-secondary ms-auto"  // `ms-auto` moves it to the right
//                     onClick={() => navigate(-1)}  // Go back to the previous page
//                 >
//                     ← Back
//                 </button>


//                 <h2 className="text-start mb-4">{testId ? "Edit Test" : "Create Test"}</h2>
//                 <form onSubmit={handleSubmit}>

//                     <div className="row mb-3">
//                         <div className={userType === 'admin' || userType === 'super_admin' ? "col-md-12" : "col-md-6"}>
//                             <label className="form-label">Patient ID</label>
//                             <select
//                                 name="patientId"
//                                 className="form-control"
//                                 value={testData.patientId}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="">-- Select Patient --</option>
//                                 {patients.map((patient) => (
//                                     <option key={patient.id} value={patient.id}>
//                                         {patient.fullName}
//                                     </option>
//                                 ))}
//                             </select>

//                         </div>

//                         {userType === "admin" && (
//                             <div className="col-md-6">
//                                 <label className="form-label">Doctor ID</label>
//                                 <input
//                                     type="number"
//                                     name="doctorId"
//                                     className="form-control"
//                                     value={testData.doctorId}
//                                     onChange={handleChange}
//                                     required
//                                 />
//                             </div>
//                         )}
//                     </div>

//                     <div className="row mb-3">
//                         <div className="col-md-12">
//                             <label className="form-label">Select Lab</label>
//                             <select
//                                 name="labId"
//                                 className="form-select"
//                                 value={testData.labId}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="">Select Lab</option>
//                                 {labs.map((lab) => (
//                                     <option key={lab.id} value={lab.id}>
//                                         {lab.labName} - {lab.labId} - {lab.labType}
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <label className="form-label">Test Name</label>
//                             <input
//                                 type="text"
//                                 name="testName"
//                                 className="form-control"
//                                 value={testData.testName}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>
//                         {/* <div className="col-md-6">
//                             <label className="form-label">Test Type</label>
//                             <select
//                                 name="testType"
//                                 className="form-select"
//                                 value={testData.testType}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="">Select Type</option>

//                                 <option value="Radiology">Radiology</option>
//                                 <option value="Pathology">Pathology</option>
//                             </select>
//                         </div> */}
//                     </div>
//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <label className="form-label">Test Amount</label>
//                             <input
//                                 type="number"
//                                 name="amount"
//                                 className="form-control"
//                                 value={testData.amount}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>
//                         <div className="col-md-6">
//                             <label className="form-label">Test Type</label>
//                             <select
//                                 name="testType"
//                                 className="form-select"
//                                 value={testData.testType}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="">Select Type</option>

//                                 <option value="Radiology">Radiology</option>
//                                 <option value="Pathology">Pathology</option>
//                             </select>
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <label className="form-label">Test Date</label>
//                             <input
//                                 type="date"
//                                 name="testDate"
//                                 className="form-control"
//                                 value={testData.testDate}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>
//                         <div className="col-md-6">
//                             <label className="form-label">Result Date</label>
//                             <input
//                                 type="date"
//                                 name="resultDate"
//                                 className="form-control"
//                                 value={testData.resultDate || ""}
//                                 onChange={handleChange}
//                             />
//                         </div>
//                     </div>

//                     <div className="mb-3">
//                         <label className="form-label">Results</label>
//                         <textarea
//                             name="results"
//                             className="form-control"
//                             value={testData.results}
//                             onChange={handleChange}
//                         ></textarea>
//                     </div>

//                     <div className="mb-3">
//                         <label className="form-label">Comments</label>
//                         <textarea
//                             name="comments"
//                             className="form-control"
//                             value={testData.comments}
//                             onChange={handleChange}
//                         ></textarea>
//                     </div>

//                     <button type="submit" className="btn btn-primary w-100">
//                         {testId ? "Update Test" : "Create Test"}
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateTest;

// import { useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import useApi from "../../../hooks/useApi";
// import endpoints from "../../../api/endPoints";
// import { toast, ToastContainer } from "react-toastify";

// const CreateTest = () => {
//     const navigate = useNavigate();
//     const location = useLocation();
//     const testId = location.state?.testId || null;

//     const [patients, setPatients] = useState([]);
//     const [labs, setLabs] = useState([]);
//     const [doctors, setDoctors] = useState([]);
//     const { post, get, patch } = useApi();
//     const userType = localStorage.getItem("userType");

//     const [testData, setTestData] = useState({
//         patientId: "",
//         doctorId: "",
//         labId: "",
//         testName: "",
//         testType: "Radiology",
//         testDate: "",
//         resultDate: null,
//         results: "",
//         status: "Pending",
//         comments: "",
//         amount: ""
//     });

//     useEffect(() => {
//         fetchLabs();
//         fetchPatients();
//         fetchDoctors();
//     }, []);

//     const fetchLabs = async () => {
//         try {
//             const response = await get(endpoints.getAllLabs);
//             if (response.status && Array.isArray(response.data)) {
//                 setLabs(response.data);
//             }
//         } catch (error) {
//             toast.error("Error fetching labs.");
//         }
//     };

//     const fetchPatients = async () => {
//         try {
//             const res = await get(endpoints.getAllPatients);
//             setPatients(res?.data || []);
//         } catch (error) {
//             console.error("Error fetching patients", error);
//         }
//     };

//     const fetchDoctors = async () => {
//         try {
//             const res = await get(endpoints.getAllDoctors); // Make sure this endpoint exists
//             setDoctors(res?.data || []);
//         } catch (error) {
//             console.error("Error fetching doctors", error);
//         }
//     };

//     useEffect(() => {
//         if (testId) {
//             const fetchTestById = async () => {
//                 try {
//                     const response = await get(`${endpoints.getTestById}/${testId}`);
//                     if (response.status) {
//                         const data = response.data;
//                         setTestData({
//                             patientId: data.patientId || "",
//                             doctorId: data.doctorId || "",
//                             labId: data.labId || "",
//                             testName: data.testName || "",
//                             testType: data.testType || "Radiology",
//                             testDate: data.testDate?.split("T")[0] || "",
//                             resultDate: data.resultDate?.split("T")[0] || "",
//                             results: data.results || "",
//                             status: data.status || "Pending",
//                             comments: data.comments || "",
//                             amount: data.amount || ""
//                         });
//                     } else {
//                         toast.error("Failed to fetch test details.");
//                     }
//                 } catch (error) {
//                     toast.error("Error fetching test details.");
//                 }
//             };

//             fetchTestById();
//         }
//     }, [testId]);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setTestData((prev) => ({
//             ...prev,
//             [name]: value
//         }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const payload = {
//             ...testData,
//             resultDate: testData.resultDate || null
//         };

//         try {
//             let response;
//             if (testId) {
//                 response = await patch(`${endpoints.updateTest}/${testId}`, payload);
//             } else {
//                 response = await post(endpoints.addTest, payload);
//             }

//             if (response.status) {
//                 toast.success(response.message || "Test saved successfully!");
//                 setTimeout(() => navigate(-1), 2000);
//             }
//         } catch (error) {
//             toast.error("Error saving test.");
//         }
//     };

//     return (
//         <div className="container mt-4">
//             <ToastContainer />
//             <div className="card shadow-lg p-4">
//                 <button className="btn btn-secondary ms-auto" onClick={() => navigate(-1)}>← Back</button>
//                 <h2 className="text-start mb-4">{testId ? "Edit Test" : "Create Test"}</h2>

//                 <form onSubmit={handleSubmit}>
//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <label className="form-label">Patient</label>
//                             <select
//                                 name="patientId"
//                                 className="form-control"
//                                 value={testData.patientId}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="">-- Select Patient --</option>
//                                 {patients.map((patient) => (
//                                     <option key={patient.id} value={patient.id}>
//                                         {patient.fullName}
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>

//                         <div className="col-md-6">
//                             <label className="form-label">Doctor</label>
//                             <select
//                                 name="doctorId"
//                                 className="form-control"
//                                 value={testData.doctorId}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="">-- Select Doctor --</option>
//                                 {doctors.map((doctor) => (
//                                     <option key={doctor.id} value={doctor.id}>
//                                         {doctor.fullName}
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <label className="form-label">Lab</label>
//                             <select
//                                 name="labId"
//                                 className="form-control"
//                                 value={testData.labId}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="">-- Select Lab --</option>
//                                 {labs.map((lab) => (
//                                     <option key={lab.id} value={lab.id}>
//                                         {lab.labName} ({lab.labType})
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>

//                         <div className="col-md-6">
//                             <label className="form-label">Test Name</label>
//                             <input
//                                 type="text"
//                                 name="testName"
//                                 className="form-control"
//                                 value={testData.testName}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <label className="form-label">Test Type</label>
//                             <select
//                                 name="testType"
//                                 className="form-control"
//                                 value={testData.testType}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="Radiology">Radiology</option>
//                                 <option value="Pathology">Pathology</option>
//                             </select>
//                         </div>

//                         <div className="col-md-6">
//                             <label className="form-label">Amount</label>
//                             <input
//                                 type="number"
//                                 name="amount"
//                                 className="form-control"
//                                 value={testData.amount}
//                                 onChange={handleChange}
//                                 required
//                                 min="0"
//                             />
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <label className="form-label">Test Date</label>
//                             <input
//                                 type="date"
//                                 name="testDate"
//                                 className="form-control"
//                                 value={testData.testDate}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>

//                         <div className="col-md-6">
//                             <label className="form-label">Result Date</label>
//                             <input
//                                 type="date"
//                                 name="resultDate"
//                                 className="form-control"
//                                 value={testData.resultDate || ""}
//                                 onChange={handleChange}
//                             />
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <label className="form-label">Status</label>
//                             <select
//                                 name="status"
//                                 className="form-control"
//                                 value={testData.status}
//                                 onChange={handleChange}
//                                 required
//                             >
//                                 <option value="Pending">Pending</option>
//                                 <option value="Completed">Completed</option>
//                                 <option value="In Progress">In Progress</option>
//                                 <option value="Cancelled">Cancelled</option>
//                             </select>
//                         </div>

//                         <div className="col-md-6">
//                             <label className="form-label">Results</label>
//                             <textarea
//                                 name="results"
//                                 className="form-control"
//                                 value={testData.results}
//                                 onChange={handleChange}
//                                 rows="2"
//                             />
//                         </div>
//                     </div>

//                     <div className="mb-3">
//                         <label className="form-label">Comments</label>
//                         <textarea
//                             name="comments"
//                             className="form-control"
//                             value={testData.comments}
//                             onChange={handleChange}
//                             rows="2"
//                         />
//                     </div>

//                     <button type="submit" className="btn btn-primary w-100">
//                         {testId ? "Update Test" : "Create Test"}
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateTest;

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";

const CreateTest = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const testId = location.state?.testId || null;

  const [patients, setPatients] = useState([]);
  const [labs, setLabs] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const { post, get, patch } = useApi();
  const userType = localStorage.getItem("userType");

  const initialValues = {
    patientId: "",
    doctorId: "",
    labId: "",
    testName: "",
    testType: "Radiology",
    testDate: "",
    resultDate: "",
    results: "",
    status: "Pending",
    comments: "",
    amount: ""
  };

  const validationSchema = Yup.object({
    patientId: Yup.string().required("Patient is required"),
    doctorId: Yup.string().required("Doctor is required"),
    labId: Yup.string().required("Lab is required"),
    testName: Yup.string().required("Test Name is required"),
    testType: Yup.string().required("Test Type is required"),
    testDate: Yup.date().required("Test Date is required"),
    resultDate: Yup.date().nullable(),
    status: Yup.string().required("Status is required"),
    amount: Yup.number()
      .typeError("Amount must be a number")
      .required("Amount is required")
      .positive("Amount must be positive"),
    results: Yup.string(),
    comments: Yup.string()
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      const payload = {
        ...values,
        resultDate: values.resultDate || null
      };

      try {
        let response;
        if (testId) {
          response = await patch(`${endpoints.updateTest}/${testId}`, payload);
        } else {
          response = await post(endpoints.addTest, payload);
        }

        if (response.status) {
          toast.success(response.message || "Test saved successfully!");
          setTimeout(() => navigate(-1), 2000);
        }
      } catch (error) {
        toast.error("Error saving test.");
      }
    }
  });

  useEffect(() => {
    fetchLabs();
    fetchPatients();
    fetchDoctors();
  }, []);

  useEffect(() => {
    if (testId) {
      fetchTestById();
    }
  }, [testId]);

  const fetchLabs = async () => {
    try {
      const response = await get(endpoints.getAllLabs);
      if (response.status && Array.isArray(response.data)) {
        setLabs(response.data);
      }
    } catch (error) {
      toast.error("Error fetching labs.");
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await get(endpoints.getAllPatients);
      setPatients(res?.data || []);
    } catch (error) {
      console.error("Error fetching patients", error);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await get(endpoints.getAllDoctors); // make sure this exists
      setDoctors(res?.data || []);
    } catch (error) {
      console.error("Error fetching doctors", error);
    }
  };

  const fetchTestById = async () => {
    try {
      const response = await get(`${endpoints.getTestById}/${testId}`);
      if (response.status) {
        const data = response.data;
        formik.setValues({
          patientId: data.patientId || "",
          doctorId: data.doctorId || "",
          labId: data.labId || "",
          testName: data.testName || "",
          testType: data.testType || "Radiology",
          testDate: data.testDate?.split("T")[0] || "",
          resultDate: data.resultDate?.split("T")[0] || "",
          results: data.results || "",
          status: data.status || "Pending",
          comments: data.comments || "",
          amount: data.amount || ""
        });
      } else {
        toast.error("Failed to fetch test details.");
      }
    } catch (error) {
      toast.error("Error fetching test details.");
    }
  };

  return (
    <div className="container mt-4">
      <ToastContainer />
      <div className="card shadow-lg p-4">
        <button className="btn btn-secondary ms-auto" onClick={() => navigate(-1)}>← Back</button>
        <h2 className="text-start mb-4">{testId ? "Edit Test" : "Create Test"}</h2>

        <form onSubmit={formik.handleSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Patient</label>
              <select
                name="patientId"
                className="form-control"
                value={formik.values.patientId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">-- Select Patient --</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.fullName}
                  </option>
                ))}
              </select>
              {formik.touched.patientId && formik.errors.patientId && (
                <div className="text-danger">{formik.errors.patientId}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Doctor</label>
              <select
                name="doctorId"
                className="form-control"
                value={formik.values.doctorId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">-- Select Doctor --</option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.fullName}
                  </option>
                ))}
              </select>
              {formik.touched.doctorId && formik.errors.doctorId && (
                <div className="text-danger">{formik.errors.doctorId}</div>
              )}
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Lab</label>
              <select
                name="labId"
                className="form-control"
                value={formik.values.labId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">-- Select Lab --</option>
                {labs.map((lab) => (
                  <option key={lab.id} value={lab.id}>
                    {lab.labName} ({lab.labType})
                  </option>
                ))}
              </select>
              {formik.touched.labId && formik.errors.labId && (
                <div className="text-danger">{formik.errors.labId}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Test Name</label>
              <input
                type="text"
                name="testName"
                className="form-control"
                value={formik.values.testName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.testName && formik.errors.testName && (
                <div className="text-danger">{formik.errors.testName}</div>
              )}
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Test Type</label>
              <select
                name="testType"
                className="form-control"
                value={formik.values.testType}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="Radiology">Radiology</option>
                <option value="Pathology">Pathology</option>
              </select>
              {formik.touched.testType && formik.errors.testType && (
                <div className="text-danger">{formik.errors.testType}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Amount</label>
              <input
                type="number"
                name="amount"
                className="form-control"
                value={formik.values.amount}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.amount && formik.errors.amount && (
                <div className="text-danger">{formik.errors.amount}</div>
              )}
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Test Date</label>
              <input
                type="date"
                name="testDate"
                className="form-control"
                value={formik.values.testDate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.testDate && formik.errors.testDate && (
                <div className="text-danger">{formik.errors.testDate}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Result Date</label>
              <input
                type="date"
                name="resultDate"
                className="form-control"
                value={formik.values.resultDate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Status</label>
              <select
                name="status"
                className="form-control"
                value={formik.values.status}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              {formik.touched.status && formik.errors.status && (
                <div className="text-danger">{formik.errors.status}</div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Results</label>
              <textarea
                name="results"
                className="form-control"
                value={formik.values.results}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Comments</label>
            <textarea
              name="comments"
              className="form-control"
              value={formik.values.comments}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            {testId ? "Update Test" : "Create Test"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTest;


