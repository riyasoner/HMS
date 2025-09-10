import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const AddBilling = () => {
  const { get, post } = useApi();
  const [patientList, setPatientList] = useState([]);
  const [prescriptionList, setPrescriptionList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
    fetchPrescriptions();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await get(endpoints.getAllPatients);
      setPatientList(response.data || []);
    } catch (error) {
      console.error("Error fetching patients");
    }
  };

  const fetchPrescriptions = async () => {
    try {
      const response = await get(endpoints.getAllPrescription);
      setPrescriptionList(response.data || []);
    } catch (error) {
      console.error("Error fetching prescriptions");
    }
  };

  const initialValues = {
    patientId: "",
    prescriptionId: "",
    totalAmount: "",
    paymentStatus: "",
    billingDate: "",
  };

  const validationSchema = Yup.object().shape({
    patientId: Yup.string().required("Please select a patient"),
    prescriptionId: Yup.string().required("Please select a prescription"),
    totalAmount: Yup.number().required("Total amount is required"),
    paymentStatus: Yup.string().required("Please select payment status"),
    billingDate: Yup.date().required("Billing date is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    const formBody = new URLSearchParams();
    for (const key in values) {
      formBody.append(key, values[key].toString().trim());
    }

    try {
      const response = await post(endpoints.addBilling, formBody, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      toast.success(response.message || "Billing added successfully!");
      resetForm();
      setTimeout(() => {
        navigate(-1);
      }, 1500);
    } catch (error) {
      toast.error(error.message || "Failed to add billing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
       {/* <div className="col-6 col-sm-2 text-md-end">
            <button className="btn btn-outline-dark" onClick={() => navigate(-1)}><i className="fa-solid fa-arrow-left"></i> Back</button>
          </div> */}
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Add Billing</h2>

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
                    <option key={patient.id} value={patient.id}>
                      {patient.fullName}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="patientId" component="small" className="text-danger" />
              </div>

              {/* Prescription Dropdown */}
              <div className="col-md-6 mb-3">
                <label>Prescription</label>
                <Field as="select" name="prescriptionId" className="form-control">
                  <option value="">Select Prescription</option>
                  {prescriptionList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.medication}
                    </option>
                  ))}
                </Field>
                <ErrorMessage name="prescriptionId" component="small" className="text-danger" />
              </div>

              {/* Total Amount */}
              <div className="col-md-6 mb-3">
                <label>Total Amount</label>
                <Field type="number" name="totalAmount" className="form-control" />
                <ErrorMessage name="totalAmount" component="small" className="text-danger" />
              </div>

              {/* Payment Status */}
              <div className="col-md-6 mb-3">
                <label>Payment Status</label>
                <Field as="select" name="paymentStatus" className="form-control">
                  <option value="">Select Status</option>
                  <option value="paid">Paid</option>
                  <option value="unpaid">Unpaid</option>
                </Field>
                <ErrorMessage name="paymentStatus" component="small" className="text-danger" />
              </div>

              {/* Billing Date */}
              <div className="col-md-6 mb-3">
                <label>Billing Date</label>
                <Field type="date" name="billingDate" className="form-control" />
                <ErrorMessage name="billingDate" component="small" className="text-danger" />
              </div>

              {/* Submit Button */}
              <div className="col-12 text-end">
                <button type="submit" className="btn btn-success" disabled={loading}>
                  {loading ? "Submitting..." : "Add Billing"}
                </button>
              </div>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default AddBilling;
