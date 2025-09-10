import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";

const Department = () => {
  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: 10,
  });

  const { get, del } = useApi();
  const navigate = useNavigate();

  const fetchDepartments = async (page = 1, search = "") => {
    try {
      const response = await get(
        `${endpoints.getAllDepartment}?page=${page}&size=${pagination.pageSize}&search=${search}`
      );
      setDepartments(response.data || []);
      setPagination(response.pagination);
    } catch (error) {
      console.log(error.message || "Failed to fetch departments");
    }
  };

  useEffect(() => {
    fetchDepartments(pagination.currentPage, searchTerm);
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
    fetchDepartments(1, value);
  };

  const deleteDepartment = async (id) => {
    try {
      const res = await del(`${endpoints.deleteDepartment}/${id}`);
      toast.success(res.message);
      setDepartments((prev) => prev.filter((item) => item.id !== id));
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
          onClick: () => deleteDepartment(id),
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
          {/* Left Section */}
          <div className="col-12 col-md-4 mb-3">
            <h3 className="fw-bold">Department Management</h3>
            <p className="text-muted">Home / Settings / Department Management</p>
          </div>

          {/* Right Section: Button & Search */}
          <div className="col-12 col-md-8 d-flex flex-column flex-md-row justify-content-md-end align-items-md-center gap-3">
            <button
              className="btn btn-primary px-4 py-2"
              onClick={() => navigate("/addDepartment")}
            >
              Add Department
            </button>
            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={handleSearch}
              className="form-control"
              style={{ maxWidth: "300px", borderRadius: "6px" }}
            />
          </div>
        </div>


        {/* Table */}
        <div className="table-responsive mt-5">
          <table className="table table-bordered text-center align-middle table-striped">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>Hospital ID</th>
                <th>Created At</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {departments.length > 0 ? (
                departments.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.description || "-"}</td>
                    <td>{item.hospitalId}</td>
                    <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <button
                          className="btn p-1"
                          title="Edit"
                          onClick={() => navigate(`/editDepartment/${item.id}`)}
                        >
                          <i className="fa-regular fa-pen-to-square text-success" />
                        </button>
                        <button
                          className="btn p-1"
                          title="Delete"
                          onClick={() => handleDeleteClick(item.id)}
                        >
                          <i className="fa-regular fa-trash-can text-danger" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No departments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <nav aria-label="Page navigation" className="mt-4">
          <ul className="pagination justify-content-center flex-wrap">
            <li className={`page-item mb-4 ${pagination.currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link text-secondary"
                onClick={() => handlePageChange(pagination.currentPage - 1)}
              >
                Prev
              </button>
            </li>

            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((num) => (
              <li key={num} className="page-item mx-1">
                <button
                  className={`page-link rounded text-dark fw-semibold ${pagination.currentPage === num ? "text-white" : ""
                    }`}
                  style={{
                    backgroundColor:
                      pagination.currentPage === num ? "#0096d4" : "#e0e0e0",
                  }}
                  onClick={() => handlePageChange(num)}
                >
                  {num}
                </button>
              </li>
            ))}

            <li
              className={`page-item mb-4 ${pagination.currentPage === pagination.totalPages ? "disabled" : ""
                }`}
            >
              <button
                className="page-link text-secondary"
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

export default Department;
