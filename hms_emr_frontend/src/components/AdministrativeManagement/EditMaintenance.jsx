import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const EditMaintenance = () => {
  const { get, patch } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [maintenance, setMaintenance] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchMaintenanceTask();
  }, []);

  const fetchMaintenanceTask = async () => {
    try {
      const response = await get(`${endpoints.getMaintananceTaskById}/${id}`);
      setMaintenance(response.data);
    } catch (error) {
      console.log("Error fetching Maintenance");
    }
  };

  const validationSchema = Yup.object().shape({
    taskName: Yup.string().required("Task Name is required"),
    maintenanceCost: Yup.number()
      .typeError("Maintenance Cost must be a number")
      .required("Maintenance Cost is required"),
    scheduledDate: Yup.string().required("Scheduled Date is required"),
    assignedTo: Yup.string().required("Assigned To is required"),
    status: Yup.string().required("Status is required")
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await patch(`${endpoints.updateMaintenanceTask}/${id}`, values);
      const successMessage = response.message || "Maintenance task updated successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();

      setTimeout(() => {
        navigate("/facilitymanagement");
      }, 1500);
    } catch (error) {
      const errorMessage = error.message || "Failed to update maintenance task";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Edit Maintenance Task</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik
          enableReinitialize={true}
          initialValues={{
            taskName: maintenance.taskName || "",
            scheduledDate: maintenance.scheduledDate || "",
            assignedTo: maintenance.assignedTo || "",
            maintenanceCost: maintenance.maintenanceCost || "",
            status: maintenance.status || "Pending"
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values }) => (
            <Form>
              <div className="row">
                {/* Task Name */}
                <div className="col-md-6 mb-3">
                  <label>Task Name</label>
                  <Field type="text" name="taskName" className="form-control" />
                  <ErrorMessage name="taskName" component="small" className="text-danger" />
                </div>

                {/* Scheduled Date */}
                <div className="col-md-6 mb-3">
                  <label>Scheduled Date</label>
                  <Field type="date" name="scheduledDate" className="form-control" />
                  <ErrorMessage name="scheduledDate" component="small" className="text-danger" />
                </div>

                {/* Assigned To */}
                <div className="col-md-6 mb-3">
                  <label>Assigned To</label>
                  <Field type="text" name="assignedTo" className="form-control" />
                  <ErrorMessage name="assignedTo" component="small" className="text-danger" />
                </div>

                {/* Maintenance Cost */}
                <div className="col-md-6 mb-3">
                  <label>Maintenance Cost</label>
                  <Field type="number" name="maintenanceCost" className="form-control" />
                  <ErrorMessage name="maintenanceCost" component="small" className="text-danger" />
                </div>

                {/* Status */}
                <div className="col-md-6 mb-3">
                  <label>Status</label>
                  <Field as="select" name="status" className="form-control">
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </Field>
                  <ErrorMessage name="status" component="small" className="text-danger" />
                </div>

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Update Maintenance"}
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

export default EditMaintenance;
