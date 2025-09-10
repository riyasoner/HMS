import { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import useApi from "../../hooks/useApi";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import endpoints from "../../api/endPoints";

const PatientVisitForm = () => {
    const { post, get } = useApi();
    const navigate = useNavigate();
    const isUserTypePatient = localStorage.getItem('userType') === 'patient';
    const { patientId } = useParams();
    const [formData, setFormData] = useState({
        patientId: patientId,
        doctorId:null,
        appointmentId: "",
        visitDate: "",
        visitType: "",
        symptoms: "",
        diagnosis: "",
        treatmentPlan: "",
        testsOrdered: [{ testName: "", testType: "", status: "pending" }],
        vitalSigns: {
            bloodPressure: "",
            heartRate: "",
            temperature: "",
            oxygenSaturation: "",
        },
        doctorNotes: "",
        prescriptionId: "",
    });
    const [appointmentsIds, setAppointmentsIds] = useState([]);
    const [prescriptionsIds, setPrescriptionsIds] = useState([]);
    const [errors, setErrors] = useState({});
    const fields = [
        { label: "Appointment ID", name: "appointmentId", type: appointmentsIds?.length ? 'select' : 'input' },
        { label: "Visit Date", name: "visitDate", type: "date" },
        { label: "Visit Type", name: "visitType" },
        { label: "Symptoms", name: "symptoms", type: "textarea" },
        { label: "Diagnosis", name: "diagnosis", type: "textarea" },
        { label: "Treatment Plan", name: "treatmentPlan", type: "textarea" },
        { label: "Doctor Notes", name: "doctorNotes", type: "textarea" },
        { label: "Blood Pressure", name: "bloodPressure", vital: true },
        { label: "Heart Rate", name: "heartRate", vital: true },
        { label: "Temperature", name: "temperature", vital: true },
        { label: "Oxygen Saturation", name: "oxygenSaturation", vital: true },
        { label: "Prescription ID", name: "prescriptionId", type: prescriptionsIds?.length ? 'select' : 'input' },
    ]


    useEffect(() => {
        if (patientId || isUserTypePatient) {
            fetchAppointsIds();
            fetchPrescriptionIds();
        }
    }, [patientId, isUserTypePatient])

    const fetchAppointsIds = async () => {
        try {
            let response;
            if (isUserTypePatient) {
                response = await get(`${endpoints.appointsIds}`);
            }
            else {
                response = await get(`${endpoints.appointsIds}?patientId=${patientId}`);
            }
            setAppointmentsIds(response.data || [])
        }
        catch (err) {
            console.error('error----:', err)
        }

    }

    const fetchPrescriptionIds = async () => {
        try {
            let response;
            if (isUserTypePatient) {
                response = await get(`${endpoints.prescriptionsIds}`)
            }
            else {
                response = await get(`${endpoints.prescriptionsIds}?patientId=${patientId}`)
            }
            setPrescriptionsIds(response.data || [])
        }
        catch (err) {
            console.error('error----:', err)
        }

    }


    const handleValidation = (field, value, isVital = false) => {
        let errorMessage = "";

        if (!value.trim()) {
            errorMessage = `${field} is required`;
        }

        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: errorMessage,
        }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // Validate input on change
        handleValidation(name, value);
    };

    const handleVitalChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            vitalSigns: { ...formData.vitalSigns, [name]: value },
        });

        // Validate vital signs
        handleValidation(name, value, true);
    };

    const handleTestChange = (index, field, value) => {
        const updatedTests = [...formData.testsOrdered];
        updatedTests[index][field] = value;
        setFormData({ ...formData, testsOrdered: updatedTests });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};
        Object.entries(formData).forEach(([key, value]) => {
            if (typeof value === "string" && !value.trim()) {
                newErrors[key] = `${key} is required`;
            }
        });

        Object.entries(formData.vitalSigns).forEach(([key, value]) => {
            if (!value.trim()) {
                newErrors[key] = `${key} is required`;
            }
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            try {
                const response = await post(`${endpoints.addVisitByDoctor}`, formData);
                if(response.status){
                    toast.success(response.message);

                }

                navigate(`/doctor/patient-history/${patientId}`);
            } catch (err) {
                toast.error(err?.message);
            }
        }
    };

    const addTestOrder = () => {
        const isValid = formData.testsOrdered.every(
            (test) => test.testName.trim() !== "" && test.testType.trim() !== ""
        );

        if (!isValid) {
            toast.error("Please fill all test details before adding a new one!");
            return;
        }

        setFormData({
            ...formData,
            testsOrdered: [...formData.testsOrdered, { testName: "", testType: "", status: "pending" }],
        });
    };

    const handleNavigationPreviousPage = (e) => {
        e.preventDefault();
        navigate(-1)
    }



    return (
        <div className="container p-4">
            <div className="bg-white p-4 rounded-3 patient-visit-form">
                <div className="row w-100">
                    <div className="col-md-10">
                        <h2 className="fw-bold fs-5">Add Visit</h2>
                        <small className="text-muted">Home / Add Visit</small>
                    </div>
                    <div className="col-md-2 text-end">
                        <button onClick={handleNavigationPreviousPage} className="btn btn-outline-dark w-100 border">
                            <IoArrowBack /> Back
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="row">
                        {fields?.map(({ label, name, type, vital }, idx) => (
                            <div className="col-lg-4 col-md-6 mt-2" key={idx}>
                                <label>
                                    {label} <span style={{ color: "red" }}>*</span>
                                </label>
                                {type === "textarea" ? (
                                    <textarea
                                        name={name}
                                        className={`form-control ${errors[name] ? "is-invalid" : ""}`}
                                        placeholder={`Enter ${label}`}
                                        value={formData[name]}
                                        onChange={handleChange}
                                    ></textarea>
                                ) : type === "select" && name === "appointmentId" ? (
                                    <select
                                        name={name}
                                        className={`form-control ${errors[name] ? "is-invalid" : ""}`}
                                        value={formData[name]}
                                        onChange={handleChange}
                                    >

                                        <option value="">Select Appointment ID</option>
                                        {appointmentsIds.map((appointment) => (
                                            <option key={appointment.id} value={appointment.id}>
                                                {appointment.id}
                                            </option>
                                        ))}
                                    </select>
                                ) : type === "select" && name === "prescriptionId" ? (
                                    <select
                                        name={name}
                                        className={`form-control ${errors[name] ? "is-invalid" : ""}`}
                                        value={formData[name]}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Prescription ID</option>
                                        {prescriptionsIds.map((prescription) => (
                                            <option key={prescription.id} value={prescription.id}>
                                                {prescription.id}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type={type || "text"}
                                        name={name}
                                        className={`form-control ${errors[name] ? "is-invalid" : ""}`}
                                        placeholder={`Enter ${label}`}
                                        value={vital ? formData.vitalSigns[name] : formData[name]}
                                        onChange={vital ? handleVitalChange : handleChange}
                                    />
                                )}
                                {errors[name] && <div className="text-danger error-message">{errors[name]}</div>}
                            </div>
                        ))}

                    </div>

                    <div className="row mt-2">
                        {formData.testsOrdered.map((test, index) => (
                            <div key={index} className="row mb-2">
                                <div className="col-md-4">
                                    <label>Test Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Test Name"
                                        value={test.testName}
                                        onChange={(e) => handleTestChange(index, "testName", e.target.value)}
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label>Test Type</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Test Type"
                                        value={test.testType}
                                        onChange={(e) => handleTestChange(index, "testType", e.target.value)}
                                    />
                                </div>
                                <div className="col-md-3">
                                    <label>Status</label>
                                    <input type="text" className="form-control" value={test.status} readOnly />
                                </div>
                                <div className="col-md-1 d-flex align-items-end">
                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={() => {
                                            const updatedTests = [...formData.testsOrdered];
                                            updatedTests.splice(index, 1);
                                            setFormData({ ...formData, testsOrdered: updatedTests });
                                        }}
                                    >
                                        X
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-3 d-flex gap-2 justify-content-end">
                        <button className="btn btn-primary me-2" type="button" onClick={addTestOrder}>
                            + Add Test
                        </button>
                        <button type="submit" className="btn btn-success me-2">
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PatientVisitForm;
