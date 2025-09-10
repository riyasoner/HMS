import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";
// import { patch } from "@mui/material";

const AssignBed = () => {
  const [assignment, setAssignment] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: 10,
  });

  const { get ,patch} = useApi();
  const navigate = useNavigate();

  const fetchAssignments = async (page = 1, search = "") => {
    try {
      const response = await get(
        `${endpoints.getAllAssignments}?page=${page}&size=${pagination.pageSize}&search=${search}`
      );

      setAssignment(response.data || []);
      setPagination((prev) => ({
        ...prev,
        currentPage: response.currentPage,
        totalPages: response.totalPages,
        totalItems: response.totalAssignments,
      }));
    } catch (error) {
      toast.error(error.message || "Failed to fetch assignments");
    }
  };

  useEffect(() => {
    fetchAssignments(pagination.currentPage, searchTerm);
  }, [pagination.currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }));
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
    fetchAssignments(1, value);
  };

  const handleRelease=async(id)=>{

    try {
         const res=await patch(`${endpoints.releaseBedAndMakeAvailable}/${id}`,{})
           setAssignment((prev)=>prev.filter((prop)=>prop.id !==id))
           toast.success(res.message)
           
        
    } catch (error) {
        toast.error(error.message)
        
    }
  }
  const handleReleaseClick = (id) => {
      confirmAlert({
        title: "Confirm Deletion",
        message: "Are you sure you want to delete this department?",
        buttons: [
          {
            label: "Yes",
            onClick: () => handleRelease(id),
          },
          {
            label: "No",
          },
        ],
      });
    };

  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        {/* Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-start mt-5">
          <div className="col-12 col-md-4 mb-3">
            <h3 className="fw-bold">Assigned Bed List</h3>
          </div>

          <div className="col-12 col-md-8 d-flex flex-wrap justify-content-md-end align-items-center gap-3">
            <input
              type="text"
              placeholder="Search by ward..."
              value={searchTerm}
              onChange={handleSearch}
              className="form-control"
              style={{ maxWidth: "305px", height: "56px", borderRadius: "5px" }}
            />
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive mt-5">
          <table className="table table-bordered text-center align-middle table-striped">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Bed Number</th>
                <th>Ward</th>
                <th>Room Number</th>
                <th>Type</th>
                <th>Status</th>
                <th>Patient ID</th>
                <th>Assigned Date</th>
                {/* <th>Hospital ID</th> */}
                <th>Release Bed</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {assignment.length > 0 ? (
                assignment.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.bedNumber}</td>
                    <td>{item.ward}</td>
                    <td>{item.roomNumber}</td>
                    <td>{item.type}</td>
                    <td>{item.status}</td>
                    <td>{item.patientId}</td>
                    <td>{new Date(item.assignedDate).toLocaleDateString()}</td>
                    {/* <td>{item.hospitalId}</td> */}
                <td>
                    <button className="btn btn-primary" onClick={()=>handleReleaseClick(item.id)}>Release Bed</button>
                </td>
                    <td>
                      <button
                        className="btn p-1"
                        title="Edit"
                        onClick={() => navigate(`/editassignbed/${item.id}`)}
                      >
                        <i className="fa-regular fa-pen-to-square text-success" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10">No assignment found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <nav aria-label="Page navigation" className="mt-4">
          <ul className="pagination justify-content-center flex-wrap">
            <li className={`page-item ${pagination.currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => handlePageChange(pagination.currentPage - 1)}
              >
                Prev
              </button>
            </li>

            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((num) => (
              <li
                key={num}
                className={`page-item ${pagination.currentPage === num ? "active" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(num)}
                >
                  {num}
                </button>
              </li>
            ))}

            <li
              className={`page-item ${
                pagination.currentPage === pagination.totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() => handlePageChange(pagination.currentPage + 1)}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default AssignBed;
