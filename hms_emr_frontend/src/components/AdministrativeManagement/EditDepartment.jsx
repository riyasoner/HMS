import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const EditDepartment = () => {
  const { get,patch} = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate=useNavigate()
     const { id } = useParams()
     const [department,setDepartment]=useState([])

    useEffect(() => {

        const fetchDepartment = async () => {
            try {

                const response = await get(`${endpoints.getDepartmentById}/${id}`);
                setDepartment(response.data)
                


            } catch (error) {
                console.log(error.message)

            }

        }
        fetchDepartment()

    }, [id])

 

 
  const initialValues = {
   name: department.name || "",
   description:department.description || ""
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Name  is required"),
    description: Yup.string().required("Description is required"),
   
  
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await patch(`${endpoints.updateDepartment}/${id}`, values);

      const successMessage = response.message || "Department Updated successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();

      setTimeout(()=>{
        navigate("/departmenthistory")
      },1500)
    } catch (error) {
      const errorMessage = error.message || "Failed to add Department";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Updated Department</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik initialValues={initialValues} enableReinitialize={true} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ values }) => (
            <Form>
              <div className="row">
                {[
                 
                  { name: "name", label: "Name" },
                  { name: "description", label: "Description" },
                 
                ].map(({ name, label, type = "text" }) => (
                  <div className="col-md-6 mb-3" key={name}>
                    <label>{label}</label>
                    <Field type={type} name={name} className="form-control" />
                    <ErrorMessage name={name} component="small" className="text-danger" />
                  </div>
                ))}

                

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Update Department"}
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

export default EditDepartment;
