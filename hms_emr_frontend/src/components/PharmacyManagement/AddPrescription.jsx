import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const AddPrescription = () => {
  const { get, post } = useApi();
  const [doctorList, setDoctorList] = useState([]);
  const [patientList, setPatientList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
    fetchPatients();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await get(endpoints.getAllDoctors);
      setDoctorList(response.data || []);
      console.log("Doctor",response.data)
    } catch (error) {
      console.error("Error fetching doctors");
    }
  };

  const fetchPatients = async () => {
    try {
      const response = await get(endpoints.getAllPatients);
      setPatientList(response.data || []);
      console.log("Patient",response.data)
    } catch (error) {
      console.error("Error fetching patients");
    }
  };

  const [loading, setLoading] = useState(false);

  const initialValues = {
    patientId: "",
    doctorId: "",
    medication: "",
    prescriptionDate: "",
    status: "",
    notes: "",
  };

  const validationSchema = Yup.object().shape({
    patientId: Yup.string().required("Please select a patient"),
    doctorId: Yup.string().required("Please select a doctor"),
    medication: Yup.string().required("Medication is required"),
    prescriptionDate: Yup.date().required("Prescription date is required"),
    status: Yup.string().required("Status is required"),
    notes: Yup.string().required("Notes are required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    const formBody = new URLSearchParams();
    for (const key in values) {
      formBody.append(key, values[key].toString().trim());
    }

    try {
      const response = await post(endpoints.addPrescription, formBody, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      toast.success(response.message || "Prescription added successfully!");
      resetForm();
      setTimeout(() => {
        navigate(-1);
      }, 1500);
    } catch (error) {
      toast.error(error.message || "Failed to add prescription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Add Prescription</h2>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form>
            <div className="row">
              {/* Patient Dropdown */}
              <div className="col-md-6 mb-3">
                <label>Patient</label>
                <Field as="select" name="patientId" className="form-control">
                  <option value="">Select Patient</option>
                  {patientList.map((patient) => (
                    <option key={patient._id} value={patient._id}>
                      {patient.fullName}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="patientId" component="small" className="text-danger" />
              </div>

              {/* Doctor Dropdown */}
              <div className="col-md-6 mb-3">
                <label>Doctor</label>
                <Field as="select" name="doctorId" className="form-control">
                  <option value="">Select Doctor</option>
                  {doctorList.map((doctor) => (
                    <option key={doctor._id} value={doctor._id}>
                      {doctor.fullName}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="doctorId" component="small" className="text-danger" />
              </div>

              {/* Medication */}
              <div className="col-md-6 mb-3">
                <label>Medication</label>
                <Field type="text" name="medication" className="form-control" />
                <ErrorMessage name="medication" component="small" className="text-danger" />
              </div>

              {/* Prescription Date */}
              <div className="col-md-6 mb-3">
                <label>Prescription Date</label>
                <Field type="date" name="prescriptionDate" className="form-control" />
                <ErrorMessage name="prescriptionDate" component="small" className="text-danger" />
              </div>

              {/* Status */}
              <div className="col-md-6 mb-3">
                <label>Status</label>
                <Field as="select" name="status" className="form-control">
                  <option value="">Select Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Field>
                <ErrorMessage name="status" component="small" className="text-danger" />
              </div>

              {/* Notes */}
              <div className="col-md-6 mb-3">
                <label>Notes</label>
                <Field as="textarea" name="notes" className="form-control" />
                <ErrorMessage name="notes" component="small" className="text-danger" />
              </div>

              <div className="col-12 text-end">
                <button type="submit" className="btn btn-success" disabled={loading}>
                  {loading ? "Submitting..." : "Add Prescription"}
                </button>
              </div>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default AddPrescription;
