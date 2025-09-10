import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";


const EditBill = () => {
  const { get, patch } = useApi();
  const [patientList, setPatientList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [bill,setBill]=useState({})
  const {id}=useParams()


  useEffect(() => {

    fetchPatients();
    fetchBillById()
  }, []);
  
   const fetchBillById= async () => {
    try {
      const response = await get(`${endpoints.getBillById}/${id}`);
      setBill(response.data || []);
    } catch (error) {
      console.error("Error fetching Bills");
    }
  };
  const fetchPatients = async () => {
    try {
      const response = await get(endpoints.getAllPatients);
      setPatientList(response.data || []);
    } catch (error) {
      console.error("Error fetching patients");
    }
  };

const initialValues = {
  patientId: bill?.patientId || "",
  taxPercent: bill?.taxPercent || "",
  discount: bill?.discount || "",
  services: bill?.services?.length
    ? bill.services.map((item) => ({
        serviceName: item.serviceName || "",
        qty: item.qty || 1,
        rate: item.rate || 0,
      }))
    : [{ serviceName: "", qty: 1, rate: 0 }],
};


  const validationSchema = Yup.object().shape({
    patientId: Yup.string().required("Please select a patient"),
    taxPercent: Yup.number().min(0).required("Tax is required"),
    discount: Yup.number().min(0).required("Discount is required"),
    services: Yup.array().of(
      Yup.object().shape({
        serviceName: Yup.string().required("Service name is required"),
        qty: Yup.number().min(1).required("Qty is required"),
        rate: Yup.number().min(0).required("Rate is required"),
      })
    ),
  });

  const calculateTotal = (services, taxPercent, discount) => {
    const subTotal = services.reduce((sum, item) => sum + item.qty * item.rate, 0);
    const tax = (subTotal * taxPercent) / 100;
    const total = subTotal + tax - discount;
    return total >= 0 ? total : 0;
  };

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    const totalAmount = calculateTotal(values.services, values.taxPercent, values.discount);

    const payload = {
      ...values,
      totalAmount,
    };

    try {
      const response = await patch(`${endpoints.updateBillById}/${id}`, payload);
      toast.success(response.message || "Billing Update successfully!");
      resetForm();
      setTimeout(() => {
        navigate(-1);
      }, 1500);
    } catch (error) {
      toast.error(error.message || "Failed to update billing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="col-6 col-sm-2 text-md-end mb-3">
        {/* <button className="btn btn-outline-dark" onClick={() => navigate(-1)}>
          <i className="fa-solid fa-arrow-left"></i> Back
        </button> */}
      </div>

      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Edit Billing</h2>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ values }) => (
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

                {/* Tax & Discount */}
                <div className="col-md-3 mb-3">
                  <label>Tax (%)</label>
                  <Field type="number" name="taxPercent" className="form-control" />
                  <ErrorMessage name="taxPercent" component="small" className="text-danger" />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Discount (₹)</label>
                  <Field type="number" name="discount" className="form-control" />
                  <ErrorMessage name="discount" component="small" className="text-danger" />
                </div>

                {/* Services */}
                <div className="col-12 mb-3">
                  <label className="fw-bold">Services</label>
                  <FieldArray name="services">
                    {({ push, remove }) => (
                      <>
                        {values.services.map((service, index) => (
                          <div className="row mb-2" key={index}>
                            <div className="col-md-4">
                              <Field
                                name={`services[${index}].serviceName`}
                                placeholder="Service Name"
                                className="form-control"
                              />
                            </div>
                            <div className="col-md-2">
                              <Field
                                type="number"
                                name={`services[${index}].qty`}
                                placeholder="Qty"
                                className="form-control"
                              />
                            </div>
                            <div className="col-md-2">
                              <Field
                                type="number"
                                name={`services[${index}].rate`}
                                placeholder="Rate"
                                className="form-control"
                              />
                            </div>
                            <div className="col-md-2">
                              <button type="button" className="btn btn-danger" onClick={() => remove(index)}>
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => push({ serviceName: "", qty: 1, rate: 0 })}
                        >
                          + Add Service
                        </button>
                      </>
                    )}
                  </FieldArray>
                </div>

                {/* Total Calculation Display */}
                <div className="col-md-6 mb-3">
                  <label className="fw-bold">Total Amount</label>
                  <div className="form-control bg-light">
                    ₹ {calculateTotal(values.services, values.taxPercent, values.discount).toFixed(2)}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? "Submitting..." : "Edit Billing"}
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

export default EditBill;
