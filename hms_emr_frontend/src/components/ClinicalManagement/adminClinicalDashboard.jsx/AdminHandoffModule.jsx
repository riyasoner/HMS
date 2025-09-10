import React, { useEffect, useState } from "react";
import "../../../App.css";
import ClinicalEmrHeader from "./adminClinicalEMrHeader";
import { useNavigate } from "react-router-dom";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

const AdminHandoffModule = () => {
  const navigate = useNavigate();
  const { get,del } = useApi();

  const [handoffs, setHandoffs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await get(endpoints.getAllHandoff);
        setHandoffs(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchPatient();
  }, []);

  const paginatedData = handoffs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const getButtonClass = (type) => {
    switch (type?.toLowerCase()) {
      case "stable":
      case "low":
        return "btn-light-green";
      case "improving":
        return "btn-light-blue";
      case "critical":
      case "high":
        return "btn-light-pink";
      case "medium":
        return "btn-light-yellow";
      default:
        return "btn-secondary";
    }
  };
  const handleDelete=async(id)=>{
    try {
      const res=await del(`${endpoints.deleteHandoff}/${id}`)
        setHandoffs((prev)=>prev.filter((prop)=>prop.id!==id))
        toast.success(res.message ||"Deleted Successfully")
      
    } catch (error) {
      toast.error(error.message || "Error For deleting ")
      
    }
  }

  const handleDeleteClick = (id) => {
      confirmAlert({
        title: "Confirm Deletion",
        message: "Are you sure you want to delete this department?",
        buttons: [
          {
            label: "Yes",
            onClick: () => handleDelete(id),
          },
          {
            label: "No",
          },
        ],
      });
    };

  return (
    <div className="add-handoff-section">
      <div className="container">
        <ClinicalEmrHeader />
        <div className="handoff-sec mt-4">
          <div className="bg-white rounded-3 shadow-sm p-3">
            <div className="head d-flex justify-content-between align-items-center">
              <h2>Handoff For Inpatients</h2>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/addhandoff")}
              >
                Add Handoff
              </button>
            </div>

            <div className="row mt-3">
              <div className="col-md-12">
                <div className="table-responsive">
                  <table className="table border-bottom table-hover">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>From Doctor</th>
                        <th>To Doctor</th>
                        <th>Shift</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Notes</th>
                        <th>Actions</th> {/* 👈 New Column */}
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedData.length > 0 ? (
                        paginatedData.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="d-flex align-items-center">
                                <p className="mb-0">{item.patient?.fullName?.trim() || "N/A"}</p>
                              </div>
                            </td>
                            <td>{item.fromUser?.email || "N/A"}</td>
                            <td>{item.toUser?.email || "N/A"}</td>
                            <td>{item.shiftType || "N/A"}</td>
                            <td>{item.handoffDate || "N/A"}</td>
                            <td>{item.handoffTime || "N/A"}</td>
                            <td>
                              <button className={`btn btn-sm ${getButtonClass(item.status)}`}>
                                {item.status || "N/A"}
                              </button>
                            </td>
                            <td>{item.notes || "No notes"}</td>

                            {/* 🛠️ Action Buttons */}
                            <td>
                              <div className="d-flex gap-2">
                                {/* ✏️ Edit Button */}
                                <button
                                  className="btn btn-sm btn-outline-primary"
                                  title="Edit"
                                  onClick={() => navigate(`/edithandoff/${item.id}`)}
                                >
                                  <i className="fas fa-edit"></i>
                                </button>

                                {/* 🗑️ Delete Button */}
                                <button
                                  className="btn btn-sm btn-outline-danger"
                                  title="Delete"
                                  onClick={() => handleDeleteClick(item.id)}
                                >
                                  <i className="fas fa-trash-alt"></i>
                                </button>
                              </div>
                            </td>

                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="9" className="text-center text-muted">
                            No handoffs found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>

                </div>

                {/* Pagination */}
                <nav className="d-flex justify-content-center mt-4">
                  <ul className="pagination">
                    <li className="page-item mx-2">
                      <button
                        className="page-link border-0 text-muted"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Prev.
                      </button>
                    </li>
                    {Array.from({ length: Math.ceil(handoffs.length / itemsPerPage) }, (_, i) => (
                      <li
                        key={i + 1}
                        className={`page-item mx-2 ${currentPage === i + 1 ? "active" : ""}`}
                      >
                        <button
                          className="page-link border-0 rounded-3"
                          onClick={() => handlePageChange(i + 1)}
                        >
                          {i + 1}
                        </button>
                      </li>
                    ))}
                    <li className="page-item mx-2">
                      <button
                        className="page-link border-0 text-muted"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === Math.ceil(handoffs.length / itemsPerPage)}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHandoffModule;
