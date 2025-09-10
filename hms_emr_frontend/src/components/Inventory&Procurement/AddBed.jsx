import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const AddBed = () => {
  const { post } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // ------------ Formik -----------------
  const initialValues = {
    wardNo: "",
    roomId: "",
    bedNumber: "",
    status: "",
    ratePerDay:""
  };

  const validationSchema = Yup.object().shape({
    wardNo: Yup.string().required("Ward No is required"),
    roomId: Yup.string().required("Room ID is required"),
    bedNumber: Yup.string().required("Bed Number is required"),
    status: Yup.string().required("Status is required"),
    ratePerDay: Yup.number().required("Rate Per Day is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await post(endpoints.createBed, values);

      const successMessage =
        response.message || "Bed added successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();

      setTimeout(() => {
        navigate("/bedinventory");
      }, 1500);
    } catch (error) {
      const errorMessage = error.message || "Failed to add Bed";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  // -------------------------------------

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Add Bed</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form>
              <div className="row">
                {/* Ward No */}
                <div className="col-md-6 mb-3">
                  <label>Ward No</label>
                  <Field
                    type="text"
                    name="wardNo"
                    className="form-control"
                  />
                  <ErrorMessage
                    name="wardNo"
                    component="small"
                    className="text-danger"
                  />
                </div>

                {/* Room ID */}
                <div className="col-md-6 mb-3">
                  <label>Room ID</label>
                  <Field
                    type="text"
                    name="roomId"
                    className="form-control"
                  />
                  <ErrorMessage
                    name="roomId"
                    component="small"
                    className="text-danger"
                  />
                </div>

                {/* Bed Number */}
                <div className="col-md-6 mb-3">
                  <label>Bed Number</label>
                  <Field
                    type="text"
                    name="bedNumber"
                    className="form-control"
                  />
                  <ErrorMessage
                    name="bedNumber"
                    component="small"
                    className="text-danger"
                  />
                </div>
                 <div className="col-md-6 mb-3">
                  <label>Rate Per Day</label>
                  <Field
                    type="text"
                    name="ratePerDay"
                    className="form-control"
                  />
                  <ErrorMessage
                    name="ratePerDay"
                    component="small"
                    className="text-danger"
                  />
                </div>

                {/* Status */}
                <div className="col-md-6 mb-3">
                  <label>Status</label>
                  <Field
                    as="select"
                    name="status"
                    className="form-select"
                  >
                    <option value="">Select status</option>
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                     <option value="Cleaning">Cleaning</option>
                     <option value="Maintenance">Maintenance</option>
                     <option value="Reserved">Reserved</option>
                    
                  </Field>
                  <ErrorMessage
                    name="status"
                    component="small"
                    className="text-danger"
                  />
                </div>

                {/* Submit */}
                <div className="col-12 text-end">
                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Add Bed"}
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

export default AddBed;
