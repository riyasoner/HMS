import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const EditAssignBed = () => {
  const { patch, get } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  const [bed, setBed] = useState(null);

  useEffect(() => {
    fetchBed();
  }, []);

  const fetchBed = async () => {
    try {
      const response = await get(`${endpoints.getAssignmentById}/${id}`);
      setBed(response.data);
    } catch (error) {
      console.log("Error fetching bed:", error);
    }
  };

  const validationSchema = Yup.object().shape({
    ward: Yup.string().required("Ward is required"),
    roomNumber: Yup.string().required("Room Number is required"),
    bedNumber: Yup.number().required("Bed Number is required"),
    status: Yup.string().required("Status is required"),
    type: Yup.string().required("Type is required"),
    patientId: Yup.number().required("Patient ID is required"),
    assignedDate: Yup.date().required("Assigned Date is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await patch(`${endpoints.updateAssignment}/${id}`, values);
      const successMessage = response.message || "Bed updated successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();

      setTimeout(() => {
        navigate("/assignbed");
      }, 1500);
    } catch (error) {
      const errorMessage = error.message || "Failed to update bed";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!bed) return <div className="container p-4">Loading bed details...</div>;

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Update Assigned Bed</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik
          initialValues={{
            ward: bed.ward || "",
            roomNumber: bed.roomNumber || "",
            bedNumber: bed.bedNumber || "",
            status: bed.status || "",
            type: bed.type || "",
            patientId: bed.patientId || "",
            assignedDate: bed.assignedDate?.split("T")[0] || "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {() => (
            <Form>
              <div className="row">
                {/* Ward */}
                <div className="col-md-6 mb-3">
                  <label>Ward</label>
                  <Field type="text" name="ward" className="form-control" />
                  <ErrorMessage name="ward" component="small" className="text-danger" />
                </div>

                {/* Room Number */}
                <div className="col-md-6 mb-3">
                  <label>Room Number</label>
                  <Field type="text" name="roomNumber" className="form-control" />
                  <ErrorMessage name="roomNumber" component="small" className="text-danger" />
                </div>

                {/* Bed Number */}
                <div className="col-md-6 mb-3">
                  <label>Bed Number</label>
                  <Field type="number" name="bedNumber" className="form-control" />
                  <ErrorMessage name="bedNumber" component="small" className="text-danger" />
                </div>

                {/* Status */}
                <div className="col-md-6 mb-3">
                  <label>Status</label>
                  <Field as="select" name="status" className="form-select">
                    <option value="">Select status</option>
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Reserved">Reserved</option>
                  </Field>
                  <ErrorMessage name="status" component="small" className="text-danger" />
                </div>

                {/* Type */}
                <div className="col-md-6 mb-3">
                  <label>Type</label>
                  <Field as="select" name="type" className="form-select">
                    <option value="">Select type</option>
                    <option value="General">General</option>
                    <option value="Semi-Private">Semi-Private</option>
                    <option value="Private">Private</option>
                    <option value="ICU">ICU</option>
                  </Field>
                  <ErrorMessage name="type" component="small" className="text-danger" />
                </div>

                {/* Patient ID */}
                <div className="col-md-6 mb-3">
                  <label>Patient ID</label>
                  <Field type="number" name="patientId" className="form-control" />
                  <ErrorMessage name="patientId" component="small" className="text-danger" />
                </div>

                {/* Assigned Date */}
                <div className="col-md-6 mb-3">
                  <label>Assigned Date</label>
                  <Field type="date" name="assignedDate" className="form-control" />
                  <ErrorMessage name="assignedDate" component="small" className="text-danger" />
                </div>

                {/* Submit */}
                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Update Assigned Bed"}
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

export default EditAssignBed;
