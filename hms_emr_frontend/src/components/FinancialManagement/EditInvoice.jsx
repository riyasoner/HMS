import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useParams } from "react-router-dom";

const EditInvoice = () => {
    const { patch, get } = useApi();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const [patient, setPatient] = useState([]);
    const [doctor, setDoctor] = useState([]);
    const [invoice, setInvoice] = useState([])
    const { id } = useParams()

    useEffect(() => {

        const fetchInvoice = async () => {
            try {

                const response = await get(`${endpoints.getInvoiceById}/${id}`);
                setInvoice(response.data)


            } catch (error) {
                toast.error(error.message)

            }

        }
        fetchInvoice()

    }, [id])

    useEffect(() => {
        const fetchPatient = async () => {
            try {
                const response = await get(endpoints.getAllPatients);
                setPatient(response.data);
            } catch (error) {
                toast.error(error.message);
            }
        };
        fetchPatient();
    }, []);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const response = await get(endpoints.getAllDoctors);
                setDoctor(response.data);
            } catch (error) {
                toast.error(error.message);
            }
        };
        fetchDoctor();
    }, []);

    const initialValues = {
        invoiceId: invoice.invoiceId || "",
        patientId: invoice.patientId || "",
        doctorId: invoice.doctorId || "",
        dateIssued: invoice.dateIssued ? invoice.dateIssued.split("T")[0] : "",
        status: invoice.status || "",
        amount: invoice.amount || "",
    };

    const validationSchema = Yup.object().shape({
        invoiceId: Yup.string().required("Invoice ID is required"),
        patientId: Yup.string().required("Patient is required"),
        doctorId: Yup.string().required("Doctor is required"),
        dateIssued: Yup.date().required("Date Issued is required"),
        status: Yup.string()
            .oneOf(["Pending", "Approved", "Rejected"], "Invalid status")
            .required("Status is required"),
        amount: Yup.number()
            .typeError("Amount must be a number")
            .required("Amount is required"),
    });

    const handleSubmit = async (values, { resetForm }) => {
        setLoading(true);
        try {
            const response = await patch(`${endpoints.updateInvoiceHistory}/${id}`, values);
            const successMessage = response.message || "Invoice update  successfully!";
            setMessage(successMessage);
            toast.success(successMessage);
            resetForm();
            setTimeout(() => {
                navigate("/invoicehistory");
            }, 1500);
        } catch (error) {
            const errorMessage = error.message || "Failed to add invoice";
            setMessage(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container p-4">
            <div className="bg-white p-4 rounded-3">
                <h2 className="fw-bold mb-4">Update Invoice</h2>

                {message && <div className="alert alert-info">{message}</div>}

                <Formik initialValues={initialValues} enableReinitialize={true} validationSchema={validationSchema} onSubmit={handleSubmit}>
                    <Form>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label>Invoice ID</label>
                                <Field name="invoiceId" className="form-control" />
                                <ErrorMessage name="invoiceId" component="small" className="text-danger" />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Patient</label>
                                <Field as="select" name="patientId" className="form-control">
                                    <option value="">Select Patient</option>
                                    {patient.map((p) => (
                                        <option key={p.id} value={p.id}>
                                            {p.fullName}
                                        </option>
                                    ))}
                                </Field>
                                <ErrorMessage name="patientId" component="small" className="text-danger" />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Doctor</label>
                                <Field as="select" name="doctorId" className="form-control">
                                    <option value="">Select Doctor</option>
                                    {doctor.map((d) => (
                                        <option key={d.id} value={d.id}>
                                            {d.fullName}
                                        </option>
                                    ))}
                                </Field>
                                <ErrorMessage name="doctorId" component="small" className="text-danger" />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Date Issued</label>
                                <Field type="date" name="dateIssued" className="form-control" />
                                <ErrorMessage name="dateIssued" component="small" className="text-danger" />
                            </div>


                            <div className="col-md-6 mb-3">
                                <label>Status</label>
                                <Field as="select" name="status" className="form-control">
                                    <option value="">Select Status</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Approved">Approved</option>
                                    <option value="Rejected">Rejected</option>
                                </Field>
                                <ErrorMessage name="status" component="small" className="text-danger" />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label>Amount</label>
                                <Field name="amount" className="form-control" />
                                <ErrorMessage name="amount" component="small" className="text-danger" />
                            </div>

                            <div className="col-12 text-end">
                                <button type="submit" className="btn btn-success" disabled={loading}>
                                    {loading ? "Submitting..." : "Update Invoice"}
                                </button>
                            </div>
                        </div>
                    </Form>
                </Formik>
            </div>
        </div>
    );
};

export default EditInvoice;
