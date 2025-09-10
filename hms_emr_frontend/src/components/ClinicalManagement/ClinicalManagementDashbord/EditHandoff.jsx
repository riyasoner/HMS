import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";

const EditHandoff = () => {
  const { post, get } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();
  const {id}=useParams()

  const [handOff,setHandOff]=useState([])
  

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [patientsRes, doctorsRes] = await Promise.all([
          get(endpoints.getAllPatients),
          get(endpoints.getAllDoctors),
        ]);
        setPatients(patientsRes.data || []);
        setDoctors(doctorsRes.data || []);
      } catch (error) {
        toast.error("Failed to fetch patients or doctors.");
        console.error(error);
      }
    };
    fetchData();
  }, []);

  useEffect(()=>{
    const fetchPatientsById=async()=>{
        try {
            const response=await get(`${endpoints.getHandoffById}/${id}`)
            setHandOff(response.data)
            
            
        } catch (error) {
            console.log(error.message)
            
        }
    }
   fetchPatientsById();
  },[id])

  const initialValues = {
    patientId: handOff.patientId ||"",
    fromUserId: handOff.fromUserId ||"",
    toUserId: handOff.toUserId ||"",
    shiftType: handOff.shiftType||"",
    notes: handOff.notes || "",
    handoffDate: handOff.handoffDate|| "",
    handoffTime: handOff.handoffTime||"",
  };

  const validationSchema = Yup.object().shape({
    patientId: Yup.string().required("Patient is required"),
    fromUserId: Yup.string().required("From Doctor is required"),
    toUserId: Yup.string().required("To Doctor is required"),
    shiftType: Yup.string().required("Shift type is required"),
    notes: Yup.string().required("Notes are required"),
    handoffDate: Yup.string().required("Date is required"),
    handoffTime: Yup.string().required("Time is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    if (values.fromUserId === values.toUserId) {
      toast.error("From Doctor and To Doctor cannot be the same.");
      return;
    }

    setLoading(true);
    try {
      const response = await post(`${endpoints.updateHandoff}/${id}`, values);
      const successMessage = response.message || "Handoff added successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();

      setTimeout(() => {
        navigate(-1);
      }, 1500);
    } catch (error) {
      const errorMessage = error.message || "Failed to add handoff.";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Edit Handoff</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ values }) => (
            <Form>
              <div className="row">
                {/* Patient Select */}
                <div className="col-md-6 mb-3">
                  <label>Patient</label>
                  <Field as="select" name="patientId" className="form-control">
                    <option value="">Select Patient</option>
                    {patients.map((patient) => (
                      <option key={patient.id} value={patient.id}>
                        {patient.fullName || `Patient ${patient.id}`}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="patientId" component="small" className="text-danger" />
                </div>

                {/* From Doctor */}
                <div className="col-md-6 mb-3">
                  <label>From Doctor</label>
                  <Field as="select" name="fromUserId" className="form-control">
                    <option value="">Select From Doctor</option>
                    {doctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.fullName || `Doctor ${doc.id}`}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="fromUserId" component="small" className="text-danger" />
                </div>

                {/* To Doctor */}
                <div className="col-md-6 mb-3">
                  <label>To Doctor</label>
                  <Field as="select" name="toUserId" className="form-control">
                    <option value="">Select To Doctor</option>
                    {doctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.fullName || `Doctor ${doc.id}`}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="toUserId" component="small" className="text-danger" />
                </div>

                {/* Shift Type */}
                <div className="col-md-6 mb-3">
                  <label>Shift Type</label>
                  <Field type="text" name="shiftType" className="form-control" placeholder="e.g. Morning, Evening" />
                  <ErrorMessage name="shiftType" component="small" className="text-danger" />
                </div>

                {/* Notes */}
                <div className="col-md-12 mb-3">
                  <label>Notes</label>
                  <Field as="textarea" name="notes" className="form-control" rows={3} />
                  <ErrorMessage name="notes" component="small" className="text-danger" />
                </div>

                {/* Handoff Date */}
                <div className="col-md-6 mb-3">
                  <label>Handoff Date</label>
                  <Field type="date" name="handoffDate" className="form-control" />
                  <ErrorMessage name="handoffDate" component="small" className="text-danger" />
                </div>

                {/* Handoff Time */}
                <div className="col-md-6 mb-3">
                  <label>Handoff Time</label>
                  <Field type="time" name="handoffTime" className="form-control" />
                  <ErrorMessage name="handoffTime" component="small" className="text-danger" />
                </div>

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Edit Handoff"}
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

export default EditHandoff;
