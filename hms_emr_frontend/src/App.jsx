import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import './index.css'
import "react-toastify/dist/ReactToastify.css";
import { useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "./layout/Navbar";
import Sidebar from "./layout/Sidebar";
import Login from "./authtication/Login";
import Dashbord from "./components/dashbord/Dashbord";
import RegestratioAddnewpatient from "./components/patientmanagement/RegestratioAddnewpatient";
import PatientProfiles from "./components/patientmanagement/PatientProfiles";
import ScheduleAppointment from "./components/patientmanagement/ScheduleAppointment ";
import BillingPayments from "./components/patientmanagement/BillingPayments";
import DoctorProfiles from "./components/DoctorStaffManagement/DoctorProfiles";
import Emr from "./components/ClinicalManagement/Emr";
import Outpatient from "./components/ClinicalManagement/Outpatient";
import TestRequests from "./components/LaboratoryandDiagnostic/TestRequests";
import ResultsIntegration from "./components/LaboratoryandDiagnostic/ResultsIntegration";
import InventoryManagement from "./components/LaboratoryandDiagnostic/InventoryManagement";
import PharmacyInven from "./components/PharmacyManagement/PharmacyInven";
import PrescriptionManagement from "./components/PharmacyManagement/PrescriptionManagement";
import BillingIntegration from "./components/PharmacyManagement/BillingIntegrationAdmin";
import RevenueDashboard from "./components/FinancialManagement/RevenueDashboard";
import ClaimsManagement from "./components/FinancialManagement/ClaimsManagement";
import InvoiceHistory from "./components/FinancialManagement/InvoiceHistory";
import ProcurementDashboard from "./components/Inventory&Procurement/ProcurementDashboard";
import InventoryTracking from "./components/Inventory&Procurement/InventoryTracking";
import HrandPayroll from "./components/AdministrativeManagement/HrandPayroll";
import FacilityManagement from "./components/AdministrativeManagement/FacilityManagement";
import ComplianceTracking from "./components/AdministrativeManagement/ComplianceTracking";
import RealTimeDashboard from "./components/Reporting & Analytics/RealTimeDashboard";
import PatientCommunication from "./components/Communication&Telemedicine/PatientCommunication";
import Telemedicine from "./components/Communication&Telemedicine/Telemedicine";
import CallManagement from "./components/Communication&Telemedicine/CallManagement";
import ClinicManageSidebar from "./layout/ClinicManageSidebar";
import ClinicalDashbord from "./components/ClinicalManagement/ClinicalManagementDashbord/ClinicalDashbord";
import LabModule from "./components/ClinicalManagement/ClinicalManagementDashbord/LabModule";
import Radiologymodule from "./components/ClinicalManagement/ClinicalManagementDashbord/Radiologymodule";
import PathologyModule from "./components/ClinicalManagement/ClinicalManagementDashbord/PathologyModule";
import MedicationRequestModule from "./components/ClinicalManagement/ClinicalManagementDashbord/MedicationRequestModule";
import ReferralDetailsModule from "./components/ClinicalManagement/ClinicalManagementDashbord/ReferralDetailsModule";
import PatientHistory from "./components/patientmanagement/PatientHistory";
import HandoffTableDash from "./components/ClinicalManagement/ClinicalManagementDashbord/HandoffTableDash";
import IPDModule from "./components/ClinicalManagement/ClinicalManagementDashbord/IPD";
import OPDModule from "./components/ClinicalManagement/ClinicalManagementDashbord/OPDmodule";
import EmergencyModule from "./components/ClinicalManagement/ClinicalManagementDashbord/Emergency";
import TelemedicineSedulemodule from "./components/ClinicalManagement/ClinicalManagementDashbord/Telemedicalmodule";
import RadiologyTest from "./components/ClinicalManagement/ClinicalManagementDashbord/RadiologyTest";
import ReferralTest from "./components/ClinicalManagement/ClinicalManagementDashbord/ReferralTest";
import PathologyTest from "./components/ClinicalManagement/ClinicalManagementDashbord/PathologyTest";
import MedicatonRequestTest from "./components/ClinicalManagement/ClinicalManagementDashbord/MedicatonRequestTest";
import LabTest from "./components/ClinicalManagement/ClinicalManagementDashbord/LabTest";
import InsurancebillingInfo from "./components/Form-group/InsurancebillingInfo";
import LabInfo from "./components/Form-group/LabInfo";
import MedicalHistory from "./components/Form-group/MedicalHistory";
import PersonalInformation from "./components/Form-group/PersonalInformation";
import PharmacyInfo from "./components/Form-group/PharmacyInfo";
import PatientManageSidebar from "./layout/PatientManagementSidebar";
import LaboandDiagsidebar from "./layout/LaboandDiagsidebar";
import PharmacyManagementsidebar from "./layout/PharmacyManagements";
import PharmacyManagementsidebarAdmin from "./layout/pharmacyManagemnetAdmin";
import FinanceManageSidebar from "./layout/FinancialManagementSidebar";
import CommunTelemediSidebar from "./layout/CommunicationTelemedicine";
import ReportingAnalytingSidebar from "./layout/ReportingAnalytics";
import InventoryProcurementSidebar from "./layout/InventoryProcurementSidebar";
import AdministrativemenagmentSidebar from "./layout/AdministrativeManagementSidebar";
import DoctorDetail from "./components/DoctorStaffManagement/Doctordetail";
import DoctorDetailPage from "./components/DoctorStaffManagement/DocterDetailPage";
import DocterStaffManageSidebar from "./layout/DocterStaffManagmentSidebar";
import AllPatientDetail from "./components/ClinicalManagement/ClinicalManagementDashbord/AllPatientDetail";
import PatientChart from "./components/Form-group/PatientChart";
import Hospital from "./components/DoctorStaffManagement/hospital";
import Signup from "./authtication/SignUp";
import Unauthorized from "./components/Unauthorised";
import ProtectedRoute from "./utils/ProtectedRoute";
import AddHospital from "./components/patientmanagement/AddHospital";
import AddAvailability from "./components/DoctorStaffManagement/AddAvailibilty";
import AddDoctor from "./components/DoctorStaffManagement/AddDoctor";
import AddAppointment from "./components/patientmanagement/AddAppointment";
import ViewPatientProfile from "./components/patientmanagement/ViewPatinetProfile";
import LandingPage from "./components/landingPage/landing";
import AppointmentList from "./components/DoctorStaffManagement/ScheduleAppointmentList";
import DoctorPatientList from "./components/DoctorStaffManagement/PatientList";
import DoctorPrescriptions from "./components/DoctorStaffManagement/PrescribeMedication";
import DoctorPatientHistory from "./components/DoctorStaffManagement/PatientHistory";
import PatientVisitForm from "./components/DoctorStaffManagement/AddVisitDetails";
import { ToastContainer } from "react-toastify";
import PatientMedication from "./components/patientmanagement/PatientMedication";
import PatientAppointmentList from "./components/patientmanagement/PatientAppointmentList";
import PatientChangePassword from "./components/patientmanagement/ChangePassword";
import AdminDoctorDetail from "./components/Admin/AdminDoctorDetails";
import AdminEditAvailablity from "./components/Admin/AdminEditAvailablity";
import DAppointmentList from "./components/DoctorStaffManagement/DoctorAppointment";
import CreateTest from "./components/ClinicalManagement/ClinicalManagementDashbord/CreateTest";
import LabDetailsForm from "./components/LaboratoryandDiagnostic/CreateLab";
import TestResult from "./components/LaboratoryandDiagnostic/AddTestResult";
import AddReferral from "./components/ClinicalManagement/ClinicalManagementDashbord/AddReferral";
import ReferedPatient from "./components/ClinicalManagement/ClinicalManagementDashbord/ReferredPatients";
import LabInventory from "./components/LaboratoryandDiagnostic/AddInventoryItem";
import LabList from "./components/LaboratoryandDiagnostic/LabList";
import AddImaging from "./components/patientmanagement/AddImaging";
import ViewReferralPatient from "./components/patientmanagement/ViewReferralPatient";
import ViewReferralDetail from "./components/patientmanagement/ViewReferralDetail";
import AddImagingByPatient from "./components/patientmanagement/AddimagingByPatient";
import PatientNotifications from "./components/patientmanagement/PatientNotification";
import TelemedicinePatientAppointmentList from "./components/patientmanagement/telemedicine_Appointment";
import AddTelemedicineAppointment from "./components/patientmanagement/AddTelemedicineAppointment";
import TelemedicineRequest from "./components/DoctorStaffManagement/TelemedicineRequest";
import VideoCall from "./components/DoctorStaffManagement/VideoCall";
import PatientVideoCall from "./components/patientmanagement/VideoCall"
import AdminTelemedicineRequest from "./components/DoctorStaffManagement/DoctorTelemedicineAdmin";
import CallListener from "./components/CallListner";
import AdminClinicalDashbord from "./components/ClinicalManagement/adminClinicalDashboard.jsx/adminClinicDashboard";
import AdminLabModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/adminLabModule";
import AdminRadiologyModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/adminRadiolgyModule";
import AdminPathologyModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/adminPathologyModule";
import AdminReferralDetailsModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/adminRDmodule";
import AdminTelemedicineScheduleModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/adminTelemedicine";
import ViewPharmacist from "./components/PharmacyManagement/ViewPharmacist";
import AddPharmacist from "./components/PharmacyManagement/AddPharmacist";
import AddInventory from "./components/PharmacyManagement/AddInventory";
import AddPrescription from "./components/PharmacyManagement/AddPrescription";
import AddBilling from "./components/PharmacyManagement/AddBilling";
import BillingIntegrationPharmacy from "./components/PharmacyManagement/BillingIntegrationPharmacy";
import BillingIntegrationAdmin from "./components/PharmacyManagement/BillingIntegrationAdmin";
import AddClaim from "./components/FinancialManagement/AddClaim";
import EditClaim from "./components/FinancialManagement/EditClaim";
import AddInvoice from "./components/FinancialManagement/AddInvoice";
import EditInvoice from "./components/FinancialManagement/EditInvoice";
import Department from "./components/AdministrativeManagement/Department";
import AddDepartment from "./components/AdministrativeManagement/AddDepartment";
import EditDepartment from "./components/AdministrativeManagement/EditDepartment";
import Staff from "./components/AdministrativeManagement/Staff";
import EditStaff from "./components/AdministrativeManagement/EditStaff";
import AddStaff from "./components/AdministrativeManagement/AddStaff";
import ChangePassword from "./layout/ChangePassword";
import Profile from "./layout/Profile";
import AddMaintenance from "./components/AdministrativeManagement/AddMaintenance";
import EditMaintenance from "./components/AdministrativeManagement/EditMaintenance";
import EditIssue from "./components/AdministrativeManagement/EditIssue";
import AddIssue from "./components/AdministrativeManagement/AddIssue";
import EditChecklist from "./components/AdministrativeManagement/EditChecklist";
import AddChecklist from "./components/AdministrativeManagement/AddChecklist";
import AddPayroll from "./components/AdministrativeManagement/AddPayroll";
import EditPayroll from "./components/AdministrativeManagement/EditPayroll";
import Payroll from "./components/AdministrativeManagement/Payroll";
import CreateNotification from "./components/Communication&Telemedicine/CreateNotification";
import EditNotification from "./components/Communication&Telemedicine/EditNotification";
import Tappoinment from "./components/Communication&Telemedicine/Tappoinment";
import AddScheduled from "./components/Communication&Telemedicine/AddScheduled";
import BedInventory from "./components/Inventory&Procurement/BedInventory";
import AddBed from "./components/Inventory&Procurement/AddBed";
import EditBed from "./components/Inventory&Procurement/EditBed";
import AssignBed from "./components/Inventory&Procurement/AssignBed";
import AddAssignBed from "./components/Inventory&Procurement/AddAssignBed";
import EditAssignBed from "./components/Inventory&Procurement/EditAssignBed";
import Forget from "./authtication/Forget";
import ResetPassword from "./authtication/ResetPassword";
import CustomsReports from "./components/Reporting & Analytics/CustomsReports";
import PredectiveAnalysis from "./components/Reporting & Analytics/PredectiveAnalysis";
import AddHandoff from "./components/ClinicalManagement/ClinicalManagementDashbord/AddHandoff";
import EditHandoff from "./components/ClinicalManagement/ClinicalManagementDashbord/EditHandoff";
import AddBill from "./components/patientmanagement/AddBilling";
import EditBill from "./components/patientmanagement/EditBill";
import ViewBilling from "./components/patientmanagement/ViewBilling";
import AdminIPDModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/AdminIPDModule";
import AdminOPDModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/AdminOPDModule";
import AdminEmergencyModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/AdminEmergencyModule";
import AdminMRModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/AdminMRModule";
import AdminHandoffModule from "./components/ClinicalManagement/adminClinicalDashboard.jsx/AdminHandoffModule";
import AdminClinicalSidebar from "./layout/AdminClinicalSidebar";
import Setting from "./layout/Setting";
function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [currentSidebar, setCurrentSidebar] = useState("main"); // Track which sidebar is active
  const userType = localStorage.getItem("userType");
  const toggleSidebar = () => {
    if (isSidebarCollapsed) {
      sessionStorage.setItem('isOpenSidebar', true)
    }
    else {
      sessionStorage.setItem('isOpenSidebar', false)
    }
    setIsSidebarCollapsed((prev) => !prev);
  };

  // Function to change sidebar
  const changeSidebar = (sidebarName) => {
    setCurrentSidebar(sidebarName);
  };

  // Function to reset to main sidebar
  const resetToMainSidebar = () => {
    setCurrentSidebar("main"); // Reset only for other user types

  };

  const location = useLocation();
  
  const hideLayout = location.pathname === "/" || location.pathname === "/signup" || location.pathname === "/login" || location.pathname==="/forgotpassword" || location.pathname==="/resetPassword";

  // Render the appropriate sidebar based on currentSidebar state
  const renderSidebar = () => {
    sessionStorage.setItem('isOpenSidebar', true)
    if (userType === "doctor") {
      return (
        <DocterStaffManageSidebar
          collapsed={isSidebarCollapsed}
          menuItemClick={toggleSidebar}
          onBack={resetToMainSidebar}
        />
      );
    }
    if (userType === "patient") {
      return (
        <ClinicManageSidebar
          collapsed={isSidebarCollapsed}
          menuItemClick={toggleSidebar}
          onBack={resetToMainSidebar}
        />
      );

    }
    if (userType === "lab") {
      return (
        <LaboandDiagsidebar
          collapsed={isSidebarCollapsed}
          menuItemClick={toggleSidebar}
          onBack={resetToMainSidebar}
        />

      );
    }
    if (userType === "pharmacist") {
      return (
        <PharmacyManagementsidebar
          collapsed={isSidebarCollapsed}
          menuItemClick={toggleSidebar}
          onBack={resetToMainSidebar}
        />

      );
    }
    switch (currentSidebar) {
      case "clinic":
        return (
          <ClinicManageSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "patient":
        return (
          <PatientManageSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "lab":
        return (
          <LaboandDiagsidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "pharmacy":
        return (
          <PharmacyManagementsidebarAdmin
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "finance":
        return (
          <FinanceManageSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "telemedicine":
        return (
          <CommunTelemediSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "inventory":
        return (
          <InventoryProcurementSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "administrative":
        return (
          <AdministrativemenagmentSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "doctorstaff":
        return (
          <DocterStaffManageSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      case "report":
        return (
          <ReportingAnalytingSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );

        case "AdminClinicManageSidebar":
        return (
          <AdminClinicalSidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onBack={resetToMainSidebar}
          />
        );
      default:
        return (
          <Sidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={toggleSidebar}
            onEMRClick={() => changeSidebar("clinic")}
            onpatientManagementClick={() => changeSidebar("patient")}
            onLaboandDiagClick={() => changeSidebar("lab")}
            onPharmacyManagementClick={() => changeSidebar("pharmacy")}
            onFinancialManagementClick={() => changeSidebar("finance")}
            onCommunicationTelemedicineClick={() =>
              changeSidebar("telemedicine")
            }
            onInventoryProcurementClick={() => changeSidebar("inventory")}
            onAdministrativeManagementClick={() =>
              changeSidebar("administrative")
            }
            onDocterStaffManagementClick={() => changeSidebar("doctorstaff")}
            onReportAnalyticsClick={() => changeSidebar("report")}
            onAdminClinicManageSidebar={()=>changeSidebar("AdminClinicManageSidebar")}
            
          />
        );
    }
  };

  return (
    <>
      <ToastContainer />
      {localStorage.getItem("userType") === "patient" && <CallListener />}
      {!hideLayout && (

        <Navbar
          toggleSidebar={toggleSidebar}
          onBack={resetToMainSidebar}
          resetSidebars={resetToMainSidebar}
        />
      )}
      <div className={`main-content ${hideLayout ? "" : ""}`}>
        {!hideLayout && renderSidebar()}

        <div
          className={`right-side-content ${isSidebarCollapsed ? "collapsed" : ""
            }`}
        >

          <Routes>
            {/* login signup */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgotpassword"  element={<Forget/>}/>
            <Route path="/resetPassword" element={<ResetPassword/>}/>

            {/* Change Password */}
             <Route path="/changepassword/:id" element={<ChangePassword/>} />

             {/* {  Profile } */}
              <Route path="/profile/:id" element={<Profile/>} />


            {/* login signup */}
            <Route path="/" element={<LandingPage />} />
            


            {/* dashbord */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashbord
                    menuItemClick={toggleSidebar}
                    onEMRClick={() => changeSidebar("clinic")}
                    onpatientManagementClick={() => changeSidebar("patient")}
                    onLaboandDiagClick={() => changeSidebar("lab")}
                    onPharmacyManagementClick={() => changeSidebar("pharmacy")}
                    onFinancialManagementClick={() => changeSidebar("finance")}
                    onCommunicationTelemedicineClick={() => changeSidebar("telemedicine")}
                    onInventoryProcurementClick={() => changeSidebar("inventory")}
                    onAdministrativeManagementClick={() => changeSidebar("administrative")}
                    onReportAnalyticsClick={() => changeSidebar("report")}
                    onDocterStaffManagementClick={() => changeSidebar("doctorstaff")}
                    onAdminClinicManageSidebar={()=>changeSidebar("AdminClinicManageSidebar")}
                  />
                </ProtectedRoute>
              }
            />
            {/* PatientManagement */}
            <Route
              path="/registration"
              element={<RegestratioAddnewpatient />}
            />
            <Route path="/patientprofiles" element={<PatientProfiles />} />
            <Route
              path="/appointmentscheduling"
              element={<ScheduleAppointment />}
            />
            <Route path="/patienthistory" element={<PatientHistory />} />
            <Route path="/doctor/patient-history/:patientId" element={<DoctorPatientHistory />} />
            <Route path="/doctor/add-patient-visit/:patientId" element={<PatientVisitForm />} />
            <Route path="/patient/add-visit" element={<PatientVisitForm />} />
            <Route path="/doctorPatientList" element={<DoctorPatientList />} /> 
            <Route path="/billingpayments" element={<BillingPayments />} />
            <Route path="/addbill" element={<AddBill/>}/>
            <Route path="/editbill/:id" element={<EditBill/>}/>
             <Route path="/bill/:id" element={<ViewBilling/>}/>
             <Route path="/setting" element={<Setting/>} />


            <Route path="/doctor/telemedicine/:id" element={<AdminTelemedicineRequest />} />

            <Route path="/viewReferralPatient" element={<ViewReferralPatient />} />

            <Route path="/viewReferralDetail" element={<ViewReferralDetail />} />

            <Route
              path="/addHospital"
              element={userType === "super_admin" ? <AddHospital /> : <Navigate to="/unauthorized" />}
            />

            {/* PatientManagement */}

            {/* Doctor & Staff  Management */}
            <Route path="/doctorprofiles" element={<DoctorProfiles />} />
            <Route path="/doctor/:id" element={<DoctorDetailPage />} />
            <Route path="/docterdetail" element={<DoctorDetail />} />
            <Route path="/admin/doctor-details" element={<AdminDoctorDetail />} />


            <Route path="/add_doctor" element={<AddDoctor />} />

            <Route path="/add_availability" element={<AddAvailability />} />
            <Route path="/admin/edit-availability" element={<AdminEditAvailablity />} />
            <Route path="/notification" element={<PatientNotifications />} />
            <Route path="/scheduleAppointmentList/:doctorId" element={<AppointmentList />} />
            <Route path="/scheduleAppointmentList1" element={< DAppointmentList />} />

            {/* Doctor & Staff  Management */}
            <Route path="/prescribeMedication" element={<DoctorPrescriptions />} />
            <Route path="/view_appointment" element={<PatientAppointmentList />} />
            {/* Clinical Management */}
            <Route path="/emr" element={<Emr />} />
            <Route path="/outpatient" element={<Outpatient />} />
            <Route path="/adminLabModule" element={<AdminLabModule />} />
            <Route path="/adminRadiolgyModule" element={<AdminRadiologyModule />} />
            <Route path="/adminPathologyModule" element={<AdminPathologyModule />} />
            <Route path="/adminReferralDetailsModule" element={<AdminReferralDetailsModule />} />
            <Route path="/adminTelemedicineScheduleModule" element={<AdminTelemedicineScheduleModule />} />

            <Route path="/patientPrescribeMedication" element={<PatientMedication />} />
            {/* clinical manage dashbord */}
            <Route path="/clinicaldashboard" element={<ClinicalDashbord />} />
            <Route path="/pharmacistdashboard" element={<PharmacyManagementsidebar/>}/>
            <Route path="/labmodule" element={<LabModule />} />
            <Route path="/radiologymodule" element={<Radiologymodule />} />
            <Route path="/pathologymodule" element={<PathologyModule />} />
            <Route path="/mrmodule" element={<MedicationRequestModule />} />
            <Route path="/rdmodule" element={<ReferralDetailsModule />} />
            <Route path="/handofftableemr" element={<HandoffTableDash />} />
            <Route path="/addhandoff" element={<AddHandoff/>}/>
            <Route path="/edithandoff/:id" element={<EditHandoff/>}/>
            

            <Route path="/addReferral" element={<AddReferral />} />
            <Route path="/referredPatients" element={<ReferedPatient />} />
            <Route path="/telemedicineAppointmentList" element={<TelemedicinePatientAppointmentList />} />
            <Route
              path="/telemedicinemodule"
              element={<TelemedicineSedulemodule />}
            />
            <Route path="/labmodule/createTest" element={<CreateTest />} />
            <Route path="/labmodule/createLab" element={<LabDetailsForm />} />
            <Route path="/viewLab" element={<LabList />} />

            <Route path="/labmodule/addInventory" element={<LabInventory />} />

            <Route path="/allpatientdetail" element={<AllPatientDetail />} />
            <Route path="/ipdmodule" element={<IPDModule />} />
            <Route path="/adminipdmodule" element={<AdminIPDModule />} />
            <Route path="/opdmodule" element={<OPDModule />} />
             <Route path="/adminopdmodule" element={<AdminOPDModule />} />
              <Route path="/adminhandoffmodule" element={<AdminHandoffModule />} />


            <Route path="/emergencymodule" element={<EmergencyModule />} />
             <Route path="/adminemergencymodule" element={<AdminEmergencyModule />} />

            <Route path="/radiologytest" element={<RadiologyTest />} />
            <Route path="/referraltest" element={<ReferralTest />} />
            <Route path="/pathologytest" element={<PathologyTest />} />
            <Route
              path="/medicatonrequesttest"
              element={<MedicatonRequestTest />}
            />
             <Route
              path="/adminMRModule"
              element={<AdminMRModule />}
            />

             <Route
              path="/adminHandoffModule"
              element={<AdminHandoffModule />}
            />
            <Route path="/docterdetailpage" element={<DoctorDetailPage />} />
            <Route path="/labtest/:id" element={<LabTest />} />
            <Route path="/docterdetail" element={<DoctorDetail />} />
            <Route path="/PatientChart" element={<PatientChart />} />

            <Route path="/telemedicineRequest" element={<TelemedicineRequest />} />
            <Route path="/videoCall" element={<VideoCall />} />
            <Route path="/patientvideoCall" element={<PatientVideoCall />} />
            <Route path="/telemedicineCall" element={<Telemedicine />} />

            {/* Form Management Section*/}
            <Route
              path="/insurancebillinginfo"
              element={<InsurancebillingInfo />}
            />
            <Route path="/labinfo" element={<LabInfo />} />
            <Route path="/medicalhistory" element={<MedicalHistory />} />
            <Route
              path="/personalinfomation"
              element={<PersonalInformation />}
            />
            <Route path="/myprofile" element={<ViewPatientProfile />} />
            <Route path="/add_appointment" element={<AddAppointment />}></Route>
            <Route path="/add_telemedicine_appointmnet" element={<AddTelemedicineAppointment />} />
            <Route path="/pharmacyinfo" element={<PharmacyInfo />} />
            <Route path="/hospital" element={<Hospital />} />
            <Route path="/patient_change_password" element={<PatientChangePassword />} />
            <Route path="/addimaging/:patientId" element={<AddImaging />} />
            <Route path="/addimagingByPatient" element={<AddImagingByPatient />} />

            {/* clinical manage dashbord */}
            {/* Clinical Management */}
            <Route path="/adminclinicaldashboard" element={<AdminClinicalDashbord />} />
            {/*Laboratory and Diagnostic Management */}
            <Route path="/testrequests" element={<TestRequests />} />
            <Route path="/addtestresult/:id" element={<TestResult />} />

            <Route
              path="/resultsintegration"
              element={<ResultsIntegration />}
            />
            <Route
              path="/inventorymanagement"
              element={<InventoryManagement />}
            />

            {/*Laboratory and Diagnostic Management */}

            {/*Pharmacy Management */}
            <Route path="/inventorycontrol" element={<PharmacyInven />} />
            <Route path="/addinventory" element={<AddInventory/>}/>
            <Route path="viewpharmacist" element={<ViewPharmacist/>}/>
             <Route path="addpharmacist" element={<AddPharmacist/>}/>
            
            <Route
              path="/prescriptionmanagement"
              element={<PrescriptionManagement />}
            />
            <Route path="/addprescription" element={<AddPrescription/>}/>
            <Route
              path="/billingintegrationadmin"
              element={<BillingIntegrationAdmin />}
            />
            <Route
              path="/billingintegrationPharmacist"
              element={<BillingIntegrationPharmacy />}
            />
            <Route path="/addbilling" element={<AddBilling/>}/>
            {/*Pharmacy Management */}

            {/*Financial Management */}
            <Route path="/revenuedashboard" element={<RevenueDashboard />} />
            <Route path="/claimsmanagement" element={<ClaimsManagement />} />
            <Route path="/addClaim" element={<AddClaim />} />
            <Route path="/addInvoice" element={<AddInvoice />} />
             <Route path="/editClaim/:id" element={<EditClaim />} />
             <Route path="/editInvoice/:id" element={<EditInvoice />} />

            <Route path="/invoicehistory" element={<InvoiceHistory />} />
            {/*Financial Management */}

            {/*Inventory & Procurement */}
            <Route
              path="/procurementdashboard"
              element={<ProcurementDashboard />}
            />
            <Route path="/inventorytracking" element={<InventoryTracking />} />
             <Route path="/bedinventory" element={<BedInventory />} />
             <Route path="/addbedinventory" element={<AddBed />} />
             <Route path="/editbed/:id" element={<EditBed />} />
             <Route path="/assignbed" element={<AssignBed/>} />
              <Route path="/addassignbed" element={<AddAssignBed/>} />
              <Route path="/editassignbed/:id" element={<EditAssignBed/>} />

            {/*Inventory & Procurement */}

            {/*Administrative Management */}
            <Route path="/hr" element={<HrandPayroll />} />
            <Route
              path="/facilitymanagement"
              element={<FacilityManagement />}
            />
            <Route
              path="/addmaintenance"
              element={<AddMaintenance />}
            />
             <Route
              path="/editmaintenance/:id"
              element={<EditMaintenance />}
            />

              <Route
              path="/editissue/:id"
              element={<EditIssue />}
            />
             <Route
              path="/addissue"
              element={<AddIssue />}
            />
             <Route
              path="/departmenthistory"
              element={<Department />}
            />
             <Route
              path="/addDepartment"
              element={<AddDepartment />}
            />
              <Route
              path="/editDepartment/:id"
              element={<EditDepartment/>}
            />

              <Route
              path="/editchecklist/:id"
              element={<EditChecklist/>}
            />
              <Route
              path="/addchecklist"
              element={<AddChecklist/>}
            />
               <Route
              path="/addpayroll"
              element={<AddPayroll/>}
            />
            <Route path="/payroll" element={<Payroll/>} />
              <Route
              path="/editpayroll/:id"
              element={<EditPayroll/>}
            />

             <Route
              path="/staffhistory"
              element={<Staff />}
            />
            <Route
              path="/editStaff/:id"
              element={<EditStaff />}
            />
            <Route
              path="/addStaff"
              element={<AddStaff />}
            />

            <Route
              path="/compliancetracking"
              element={<ComplianceTracking />}
            />
            {/*Administrative Management */}

            {/*Reporting & Analytics */}
            <Route path="/realtimedashboard" element={<RealTimeDashboard />} />
            <Route path="/customreports" element={<CustomsReports/>}/>
            <Route path="/predictiveanalytics" element={<PredectiveAnalysis/>}/>

            {/*Reporting & Analytics */}
            {/*Communication & Telemedicine */}
            <Route
              path="/patientcommunication"
              element={<PatientCommunication />}
            />
             <Route
              path="/telemedicineScheduled"
              element={<Tappoinment />}
            />

             <Route
              path="/addnotification"
              element={<CreateNotification />}
            />
             <Route
              path="/editnotification/:id"
              element={<EditNotification />}
            />

            <Route path="/telemedicine" element={<Telemedicine />} />
            <Route path="/addscheduled" element={<AddScheduled />} />
            
            <Route path="/centermanagement" element={<CallManagement />} />

            {/*Communication & Telemedicine */}

            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="*" element={<Navigate to="/" />} />

            


          </Routes>
        </div>
      </div >

    </>
  );
}
export default App;