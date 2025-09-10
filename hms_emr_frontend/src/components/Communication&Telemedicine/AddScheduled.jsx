import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const AddScheduled = () => {
  const { post, get } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState([]);
  const [patient, setPatient] = useState([]);

  useEffect(() => {
    fetchPatient();
    fetchDoctor();
  }, []);

  const fetchPatient = async () => {
    try {
      const response = await get(endpoints.getAllPatients);
      setPatient(response.data);
    } catch (error) {
      console.log("Error fetching patients:", error);
    }
  };

  const fetchDoctor = async () => {
    try {
      const response = await get(endpoints.getAllDoctors);
      setDoctor(response.data);
    } catch (error) {
      console.log("Error fetching doctors:", error);
    }
  };

  const initialValues = {
    doctorId: '',
    appointmentDate: '',
    startTime: '',
    endTime: '',
    consultationType: '',
    status: "Scheduled",
    reasonForVisit: '',
    patientId: ''
  };

  const validationSchema = Yup.object().shape({
    doctorId: Yup.string().required("Doctor is required"),
    patientId: Yup.string().required("Patient is required"),
    appointmentDate: Yup.string().required("Appointment date is required"),
    startTime: Yup.string().required("Start time is required"),
    endTime: Yup.string().required("End time is required"),
    consultationType: Yup.string().required("Consultation type is required"),
    reasonForVisit: Yup.string().required("Reason for visit is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await post(endpoints.bookTeleAppointmentByAdmin, values);
      toast.success(response.message || "Appointment scheduled successfully!");
      resetForm();
      setTimeout(() => {
        navigate("/telemedicineScheduled");
      }, 1500);
    } catch (error) {
      toast.error(error.message || "Failed to schedule appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Schedule Telemedicine Appointment</h2>

        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          <Form>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label>Doctor</label>
                <Field as="select" name="doctorId" className="form-control">
                  <option value="">Select Doctor</option>
                  {doctor.map((doc) => (
                    <option key={doc.id} value={doc.id}>{doc.fullName}</option>
                  ))}
                </Field>
                <ErrorMessage name="doctorId" component="small" className="text-danger" />
              </div>

              <div className="col-md-6 mb-3">
                <label>Patient</label>
                <Field as="select" name="patientId" className="form-control">
                  <option value="">Select Patient</option>
                  {patient.map((pat) => (
                    <option key={pat.id} value={pat.id}>{pat.fullName}</option>
                  ))}
                </Field>
                <ErrorMessage name="patientId" component="small" className="text-danger" />
              </div>

              <div className="col-md-6 mb-3">
                <label>Appointment Date</label>
                <Field type="date" name="appointmentDate" className="form-control" />
                <ErrorMessage name="appointmentDate" component="small" className="text-danger" />
              </div>

              <div className="col-md-3 mb-3">
                <label>Start Time</label>
                <Field type="time" name="startTime" className="form-control" />
                <ErrorMessage name="startTime" component="small" className="text-danger" />
              </div>

              <div className="col-md-3 mb-3">
                <label>End Time</label>
                <Field type="time" name="endTime" className="form-control" />
                <ErrorMessage name="endTime" component="small" className="text-danger" />
              </div>

              <div className="col-md-6 mb-3">
                <label>Consultation Type</label>
                <Field as="select" name="consultationType" className="form-control">
                  <option value="">Select Type</option>
                  <option value="Tele">Tele</option>
                  <option value="In-person">In-person</option>
                </Field>
                <ErrorMessage name="consultationType" component="small" className="text-danger" />
              </div>

              <div className="col-md-6 mb-3">
                <label>Reason for Visit</label>
                <Field type="text" name="reasonForVisit" className="form-control" />
                <ErrorMessage name="reasonForVisit" component="small" className="text-danger" />
              </div>

              <div className="col-12 text-end">
                <button type="submit" className="btn btn-success" disabled={loading}>
                  {loading ? "Submitting..." : "Schedule Appointment"}
                </button>
              </div>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default AddScheduled;
