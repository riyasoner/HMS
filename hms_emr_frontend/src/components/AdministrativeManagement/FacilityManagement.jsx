import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";

function FacilityManagement() {
  const navigate = useNavigate()
  const { get, del } = useApi()
  const [maintenance, setMaintnance] = useState([])
  const [issue, setIssue] = useState([])
  const [statusFilter, setStatusFilter] = useState('');
  const [assignedToFilter, setAssignedToFilter] = useState('');
  const [hospitalIdFilter, setHospitalIdFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages,setTotalpages]=useState(1)
  const [limit, setLimit] = useState(10);



  useEffect(() => {
    fetchMaintenanceTask()
    fetchIssue()
  }, [statusFilter, assignedToFilter, hospitalIdFilter])



  const fetchMaintenanceTask = async () => {
    try {
      const params = new URLSearchParams();

      if (statusFilter) params.append('status', statusFilter);
      if (assignedToFilter) params.append('assignedTo', assignedToFilter);
      if (hospitalIdFilter) params.append('hospitalId', hospitalIdFilter);

      params.append('page', currentPage);
      params.append('limit', 10);

      const response = await get(`${endpoints.getAllMaintenanceTask}?${params.toString()}`);
      setMaintnance(response.data);
      setTotalpages(response.totalPages ||1)
      setLimit(10)
    } catch (error) {
      console.log("Error fetching Maintenance");
    }
  };

  const fetchIssue = async () => {
    try {
      // const response = await get(`${endpoints.getAllIssues}`)

      const response = await get(`${endpoints.getAllIssues}?page=${currentPage}&limit=${limit}`);
      setIssue(response.data)
      setTotalpages(response.totalPages ||1)


    } catch (error) {
      console.log("Error fetching Issue")

    }
  }


  const deleteMaintenance = async (id) => {
    try {
      const res = await del(`${endpoints.deleteMaintenanceTask}/${id}`);
      toast.success(res.message);
      setMaintnance((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      toast.error(error.message);
    }

  }

  const deleteIssue = async (id) => {
    try {
      const res = await del(`${endpoints.deleteIssue}/${id}`);
      toast.success(res.message);
      setIssue((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      toast.error(error.message);
    }

  }
  const handleDeleteClick = (id, type) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this record?",
      buttons: [
        {
          label: "Yes",
          onClick: () => {
            if (type === "maintenance") {
              deleteMaintenance(id);
            } else if (type === "issue") {
              deleteIssue(id);
            }
          },
        },
        {
          label: "No",
        },
      ],
    });
  };

  return (
    <>
     <div className="container py-4">
  <div className="bg-white p-4 rounded-3 shadow-sm">
    {/* Header Section */}
    <div className="d-flex flex-wrap justify-content-between align-items-center">
      <div className="mt-3">
        <h3 className="fw-bold mb-1">Facility Management</h3>
        <p className="text-muted mb-0">Home / Administrative Management / Facility Management</p>
      </div>
      <div className="col-12 col-md-6 mt-3 mt-md-0 d-flex justify-content-md-end">
        <input
          type="text"
          placeholder="Search..."
          className="form-control"
          value={assignedToFilter}
          onChange={(e) => setAssignedToFilter(e.target.value)}
          style={{
            maxWidth: "305px",
            height: "56px",
            borderRadius: "6px",
          }}
        />
      </div>
    </div>

    {/* Filter Section */}
    <div className="mt-5">
      <h5 className="fw-semibold">Filter</h5>
      <hr />
      <div className="row gx-3 gy-3">
        <div className="col-12 col-md-6 col-lg-3">
          <select
            className="form-control"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ height: "56px", borderRadius: "6px" }}
          >
            <option value="">Maintenance Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="InProgress">In Progress</option>
          </select>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <input
            type="number"
            placeholder="Hospital ID"
            className="form-control"
            value={hospitalIdFilter}
            onChange={(e) => setHospitalIdFilter(e.target.value)}
            style={{
              height: "56px",
              borderRadius: "6px",
            }}
          />
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <button
            className="btn btn-primary w-100 h-100"
            onClick={() => navigate("/addMaintenance")}
            style={{ borderRadius: "6px" }}
          >
            Add Maintenance
          </button>
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <button
            className="btn btn-outline-primary w-100 h-100"
            onClick={() => navigate("/addissue")}
            style={{ borderRadius: "6px" }}
          >
            Add Issue
          </button>
        </div>
      </div>
    </div>

    {/* Maintenance Table */}
    <h4 className="mt-5">Maintenance Schedules Table</h4>
    <div className="table-responsive mt-3">
      <table className="table table-bordered text-center align-middle table-striped">
        <thead className="table-light">
          <tr>
            <th>Task Name</th>
            <th>Assigned To</th>
            <th>Scheduled Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {maintenance.length === 0 ? (
            <tr>
              <td colSpan="5">Not Found</td>
            </tr>
          ) : (
            maintenance.map((item, index) => (
              <tr key={index}>
                <td>{item.taskName}</td>
                <td>{item.assignedTo}</td>
                <td>{new Date(item.scheduledDate).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn px-3"
                    style={{
                      backgroundColor: item.statusColor,
                      color: item.textColor,
                      border: "none",
                      height: "30px",
                      borderRadius: "4px",
                    }}
                  >
                    {item.status}
                  </button>
                </td>
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    <button
                      className="btn p-0"
                      onClick={() => navigate(`/editMaintenance/${item.id}`)}
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal"
                      title="Edit"
                    >
                      <i className="fa-regular fa-edit text-primary fs-5" />
                    </button>
                    <button
                      className="btn p-0"
                      onClick={() => handleDeleteClick(item.id, "maintenance")}
                      title="Delete"
                    >
                      <i className="fa-solid fa-trash text-danger fs-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>

    {/* Pagination */}
    {totalPages > 1 && (
      <nav aria-label="Page navigation" className="mt-4">
        <ul className="pagination justify-content-center flex-wrap">
          <li className="page-item mb-2">
            <button
              className="page-link text-secondary"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            >
              Prev
            </button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <li className="page-item mx-1 mb-2" key={num}>
              <button
                className={`page-link ${num === currentPage ? "text-white bg-primary" : "bg-light text-dark"}`}
                onClick={() => setCurrentPage(num)}
              >
                {num}
              </button>
            </li>
          ))}
          <li className="page-item mb-2">
            <button
              className="page-link text-secondary"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    )}

    {/* Issue Tracker Table */}
    <h4 className="mt-5">Issue Tracker Table</h4>
    <div className="table-responsive mt-3">
      <table className="table table-bordered text-center align-middle table-striped">
        <thead className="table-light">
          <tr>
            <th>Issue ID</th>
            <th>Reported By</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {issue.length === 0 ? (
            <tr>
              <td colSpan="5">Not Found</td>
            </tr>
          ) : (
            issue.map((item, index) => (
              <tr key={index}>
                <td>{item.issueId}</td>
                <td>{item.reportedBy}</td>
                <td>{item.description}</td>
                <td>
                  <button
                    className="btn px-3"
                    style={{
                      backgroundColor: item.statusColor,
                      color: item.textColor,
                      border: "none",
                      height: "30px",
                      borderRadius: "4px",
                    }}
                  >
                    {item.status}
                  </button>
                </td>
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    <button
                      className="btn p-0"
                      onClick={() => navigate(`/editissue/${item.id}`)}
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal"
                      title="Edit"
                    >
                      <i className="fa-regular fa-edit text-primary fs-5" />
                    </button>
                    <button
                      className="btn p-0"
                      onClick={() => handleDeleteClick(item.id, "issue")}
                      title="Delete"
                    >
                      <i className="fa-solid fa-trash text-danger fs-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>

    {/* Pagination for Issue Tracker */}
    {totalPages > 1 && (
      <nav aria-label="Page navigation" className="mt-4">
        <ul className="pagination justify-content-center flex-wrap">
          <li className="page-item mb-2">
            <button
              className="page-link text-secondary"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            >
              Prev
            </button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <li className="page-item mx-1 mb-2" key={num}>
              <button
                className={`page-link ${num === currentPage ? "text-white bg-primary" : "bg-light text-dark"}`}
                onClick={() => setCurrentPage(num)}
              >
                {num}
              </button>
            </li>
          ))}
          <li className="page-item mb-2">
            <button
              className="page-link text-secondary"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    )}
  </div>
</div>

    </>
  );
}

export default FacilityManagement;
