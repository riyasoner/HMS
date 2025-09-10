import React, { useEffect, useState } from "react";
import endpoints from "../../api/endPoints";
import useApi from "../../hooks/useApi";
import ChangePasswordModal from "../DoctorStaffManagement/PasswordChangeModal";
import { toast } from "react-toastify";
import CustomLoader from "../Loader/Loader";

const ViewPatientProfile = ({ patientId }) => {
    const [formData, setFormData] = useState({
        id:"",
        fullName: "",
        dob: "",
        gender: "",
        contact: "",
        emergencyContact: "",
        adharNo: "",
        uniqueHealthId: "",
        disease: "",
        pastMedicalHistory: "",
        pastSurgicalHistory: "",
        socialHistory: "",
        allergies: "",
        medications: "",
        insuranceProvider: "",
        insuranceIdNumber: "",
        billingPreference: "",
        pharmacistName: "",
        currentMedications: "",
        preferredPharmacy: "",
    });
    const [isModal, setIsModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});
    const { get, patch } = useApi();

    useEffect(() => {
        const fetchPatientProfile = async () => {
            try {
                const response = await get(`${endpoints.getPatientProfile}`);
                let patientData = response.data;

                // Ensure dob is formatted correctly
                if (patientData.dob) {
                    patientData.dob = new Date(patientData.dob).toISOString().split("T")[0];
                }
    
                setFormData(patientData);
    
            } catch (err) {
                setError("Failed to fetch patient profile");
            } finally {
                setLoading(false);
            }
        };
        fetchPatientProfile();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        let newErrors = {};
        if (!formData.fullName) newErrors.fullName = "Full Name is required";
        if (!formData.dob) newErrors.dob = "Date of Birth is required";
        if (!formData.gender) newErrors.gender = "Gender is required";
        if (!formData.contact) newErrors.contact = "Contact is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            try {
                await patch(`${endpoints.updatePatientProfile}/${formData.id}`, formData);
                toast.success('Profile Updated Successfully!!!');
            }
            catch (err) {
                toast.error(err.message);
                console.error('err  :', err)
            }
        }
    };

    const handleCloseModal = (setFormValues, setErrors) => {
        setFormValues({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        })
        setErrors({})
        setIsModal(false)

    }

    if(loading) return <CustomLoader/>
    if (error) return <p className="text-danger">{error}</p>;

    return (<>
        <ChangePasswordModal show={isModal} handleClose={handleCloseModal} />
        <div className="container mt-4">
            <form onSubmit={handleSubmit}>
                {/* First Card - Patient Profile (Full width) */}
                <div className="card p-4 mb-4 shadow-lg">
                    <h3 className="text-primary mb-3">Patient Profile</h3>
                    <div className="row">
                        {/* Full Name & Date of Birth */}
                        <div className="col-md-6">
                            <label>Full Name<small className="text-danger">*</small></label>
                            <input type="text" className="form-control" name="fullName" value={formData.fullName} onChange={handleChange} />
                            {errors.fullName && <small className="text-danger">{errors.fullName}</small>}
                        </div>
                        <div className="col-md-6">
                            <label>Date of Birth<small className="text-danger">*</small></label>
                            <input type="date" max={new Date().toISOString().split("T")[0]} className="form-control" name="dob" value={formData.dob} onChange={handleChange} />
                            {errors.dob && <small className="text-danger">{errors.dob}</small>}
                        </div>

                        {/* Gender & Contact */}
                        <div className="col-md-6 mt-1">
                            <label>Gender<small className="text-danger">*</small></label>
                            <select className="form-control" name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                            {errors.gender && <small className="text-danger">{errors.gender}</small>}
                        </div>
                        <div className="col-md-6 mt-1">
                            <label>Contact<small className="text-danger">*</small></label>
                            <input type="text" className="form-control" name="contact" value={formData.contact} onChange={handleChange} />
                            {errors.contact && <small className="text-danger">{errors.contact}</small>}
                        </div>

                        {/* Emergency Contact & Aadhar No */}
                        <div className="col-md-6 mt-1">
                            <label>Emergency Contact</label>
                            <input type="text" className="form-control" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} />
                        </div>
                        <div className="col-md-6 mt-1">
                            <label>Aadhar No</label>
                            <input type="text" className="form-control" name="adharNo" value={formData.adharNo} onChange={handleChange} />
                        </div>

                        {/* Unique Health ID & Disease */}
                        <div className="col-md-6 mt-1">
                            <label>Unique Health ID</label>
                            <input type="text" className="form-control" name="uniqueHealthId" value={formData.uniqueHealthId} onChange={handleChange} />
                        </div>
                        <div className="col-md-6 mt-1">
                            <label>Disease</label>
                            <input type="text" className="form-control" name="disease" value={formData.disease} onChange={handleChange} />
                        </div>

                        {/* Past Medical History & Past Surgical History */}
                        <div className="col-md-6 mt-1">
                            <label>Past Medical History</label>
                            <textarea className="form-control" name="pastMedicalHistory" value={formData.pastMedicalHistory} onChange={handleChange} />
                        </div>
                        <div className="col-md-6 mt-1">
                            <label>Past Surgical History</label>
                            <textarea className="form-control" name="pastSurgicalHistory" value={formData.pastSurgicalHistory} onChange={handleChange} />
                        </div>

                        {/* Allergies */}
                        <div className="col-md-6 mt-1">
                            <label>Allergies</label>
                            <input type="text" className="form-control" name="allergies" value={formData.allergies} onChange={handleChange} />
                        </div>
                        <div className="col-md-6 mt-3">
                        <div className="card p-4 mb-4 shadow-lg">
                            <h4 className="text-primary">Insurance & Billing</h4>
                            <label>Insurance Provider</label>
                            <input type="text" className="form-control" name="insuranceProvider" value={formData.insuranceProvider} onChange={handleChange} />

                            <label>Insurance ID Number</label>
                            <input type="text" className="form-control" name="insuranceIdNumber" value={formData.insuranceIdNumber} onChange={handleChange} />

                            <label>Billing Preference</label>
                            <input type="text" className="form-control" name="billingPreference" value={formData.billingPreference} onChange={handleChange} />
                        </div>
                        
                    </div>


                        
                    </div>

                </div>

                {/* Second & Third Cards - 6 cols each */}
                {/* <div className="row"> */}
                    {/* Second Card - Insurance & Billing */}
                    {/* <div className="col-md-6">
                        <div className="card p-4 mb-4 shadow-lg">
                            <h4 className="text-primary">Insurance & Billing</h4>
                            <label>Insurance Provider</label>
                            <input type="text" className="form-control" name="insuranceProvider" value={formData.insuranceProvider} onChange={handleChange} />

                            <label>Insurance ID Number</label>
                            <input type="text" className="form-control" name="insuranceIdNumber" value={formData.insuranceIdNumber} onChange={handleChange} />

                            <label>Billing Preference</label>
                            <input type="text" className="form-control" name="billingPreference" value={formData.billingPreference} onChange={handleChange} />
                        </div>
                    </div> */}

                    {/* Third Card - Pharmacy Information */}
                    {/* <div className="col-md-6">
                        <div className="card p-4 mb-4 shadow-lg">
                            <h4 className="text-primary">Pharmacy Information</h4>
                            <label>Pharmacist Name</label>
                            <input type="text" className="form-control" name="pharmacistName" value={formData.pharmacistName} onChange={handleChange} />

                            <label>Current Medications</label>
                            <input type="text" className="form-control" name="currentMedications" value={formData.currentMedications} onChange={handleChange} />

                            <label>Preferred Pharmacy</label>
                            <input type="text" className="form-control" name="preferredPharmacy" value={formData.preferredPharmacy} onChange={handleChange} />
                        </div>
                    </div> */}
                {/* </div> */}

                {/* Submit Button */}
                <div className="d-flex justify-content-end gap-3">
                    {/* <div className="change-password">
                        <button onClick={() => setIsModal(true)} type="button" class="btn btn-primary">Change Password</button>
                    </div> */}
                    <div className="change-password">
                        <button type="submit" class="btn btn-success">Save</button>
                    </div>
                </div>
            </form>
        </div>
    </>
    );
};

export default ViewPatientProfile;
