import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import Select from "react-select";

const AddInventory = () => {
  const { post, get } = useApi();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [medications, setMedications] = useState([]);

  useEffect(() => {
    const fetchMedication = async () => {
      try {
        const response = await get("https://rxnav.nlm.nih.gov/REST/drugs.json?name=paracetamol");
        const conceptGroups = response?.drugGroup?.conceptGroup || [];

        const names = [];
        conceptGroups.forEach(group => {
          if (group.conceptProperties) {
            group.conceptProperties.forEach(item => {
              if (item.name) {
                names.push(item.name);
              }
            });
          }
        });

        const formattedOptions = names.map(name => ({
          value: name,
          label: name.length > 50 ? name.slice(0, 50) + "..." : name,
        }));

        setMedications(formattedOptions);
      } catch (error) {
        console.error("Error fetching medication", error);
      }
    };

    fetchMedication();
  }, []);

  const initialValues = {
    medicationName: "", // single value
    batchNumber: "",
    stockQuantity: "",
    expiryDate: "",
    status: "",
    reorderThreshold: "",
    unit: "",
  };

  const validationSchema = Yup.object().shape({
    medicationName: Yup.string().required("Medication is required"),
    batchNumber: Yup.string().required("Batch number is required"),
    stockQuantity: Yup.number().required("Stock quantity is required").positive("Must be positive"),
    expiryDate: Yup.date().required("Expiry date is required"),
    status: Yup.string().required("Status is required"),
    reorderThreshold: Yup.number().required("Reorder threshold is required").min(0),
    unit: Yup.string().required("Unit is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);

    const formBody = new URLSearchParams();
    for (const key in values) {
      formBody.append(key, values[key].toString().trim());
    }

    try {
      const response = await post(endpoints.add_inventory_item, formBody, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      const successMessage = response.message || "Inventory added successfully!";
      setMessage(successMessage);
      toast.success(successMessage);
      resetForm();
      setTimeout(() => {
        navigate(-1);
      }, 1500);
    } catch (error) {
      const errorMessage = error.message || "Failed to add inventory";
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Add Inventory</h2>

        {message && <div className="alert alert-info">{message}</div>}

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, values, isSubmitting }) => (
            <Form>
              <div className="mb-3">
                <label className="form-label">Medication Name</label>
                <Select
                  options={medications}
                  onChange={(selectedOption) =>
                    setFieldValue("medicationName", selectedOption ? selectedOption.value : "")
                  }
                  value={medications.find((opt) => opt.value === values.medicationName)}
                  isClearable
                />
                <ErrorMessage name="medicationName" component="div" className="text-danger" />
              </div>

              <div className="mb-3">
                <label className="form-label">Batch Number</label>
                <Field name="batchNumber" className="form-control" />
                <ErrorMessage name="batchNumber" component="div" className="text-danger" />
              </div>

              <div className="mb-3">
                <label className="form-label">Stock Quantity</label>
                <Field name="stockQuantity" type="number" className="form-control" />
                <ErrorMessage name="stockQuantity" component="div" className="text-danger" />
              </div>

              <div className="mb-3">
                <label className="form-label">Expiry Date</label>
                <Field name="expiryDate" type="date" className="form-control" />
                <ErrorMessage name="expiryDate" component="div" className="text-danger" />
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <Field as="select" name="status" className="form-select">
                  <option value="">Select status</option>
                  <option value="Available">Available</option>
                  <option value="Out of Stock">Out of Stock</option>
                </Field>
                <ErrorMessage name="status" component="div" className="text-danger" />
              </div>

              <div className="mb-3">
                <label className="form-label">Reorder Threshold</label>
                <Field name="reorderThreshold" type="number" className="form-control" />
                <ErrorMessage name="reorderThreshold" component="div" className="text-danger" />
              </div>

              <div className="mb-3">
                <label className="form-label">Unit</label>
                <Field name="unit" className="form-control" placeholder="e.g., tablet, ml, box" />
                <ErrorMessage name="unit" component="div" className="text-danger" />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || isSubmitting}
              >
                {loading ? "Submitting..." : "Add Inventory"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddInventory;
