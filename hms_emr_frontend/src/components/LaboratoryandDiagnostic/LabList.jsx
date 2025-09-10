import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { confirmAlert } from "react-confirm-alert";

const LabList = () => {
    const { get, del } = useApi();
    const navigate = useNavigate();

    const [labs, setLabs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalLabs, setTotalLabs] = useState(0);
    const itemsPerPage = 5;

    useEffect(() => {
        fetchLabs();
    }, [currentPage, search]);

    const fetchLabs = async () => {
        try {
            const response = await get(`${endpoints.getAllLabs}?page=${currentPage}&limit=${itemsPerPage}&search=${search}`);

            if (response.status) {
                setLabs(response.data);  // ✅ Set lab data
                setTotalLabs(response.pagination.total);  // ✅ Set total labs
                setTotalPages(response.pagination.totalPages);  // ✅ Set total pages
            } else {
                setError(response.message || "Failed to fetch labs");
            }
        } catch (err) {
            setError("Error fetching labs");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
       
            try {
                const response = await del(`${endpoints.deleteLab}/${id}`);
                if (response.status) {
                    toast.success("Lab deleted successfully!");

                    // ✅ Reset the list to the first page after deletion
                    setCurrentPage(1);
                    fetchLabs();
                } else {
                    toast.error(response.message);
                }
            } catch (error) {
                console.error("Error deleting lab:", error);
                toast.error("Failed to delete lab.");
            }
        
    };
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

    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
          setCurrentPage(pageNumber);
        }
      };
    
    return (
        <div className="container mt-5 bg-white p-4">
  <ToastContainer />

  {/* Header Section */}
  <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
    <h3 className="fw-bold mb-2 mb-md-0">🧪 Lab List</h3>
    <button
      className="btn btn-primary px-4 py-2"
      onClick={() => navigate("/labmodule/createLab")}
    >
      + Create Lab
    </button>
  </div>

  {/* Search Bar */}
  <div className="mb-3">
    <input
      type="text"
      placeholder="🔍 Search labs..."
      className="form-control shadow-sm"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  {/* Table or Loader/Error */}
  {loading ? (
    <div className="text-center py-5 fs-5">Loading...</div>
  ) : error ? (
    <div className="text-danger text-center py-3">{error}</div>
  ) : (
    <div className="table-responsive">
      <table className="table table-hover align-middle table-striped">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Lab Name</th>
            <th>Lab ID</th>
            <th>Contact</th>
            <th>Email</th>
            <th>Password</th>
            <th>Lab Type</th>
            <th>Operating Hours</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {labs.length > 0 ? (
            labs.map((lab, index) => (
              <tr key={lab.id}>
                <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                <td>{lab.labName}</td>
                <td>{lab.labId}</td>
                <td>{lab.contact}</td>
                <td>{lab.email}</td>
                <td>{lab.password}</td>
                <td>{lab.labType}</td>
                <td>{lab.operatingHours}</td>
                <td className="text-center">
                  <button
                    className="btn btn-sm btn-outline-warning me-2"
                    onClick={() =>
                      navigate(`/labmodule/createLab`, { state: { labId: lab.id } })
                    }
                  >
                    <FaEdit className="me-1" />
                    
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteClick(lab.id)}
                  >
                    <FaTrash className="me-1" />
                   
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" className="text-center text-muted py-4">
                No labs found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <nav className="d-flex justify-content-center mt-4">
        <ul className="pagination">
          <li className="page-item mx-1">
            <button
              className="page-link"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Prev
            </button>
          </li>
          {[...Array(totalPages)].map((_, index) => (
            <li className="page-item mx-1" key={index + 1}>
              <button
                className={`page-link ${currentPage === index + 1 ? "active text-white" : ""}`}
                onClick={() => handlePageChange(index + 1)}
                style={{
                  backgroundColor: currentPage === index + 1 ? "#0d6efd" : "#f8f9fa",
                  border: "1px solid #ced4da",
                }}
              >
                {index + 1}
              </button>
            </li>
          ))}
          <li className="page-item mx-1">
            <button
              className="page-link"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )}
</div>

    );
};

export default LabList;
