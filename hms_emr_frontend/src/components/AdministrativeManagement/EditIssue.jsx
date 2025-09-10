import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const EditIssue = () => {
  const { patch,get } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const {id}=useParams()
  const [issue,setIssue]=useState([])

  useEffect(()=>{
   fetchIssue()

  },[])

  const fetchIssue=async()=>{
    try {
        const response=await get(`${endpoints.getIssueById}/${id}`)
        setIssue(response.data);
        
    } catch (error) {
        console.log("Error Fetching Issue",error)
        
    }
  }

  const initialValues = {
    issueName: issue.issueName || "",
    reportedBy: issue.reportedBy || "",
    description: issue.description || "",
    status: issue.status || "",
    priority: issue.priority || ""
  };

  const validationSchema = Yup.object().shape({
    issueName: Yup.string().required("Issue Name is required"),
    reportedBy: Yup.string().required("Reported By is required"),
    description: Yup.string().required("Description is required"),
    status: Yup.string().required("Status is required"),
    priority: Yup.string().required("Priority is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await patch(`${endpoints.updateIssue}/${id}`, values);

      const successMessage = response.message || "Issue Update successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();

      setTimeout(() => {
        navigate("/facilitymanagement");
      }, 1500);
    } catch (error) {
      const errorMessage = error.message || "Failed to Update issue";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Update Issue</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik initialValues={initialValues} enableReinitialize={true} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {() => (
            <Form>
              <div className="row">
                {/* Issue Name */}
                <div className="col-md-6 mb-3">
                  <label>Issue Name</label>
                  <Field type="text" name="issueName" className="form-control" />
                  <ErrorMessage name="issueName" component="small" className="text-danger" />
                </div>

                {/* Reported By */}
                <div className="col-md-6 mb-3">
                  <label>Reported By</label>
                  <Field type="text" name="reportedBy" className="form-control" />
                  <ErrorMessage name="reportedBy" component="small" className="text-danger" />
                </div>

                {/* Description */}
                <div className="col-md-6 mb-3">
                  <label>Description</label>
                  <Field as="textarea" name="description" className="form-control" />
                  <ErrorMessage name="description" component="small" className="text-danger" />
                </div>

                {/* Status Dropdown */}
                <div className="col-md-6 mb-3">
                  <label>Status</label>
                  <Field as="select" name="status" className="form-control">
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                  </Field>
                  <ErrorMessage name="status" component="small" className="text-danger" />
                </div>

                {/* Priority Dropdown */}
                <div className="col-md-6 mb-3">
                  <label>Priority</label>
                  <Field as="select" name="priority" className="form-control">
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </Field>
                  <ErrorMessage name="priority" component="small" className="text-danger" />
                </div>

                {/* Submit Button */}
                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Update Issue"}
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

export default  EditIssue;
