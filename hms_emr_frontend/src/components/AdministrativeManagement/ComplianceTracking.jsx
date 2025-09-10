import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { confirmAlert } from "react-confirm-alert";

function ComplianceTracking() {
  const navigate = useNavigate()
  const [checklist, setCheckList] = useState([]);
  const [statusFilter, setStatusFilter] = useState("Pending");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize] = useState(10);
  const { get, del } = useApi();

  useEffect(() => {
    fetchChecklist();
  }, [statusFilter, currentPage]);

  const fetchChecklist = async () => {
    try {
      const url = `${endpoints.getAllChecklists}?page=${currentPage}&pageSize=${pageSize}`;
      const response = await get(url);
      setCheckList(response.data);
      console.log(response.data)
      setTotalPages(response.pagination?.totalPages || 1);
    } catch (error) {
      console.log("fetch Checklist Error", error);
    }
  };

  const deleteChecklist = async (id) => {
    try {
      const res = await del(`${endpoints.deleteChecklist}/${id}`);
      toast.success(res.message);
      setCheckList((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDeleteClick = (id) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this department?",
      buttons: [
        {
          label: "Yes",
          onClick: () => deleteChecklist(id),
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
    {/* Header */}
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
      <div>
        <h3 className="fw-bold">Compliance Tracking Screen</h3>
        <p className="mb-0">Home / Administrative Management / Compliance Tracking</p>
      </div>
      <div>
        <button className="btn btn-primary" onClick={() => navigate('/addchecklist')}>
          Add Checklist
        </button>
      </div>
    </div>

    {/* Search & Filter Controls */}
    <div className="row mt-4 gy-3">
      {/* Search */}
      <div className="col-12 col-md-6 col-lg-4">
        <input
          type="text"
          placeholder="Search..."
          className="form-control"
          style={{ height: "56px", borderRadius: "5px" }}
        />
      </div>

      {/* Date Filter */}
      <div className="col-12 col-md-6 col-lg-4">
        <input
          type="date"
          className="form-control"
          style={{ height: "56px", borderRadius: "5px" }}
        />
      </div>

      {/* Category Filter */}
      <div className="col-12 col-md-6 col-lg-4">
        <select
          className="form-control"
          style={{ height: "56px", borderRadius: "5px" }}
        >
          <option>Stock</option>
        </select>
      </div>
    </div>

    {/* Table Section */}
    <div className="table-responsive mt-5">
      <h4 className="mb-3">Compliance Checklist Table</h4>
      <table className="table table-bordered table-striped text-center align-middle">
        <thead className="table-light">
          <tr>
            <th>Task Name</th>
            <th>Category</th>
            <th>Due Date</th>
            <th>Assigned To</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {checklist.length === 0 ? (
            <tr>
              <td colSpan="6">Not Found</td>
            </tr>
          ) : (
            checklist.map((item, index) => (
              <tr key={index}>
                <td>{item.taskName}</td>
                <td>{item.category}</td>
                <td>{item.dueDate}</td>
                <td>{item.assignedTo}</td>
                <td>{item.status}</td>
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    {/* <button
                      className="btn p-0"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal"
                      title="View"
                    >
                      <i className="fa-regular fa-eye text-primary" />
                    </button> */}

                    <button
                      className="btn p-0"
                      onClick={() => navigate(`/editchecklist/${item.id}`)}
                      title="Edit"
                    >
                      <i className="fa-regular fa-pen-to-square text-warning" />
                    </button>

                    <button
                      className="btn p-0"
                      onClick={() => handleDeleteClick(item.id)}
                      title="Delete"
                    >
                      <i className="fa-regular fa-trash-can text-danger" />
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
    <nav aria-label="Page navigation">
      <ul className="pagination justify-content-center flex-wrap mt-4 mb-0">
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button
            className="page-link text-secondary"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          >
            Prev.
          </button>
        </li>

        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          return (
            <li className="page-item mx-1" key={page}>
              <button
                className={`page-link fw-semibold ${currentPage === page ? "text-white" : "text-dark"}`}
                onClick={() => setCurrentPage(page)}
                style={{
                  backgroundColor: currentPage === page ? "#0096d4" : "#e4e4e4",
                  borderRadius: "8px",
                }}
              >
                {page}
              </button>
            </li>
          );
        })}

        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
          <button
            className="page-link text-secondary"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  </div>
</div>

    </>
  );
}

export default ComplianceTracking;
