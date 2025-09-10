import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomLoader from "../../components/Loader/Loader";

const TestResult = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { get, post, patch } = useApi();

    const [loading, setLoading] = useState(false);
    const [test, setTest] = useState({});
    const [existingFile, setExistingFile] = useState(null);  // ✅ Store existing file URL

    const [formData, setFormData] = useState({
        resultDate: "",
        resultDescription: "",
        resultFile: null,
        parameters: [{ parameter: "", value: "", referenceRange: "", flag: "" }],
    });

    // ✅ Fetch test details
    const fetchTestDetails = async () => {
        setLoading(true);
        try {
            const response = await get(`${endpoints.getTestById}/${id}`);
            if (response.status) {
                setTest(response.data);
                const formattedDate = response.data.resultDate
                ? new Date(response.data.resultDate).toISOString().split("T")[0]
                : "";
        
                setFormData({
                    resultDate: formattedDate,   // Proper date format
                    resultDescription: response.data.resultDescription || "",
                    parameters: response.data.parameters?.length > 0
                        ? response.data.parameters
                        : [{ parameter: "", value: "", referenceRange: "", flag: "" }],
                    resultFile: null,  // Files can't be pre-filled, show link instead
                });
                if (response.data.resultFile) {
                    setExistingFile(response.data.resultFile);
                }

            } else {
                console.error(response.message || "Failed to load test details");
            }
        } catch (error) {
            console.error("Error fetching test details:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTestDetails();
    }, [id]);

    // ✅ Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // ✅ Handle file upload
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData((prev) => ({
            ...prev,
            resultFile: file,
        }));
    };

    // ✅ Handle parameter change
    const handleParameterChange = (index, e) => {
        const { name, value } = e.target;
        const newParameters = [...formData.parameters];
        newParameters[index][name] = value;
        setFormData((prev) => ({
            ...prev,
            parameters: newParameters,
        }));
    };

    // ✅ Add new parameter field
    const addParameter = () => {
        setFormData((prev) => ({
            ...prev,
            parameters: [...prev.parameters, { parameter: "", value: "", referenceRange: "", flag: "" }],
        }));
    };

    // ✅ Remove parameter field
    const removeParameter = (index) => {
        const newParameters = [...formData.parameters];
        newParameters.splice(index, 1);
        setFormData((prev) => ({
            ...prev,
            parameters: newParameters,
        }));
    };

    // ✅ Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.resultDescription ) {
            toast.error("Please fill all fields.");
            return;
        }

        const formDataObj = new FormData();
        formDataObj.append("resultDescription", formData.resultDescription);
        if (formData.resultFile) {
            formDataObj.append("resultFile", formData.resultFile);
        }
        formDataObj.append("parameters", JSON.stringify(formData.parameters));
        formDataObj.append("resultDate", formData.resultDate);

        try {
            setLoading(true);
            const response = await patch(`${endpoints.updateTest}/${id}`, formDataObj);

            if (response.status) {
                toast.success("Test result added successfully!");
                navigate("/testrequests");
            } else {
                toast.error(response.message || "Failed to save test result.");
            }
        } catch (error) {
            console.error("Error saving test result:", error);
            toast.error("Server error while saving test result.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <ToastContainer />
            <div className="container p-4">
                <div className="bg-white p-4 rounded-3">
                    <h2 className="fw-bold">Add Test Result</h2>
                    <nav>
                        <small className="text-muted">Home / Laboratory / Test Result</small>
                    </nav>

                    {loading ? (
                        <div className="text-center my-4"><CustomLoader /></div>
                    ) : (
                        <form onSubmit={handleSubmit} className="mt-4">
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold"> Test  Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={test.testName || ""}
                                        readOnly
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">Test Request Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={test.testDate ? new Date(test.testDate).toISOString().split("T")[0] : ""}
                                        readOnly
                                    />
                                </div>
                            </div>
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">Result Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        name="resultDate"
                                        value={formData.resultDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">Upload Result File</label>
                                    <input
                                        type="file"
                                        className="form-control"
                                        onChange={handleFileChange}
                                    />
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">Result Description</label>
                                <textarea
                                    className="form-control"
                                    name="resultDescription"
                                    value={formData.resultDescription}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Enter result description"
                                    required
                                />
                            </div>

                            <hr />

                            <h4 className="fw-bold">Test Parameters</h4>

                            {Array.isArray(formData.parameters) && formData.parameters.length > 0 ? (
                                formData.parameters.map((param, index) => (
                                    <div className="row mb-3" key={index}>
                                        {/* ✅ Parameter Field */}
                                        <div className="col-md-3">
                                            <label className="form-label">Parameter</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="parameter"
                                                value={param.parameter || ""}
                                                onChange={(e) => handleParameterChange(index, e)}
                                                placeholder="Parameter name"
                                                required
                                            />
                                        </div>

                                        {/* ✅ Value Field */}
                                        <div className="col-md-3">
                                            <label className="form-label">Value</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="value"
                                                value={param.value || ""}
                                                onChange={(e) => handleParameterChange(index, e)}
                                                placeholder="Value"
                                                required
                                            />
                                        </div>

                                        {/* ✅ Reference Range Field */}
                                        <div className="col-md-3">
                                            <label className="form-label">Reference Range</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="referenceRange"
                                                value={param.referenceRange || ""}
                                                onChange={(e) => handleParameterChange(index, e)}
                                                placeholder="Reference Range"
                                                required
                                            />
                                        </div>

                                        {/* ✅ Flag Field */}
                                        <div className="col-md-2">
                                            <label className="form-label">Flag</label>
                                            <select
                                                className="form-control"
                                                name="flag"
                                                value={param.flag || ""}
                                                onChange={(e) => handleParameterChange(index, e)}
                                                required
                                            >
                                                <option value="">Select</option>
                                                <option value="Normal">Normal</option>
                                                <option value="Abnormal">Abnormal</option>
                                                <option value="Critical">Critical</option>
                                            </select>
                                        </div>

                                        {/* ✅ Remove Button */}
                                        <div className="col-md-1 d-flex align-items-end">
                                            <button
                                                type="button"
                                                className="btn btn-danger"
                                                onClick={() => removeParameter(index)}
                                                disabled={formData.parameters.length === 1}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-muted">No parameters available</div>
                            )}

                            <button type="button" className="btn btn-primary" onClick={addParameter}>
                                + Add Parameter
                            </button>

                            <div className="d-flex justify-content-end mt-4">
                                <button type="submit" className="btn btn-success fw-bold me-2">
                                    Save Result
                                </button>
                                <button type="button" className="btn btn-secondary fw-bold" onClick={() => navigate(-1)}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </>
    );
};

export default TestResult;
