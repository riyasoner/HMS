import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const CreateNotification = () => {
  const { post } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const initialValues = {
    notificationType: "",
    recipientName: "",
    recipientEmail: "",
    message: ""
  };

  const validationSchema = Yup.object().shape({
    notificationType: Yup.string().required("Notification Type is required"),
    recipientName: Yup.string().required("Recipient Name is required"),
    recipientEmail: Yup.string().email("Invalid email").required("Email is required"),
    message: Yup.string().required("Message is required")
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await post(endpoints.createNotification, values);
      const successMessage = response.message || "Notification added successfully!";
      toast.success(successMessage);
      setMessage(successMessage);
      resetForm();

      setTimeout(() => {
        navigate("/patientcommunication");
      }, 1500);
    } catch (error) {
      const errorMessage = error.message || "Failed to add Notification";
      toast.error(errorMessage);
      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Add Notification</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ values }) => (
            <Form>
              <div className="row">
                {[
                  { name: "notificationType", label: "Notification Type" },
                  { name: "recipientName", label: "Recipient Name" },
                  { name: "recipientEmail", label: "Recipient Email", type: "email" },
                  { name: "message", label: "Message", type: "textarea" }
                ].map(({ name, label, type = "text" }) => (
                  <div className="col-md-6 mb-3" key={name}>
                    <label>{label}</label>
                    {type === "textarea" ? (
                      <Field as="textarea" name={name} className="form-control" rows={4} />
                    ) : (
                      <Field type={type} name={name} className="form-control" />
                    )}
                    <ErrorMessage name={name} component="small" className="text-danger" />
                  </div>
                ))}

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Add Notification"}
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

export default CreateNotification;
