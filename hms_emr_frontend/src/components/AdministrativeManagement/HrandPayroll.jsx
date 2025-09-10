import React, { useEffect, useState } from "react";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

function HrandPayroll() {
  const { get, patch, del } = useApi();
  const [attendance, setAttendance] = useState([]);
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [showModalIndex, setShowModalIndex] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchAttendance = async () => {
    try {
      const response = await get(`${endpoints.getAttendance}?month=${month}&year=${year}&page=${currentPage}`);
      setAttendance(response.data || []);
      setTotalPages(response.totalPages || 1);
    } catch (error) {
      console.error("Error Fetching Attendance", error);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, [month, year, currentPage]);

  const handleEdit = (index) => {
    setSelectedAttendance({ ...attendance[index] });
    setShowModalIndex(index);
  };

  const handleDelete = async (id) => {
    try {
      await del(`${endpoints.deleteAttendance}/${id}`);
      toast.success("Deleted successfully");
      fetchAttendance();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this department?",
      buttons: [
        { label: "Yes", onClick: () => handleDelete(id) },
        { label: "No" }
      ]
    });
  };

  const handlePatch = async () => {
    try {
      await patch(`${endpoints.updateAttendance}/${selectedAttendance.id}`, selectedAttendance);
      toast.success("Updated successfully");
      setShowModalIndex(null);
      fetchAttendance();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        <div className="pharmacy-inven flex-wrap d-flex justify-content-between align-items-center">
          <div className="renual-top mt-5 d-flex flex-column">
            <h3 className="fw-bold">HR and Payroll Management</h3>
            <p>Home / Administrative Management / HR and Payroll</p>
          </div>
          <div className="col-12 col-md-6 mt-3 mt-md-0 d-flex justify-content-md-end">
            <input type="text" placeholder="Search..." className="form-control" style={{ width: "100%", maxWidth: "305px", height: "56px", borderRadius: "5px" }} />
          </div>
        </div>

        <div className="filter-phar mt-4">
          <h3>Filter</h3>
          <hr />
          <div className="row">
            <div className="col-12 col-md-6 col-lg-3 px-2 mb-3">
              <select className="form-control" value={month} onChange={(e) => setMonth(e.target.value)}>
                {[...Array(12)].map((_, i) => <option key={i + 1} value={i + 1}>Month {i + 1}</option>)}
              </select>
            </div>
            <div className="col-12 col-md-6 col-lg-3 px-2 mb-3">
              <select className="form-control" value={year} onChange={(e) => setYear(e.target.value)}>
                {[2023, 2024, 2025].map((yr) => <option key={yr} value={yr}>{yr}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="table-responsive mt-5">
          <h3>Staff Profiles Table</h3>
          <table className="table table-bordered text-center align-middle table-striped">
            <thead className="table-light">
              <tr>
                <th>Staff Name</th>
                <th>Designation</th>
                <th>Employment Status</th>
                <th>Attendance</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {attendance.length === 0 ? (
                <tr><td colSpan={6}>Not found</td></tr>
              ) : (
                attendance.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.designation}</td>
                    <td>{item.employmentStatus}</td>
                    <td>{item.attendance}</td>
                    <td>{item.status}</td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button className="btn" style={{ border: "none", backgroundColor: "transparent" }} onClick={() => handleEdit(index)}>
                          <i className="fa-regular fa-pen-to-square" style={{ color: "#0d99ff" }} title="Edit" />
                        </button>
                        <button className="btn" style={{ border: "none", backgroundColor: "transparent" }} onClick={() => handleDeleteClick(item.id)}>
                          <i className="fa-solid fa-trash" style={{ color: "#ff0000" }} title="Delete" />
                        </button>
                      </div>
                      {showModalIndex === index && (
                        <div className="modal fade show d-block" tabIndex="-1">
                          <div className="modal-dialog">
                            <div className="modal-content">
                              <div className="modal-header">
                                <h5 className="modal-title">Update Attendance</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModalIndex(null)}></button>
                              </div>
                              <div className="modal-body " style={{textAlign:"left"}}>
                                <div className="mb-3">
                                  <label >Status</label>
                                  <select className="form-control" value={selectedAttendance.status} onChange={(e) => setSelectedAttendance({ ...selectedAttendance, status: e.target.value })}>
                                    <option value="">Select</option>
                                    <option value="Present">Present</option>
                                    <option value="Absent">Absent</option>
                                    <option value="Leave">Leave</option>
                                  </select>
                                </div>
                              </div>
                              <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowModalIndex(null)}>Cancel</button>
                                <button className="btn btn-primary" onClick={handlePatch}>Update</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <nav aria-label="Page navigation" className="mt-4">
          <ul className="pagination justify-content-center flex-wrap">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
            </li>
            {[...Array(totalPages)].map((_, i) => (
              <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
              </li>
            ))}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default HrandPayroll;