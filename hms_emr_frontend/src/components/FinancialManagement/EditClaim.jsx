import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const EditClaim = () => {
  const { patch,get } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate=useNavigate()
  const {id}=useParams()
  
  const [claim,setClaim]=useState([])
  useEffect(()=>{
    
    const fetchClaim=async()=>{
        try {
            
         const response=await get(`${endpoints.getClaimById}/${id}`);
        setClaim(response.data)
        console.log("Claim",response.data)

        } catch (error) {
            toast.error(error.message)
            
        }
       
    }
    fetchClaim()

  },[id])

  const [patient,setPatient]=useState([])

  useEffect(()=>{
    const fetchPatient=async()=>{
        try {
             const response=await get(endpoints.getAllPatients);
        setPatient(response.data)
        // console.log("Patient",response.data)
        } catch (error) {
            toast.error(error.message)
            
        }
       
    }
    fetchPatient();

  },[])
const initialValues = {
  patientId: claim.patientId || "",
  insuranceProvider: claim.insuranceProvider?.trim() || "",
  claimAmount: claim.claimAmount || "",
  submissionDate: claim.submissionDate ? claim.submissionDate.split("T")[0] : "", // YYYY-MM-DD format for date input
  status: claim.status || "Pending",
  rejectionReason: claim.rejectionReason || "",
  approvalDate: claim.approvalDate ? claim.approvalDate.split("T")[0] : "",
  claimNumber: claim.claim_number || "", // note: claim_number vs claimNumber
};


  const validationSchema = Yup.object().shape({
    patientId: Yup.string().required("Patient ID is required"),
    insuranceProvider: Yup.string().required("Insurance provider is required"),
    claimAmount: Yup.number()
      .typeError("Claim amount must be a number")
      .required("Claim amount is required"),
    submissionDate: Yup.date().required("Submission date is required"),
    status: Yup.string()
      .oneOf(["Pending", "Approved", "Rejected"], "Invalid status")
      .required("Status is required"),
    rejectionReason: Yup.string().when("status", {
      is: "Rejected",
      then: (schema) => schema.required("Rejection reason is required"),
    }),
    approvalDate: Yup.date().when("status", {
      is: "Approved",
      then: (schema) => schema.required("Approval date is required"),
    }),
    claimNumber: Yup.string().required("Claim number is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await patch(`${endpoints.updateClaimsStatus}/${id}`, values);

      const successMessage = response.message || "Claim updated successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();

      setTimeout(()=>{
        navigate("/claimsmanagement")
      },1500)
    } catch (error) {
      const errorMessage = error.message || "Failed to add claim";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Update Claim</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik initialValues={initialValues} enableReinitialize={true} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ values }) => (
            <Form>
              <div className="row">
                 <div className="col-md-6 mb-3">
                  <label>Patient</label>
                  <Field as="select" name="patientId" className="form-control">
                    <option value="">Select Patient</option>
                     {patient.map((patient,index)=>(
                         <option  key={patient.id} value={patient.id}>{patient.fullName}</option>
                     ))}
                  
                  </Field>
                  <ErrorMessage name="patientId" component="small" className="text-danger" />
                </div>
                {[
                 
                  { name: "insuranceProvider", label: "Insurance Provider" },
                  { name: "claimAmount", label: "Claim Amount" },
                  { name: "submissionDate", label: "Submission Date", type: "date" },
                  { name: "approvalDate", label: "Approval Date", type: "date" },
                  { name: "claimNumber", label: "Claim Number" },
                ].map(({ name, label, type = "text" }) => (
                  <div className="col-md-6 mb-3" key={name}>
                    <label>{label}</label>
                    <Field type={type} name={name} className="form-control" />
                    <ErrorMessage name={name} component="small" className="text-danger" />
                  </div>
                ))}

                <div className="col-md-6 mb-3">
                  <label>Status</label>
                  <Field as="select" name="status" className="form-control">
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </Field>
                  <ErrorMessage name="status" component="small" className="text-danger" />
                </div>
              
                {values.status === "Rejected" && (
                  <div className="col-md-6 mb-3">
                    <label>Rejection Reason</label>
                    <Field name="rejectionReason" className="form-control" />
                    <ErrorMessage name="rejectionReason" component="small" className="text-danger" />
                  </div>
                )}

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Update Claim"}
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

export default EditClaim;
