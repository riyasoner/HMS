import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { useNavigate, useParams } from "react-router-dom";
import jsPDF from "jspdf";

const EditPayroll = () => {

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [payrolls, setPayrolls] = useState([]);
  const {get,patch}=useApi()
  const {id}=useParams()

    useEffect(() => {
      fetchPayRoll()
    }, [])
    const fetchPayRoll = async () => {
      try {
        const response = await get(`${endpoints.getPayrollById}/${id}`)
        setPayrolls(response.data)
  
      } catch (error) {
        console.log("Error Fetching Payroll")
  
      }
    }

const initialValues = {
  staffId: payrolls?.staffId || "",
  month: payrolls?.month || "",
  year: payrolls?.year || "",
  basicSalary: payrolls?.basicSalary || "",
  deductions: payrolls?.deductions || "",
  taxAmount: payrolls?.taxAmount || "",
  additions: payrolls?.additions || "",
  bonus: payrolls?.bonus || "",
  overtimePay: payrolls?.overtimePay || "",
  netSalary: payrolls?.netSalary || "",
  finalSalary: payrolls?.finalSalary || "",
  payDate: payrolls?.payDate || "",
  paymentMethod: payrolls?.paymentMethod || "",
  remarks: payrolls?.remarks || "",
  attendanceDays: payrolls?.attendanceDays || "",
  workingDays: payrolls?.workingDays || "",
  currency: payrolls?.currency || "",
  processedDate: payrolls?.processedDate || "",
  status: payrolls?.status || "Processed",
  createdBy: payrolls?.createdBy || localStorage.getItem("userId"),
};



  const validationSchema = Yup.object().shape({
    staffId: Yup.string().required("Staff ID is required"),
    month: Yup.string().required("Month is required"),
    year: Yup.string().required("Year is required"),
    basicSalary: Yup.number().typeError("Basic Salary must be a number").required("Basic Salary is required"),
    deductions: Yup.number().typeError("Deductions must be a number").required("Deductions is required"),
    taxAmount: Yup.number().typeError("Tax Amount must be a number").required("Tax Amount is required"),
    additions: Yup.number().typeError("Additions must be a number").required("Additions is required"),
    bonus: Yup.number().typeError("Bonus must be a number").required("Bonus is required"),
    overtimePay: Yup.number().typeError("Overtime Pay must be a number").required("Overtime Pay is required"),
    netSalary: Yup.number().typeError("Net Salary must be a number").required("Net Salary is required"),
    finalSalary: Yup.number().typeError("Final Salary must be a number").required("Final Salary is required"),
    payDate: Yup.date().required("Pay Date is required"),
    paymentMethod: Yup.string().required("Payment Method is required"),
    remarks: Yup.string().required("Remarks is required"),
    attendanceDays: Yup.number().typeError("Attendance Days must be a number").required("Attendance Days is required"),
    workingDays: Yup.number().typeError("Working Days must be a number").required("Working Days is required"),
    currency: Yup.string().required("Currency is required"),
    processedDate: Yup.date().required("Processed Date is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setLoading(true);
    try {
      const response = await patch(`${endpoints.updatePayroll}/${id}`, values);
      const successMessage = response.message || "Payroll Updated successfully!";
      toast.success(successMessage);

      generatePayslip(values);
      resetForm();
      setTimeout(() => {
        navigate("/hrandpayroll");
      }, 1500);
    } catch (error) {
      toast.error(error.message || "Failed to Update payroll");
    } finally {
      setLoading(false);
    }
  };

 const generatePayslip = (data) => {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Payroll Payslip", 80, 15);

  doc.setFontSize(12);
  doc.line(10, 20, 200, 20); // top line

  // EMPLOYEE DETAILS
  doc.setFont("helvetica", "bold");
  doc.text("Employee Details", 14, 30);
  doc.setFont("helvetica", "normal");
  doc.text(`Staff ID: ${data.staffId}`, 14, 38);
  doc.text(`Month: ${data.month}`, 100, 38);
  doc.text(`Year: ${data.year}`, 150, 38);

  // SALARY BREAKDOWN
  doc.setFont("helvetica", "bold");
  doc.text("Salary Breakdown", 14, 50);
  doc.setFont("helvetica", "normal");

  const salaryDetails = [
    ["Basic Salary", data.basicSalary],
    ["Additions", data.additions],
    ["Bonus", data.bonus],
    ["Overtime Pay", data.overtimePay],
    ["Deductions", data.deductions],
    ["Tax Amount", data.taxAmount],
    ["Net Salary", data.netSalary],
    ["Final Salary", data.finalSalary],
    ["Currency", data.currency],
  ];

  let y = 58;
  salaryDetails.forEach(([label, value]) => {
    doc.text(`${label}:`, 14, y);
    doc.text(`${value}`, 80, y);
    y += 8;
  });

  // ATTENDANCE DETAILS
  doc.setFont("helvetica", "bold");
  doc.text("Attendance", 14, y + 5);
  doc.setFont("helvetica", "normal");
  doc.text(`Working Days: ${data.workingDays}`, 14, y + 13);
  doc.text(`Attendance Days: ${data.attendanceDays}`, 100, y + 13);

  // PAYMENT INFO
  y += 25;
  doc.setFont("helvetica", "bold");
  doc.text("Payment Info", 14, y);
  doc.setFont("helvetica", "normal");
  doc.text(`Pay Date: ${data.payDate}`, 14, y + 8);
  doc.text(`Processed Date: ${data.processedDate}`, 100, y + 8);
  doc.text(`Payment Method: ${data.paymentMethod}`, 14, y + 16);

  // Remarks
  doc.setFont("helvetica", "bold");
  doc.text("Remarks", 14, y + 30);
  doc.setFont("helvetica", "normal");
  doc.text(`${data.remarks}`, 14, y + 38);

  // FOOTER
  doc.line(10, 285, 200, 285);
  doc.setFontSize(10);
  doc.text("This is a system-generated payslip", 70, 292);

  doc.save(`payslip_${data.staffId}_${data.month}_${data.year}.pdf`);
};


  

  const hiddenFields = ["status", "createdBy"];

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <h2 className="fw-bold mb-4">Update Payroll</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ values }) => (
            <Form>
              <div className="row">
                {Object.keys(initialValues)
                  .filter((field) => !hiddenFields.includes(field))
                  .map((field) => {
                    const label = field.charAt(0).toUpperCase() + field.slice(1);
                    const type =
                      field.toLowerCase().includes("date") ? "date" : "text";
                    return (
                      <div className="col-md-6 mb-3" key={field}>
                        <label className="form-label">{label}</label>
                        <Field type={type} name={field} className="form-control" />
                        <ErrorMessage
                          name={field}
                          component="small"
                          className="text-danger"
                        />
                      </div>
                    );
                  })}
                <div className="col-12 text-end">
                  <button
                    type="submit"
                    className="btn btn-success me-2"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Update Payroll & Generate Slip"}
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

export default EditPayroll;
