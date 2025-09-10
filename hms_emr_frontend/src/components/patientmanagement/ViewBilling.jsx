import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ViewBilling = () => {
  const navigate = useNavigate();
  const { get } = useApi();
  const [bill, setBill] = useState({});
  const { id } = useParams();
  const invoiceRef = useRef(); // 👈 Ref for the invoice div

  useEffect(() => {
    fetchBillById();
  }, []);

  const fetchBillById = async () => {
    try {
      const response = await get(`${endpoints.getBillById}/${id}`);
      setBill(response.data || {});
    } catch (error) {
      console.error("Error fetching Bills");
    }
  };

  const handleDownload = async () => {
    const element = invoiceRef.current;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Invoice_${bill?.invoiceNumber || "Billing"}.pdf`);
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        {/* 👇 Wrap invoice in ref for PDF */}
        <div ref={invoiceRef} className="container p-4 border rounded bg-white">
          <h3 className="fw-bold">INVOICE</h3>
          <p className="text-muted">#{bill?.invoiceNumber || "N/A"}</p>

          <div className="row mb-4 border-bottom">
            <div className="col-md-3">
              <p className="fw-bold">Date</p>
              <p>{new Date(bill?.billDate).toLocaleDateString()}</p>
            </div>
            <div className="col-md-3">
              <p className="fw-bold">Billed to:</p>
              <p className="text-muted">{bill?.patient?.fullName || "N/A"}</p>
              <p className="text-muted">{bill?.patient?.contact || "N/A"}</p>
            </div>
            <div className="col-md-3">
              <p className="fw-bold">From:</p>
              <p className="text-muted">Health Management System</p>
              <p className="text-muted">Indore, MP</p>
              <p className="text-muted">TAX ID: 0000XXXX1234XXXX</p>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-striped table-hover borderless">
              <thead className="table-light">
                <tr>
                  <th className="w-75">Service</th>
                  <th className="text-end">Qty</th>
                  <th className="text-end">Rate</th>
                  <th className="text-end">Line Total</th>
                </tr>
              </thead>
              <tbody>
                {bill?.services?.map((service, index) => (
                  <tr key={index}>
                    <td>{service.serviceName}</td>
                    <td className="text-end">{service.qty}</td>
                    <td className="text-end">₹{service.rate}</td>
                    <td className="text-end">₹{service.qty * service.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="row d-flex justify-content-end">
            <div className="col-md-4 table-responsive mt-0">
              <table className="table table-hover borderless text-center">
                <tbody>
                  <tr>
                    <td colSpan="3" className="text-center fw-bold">
                      Subtotal:
                    </td>
                    <td className="text-end">
                      ₹
                      {bill?.services?.reduce(
                        (sum, s) => sum + s.qty * s.rate,
                        0
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td colSpan="3" className="text-center fw-bold">
                      Tax ({bill?.taxPercent || 0}%):
                    </td>
                    <td className="text-end">₹{bill?.taxAmount || 0}</td>
                  </tr>
                  <tr>
                    <td colSpan="3" className="text-center fw-bold">
                      Discount:
                    </td>
                    <td className="text-end">₹{bill?.discount || 0}</td>
                  </tr>
                  <tr>
                    <td colSpan="3" className="text-center fw-bold">
                      Total:
                    </td>
                    <td className="text-end fw-bold">₹{bill?.finalAmount}</td>
                  </tr>
                  <tr className="border-bottom border-top border-primary">
                    <td colSpan="3" className="text-center fw-bold text-primary">
                      Amount Due:
                    </td>
                    <td className="text-end text-primary fw-bold">
                      ₹{bill?.finalAmount}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="row mt-4">
            <div className="col-md-12">
              <p className="border-bottom">
                ✔ Please pay within 15 days of receiving this invoice.
              </p>
              <span className="text-muted">Health Management System</span>
              <br />
              <span className="text-muted">
                +91 0000000000 | hola@email.com
              </span>
            </div>
          </div>
        </div>

        {/* ✅ Download Button */}
        <div className="text-end mt-4">
          <button className="btn btn-dark" onClick={handleDownload}>
            DOWNLOAD
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewBilling;
