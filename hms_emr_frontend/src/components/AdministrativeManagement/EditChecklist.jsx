import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const EditChecklist = () => {
    const { patch,get } = useApi();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate()
    const [checklist,setChecklist]=useState([])
    const{id}=useParams()

    useEffect(()=>{
        fetchChecklist()
    },[])

    const fetchChecklist=async()=>{
        try {
            const response=await get(`${endpoints.getChecklistById}/${id}`)
            setChecklist(response.data)
            
        } catch (error) {
            console.log("Error fetching Checklist",error)
            
        }
    }




   const initialValues = {
  taskName: checklist?.taskName || "",
  description: checklist?.description || "",
  category: checklist?.category || "",
  dueDate: checklist?.dueDate || "",
  assignedTo: checklist?.assignedTo || "",
  status: checklist?.status || "Pending",
  completedDate: checklist?.completedDate || "",
  priority: checklist?.priority || "",
  remarks: checklist?.remarks || "",
};


    const validationSchema = Yup.object().shape({
        taskName: Yup.string().required("Task Name is required"),
        description: Yup.string().required("Description is required"),
        category: Yup.string().required("Category is required"),
        dueDate: Yup.date().required("Due Date is required"),
        assignedTo: Yup.string().required("Assigned To is required"),

        completedDate: Yup.date()
            .nullable()
            .when("status", {
                is: "Completed",
                then: Yup.date().required("Completed Date is required when task is completed"),
            }),
        priority: Yup.string().required("Priority is required"),
        remarks: Yup.string().required("Remarks are required"),
    });


    const handleSubmit = async (values, { resetForm }) => {
        setLoading(true);
        try {
            const response = await patch(`${endpoints.updateChecklist}/${id}`, values);

            const successMessage = response.message || "Checklist Updated successfully!";
            setMessage(successMessage);
            toast.success(successMessage);
            resetForm();

            setTimeout(() => {
                navigate("/compliancetracking")
            }, 1500)
        } catch (error) {
            const errorMessage = error.message || "Failed to Update Checklist";
            setMessage(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container p-4">
            <div className="bg-white p-4 rounded-3">
                <h2 className="fw-bold mb-4">Update Checklist</h2>

                {message && <div className="alert alert-info">{message}</div>}

                <Formik initialValues={initialValues} enableReinitialize={true} validationSchema={validationSchema} onSubmit={handleSubmit}>
                    {({ values }) => (
                        <Form>
                            <div className="row">
                                {[
                                    { name: "taskName", label: "Task Name" },
                                    { name: "description", label: "Description" },
                                    { name: "category", label: "Category" },
                                    { name: "dueDate", label: "Due Date", type: "date" },
                                    { name: "assignedTo", label: "Assigned To" },
                                   
                                    { name: "completedDate", label: "Completed Date", type: "date" },
                                    { name: "remarks", label: "Remarks" },
                                ].map(({ name, label, type = "text" }) => (
                                    <div className="col-md-6 mb-3" key={name}>
                                        <label>{label}</label>
                                        <Field type={type} name={name} className="form-control" />
                                        <ErrorMessage name={name} component="small" className="text-danger" />
                                    </div>
                                ))}

                                {/* Dropdown for Priority */}
                                <div className="col-md-6 mb-3">
                                    <label>Priority</label>
                                    <Field as="select" name="priority" className="form-control">
                                        <option value="">Select Priority</option>
                                        <option value="High">High</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Low">Low</option>
                                    </Field>
                                    <ErrorMessage name="priority" component="small" className="text-danger" />
                                </div>

                                <div className="col-12 text-end">
                                    <button type="submit" className="btn btn-success" disabled={loading}>
                                        {loading ? "Submitting..." : "Update Checklist"}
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

export default EditChecklist;
