import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { confirmAlert } from "react-confirm-alert";

function Payroll() {
  const navigate = useNavigate()
  const [payrolls, setPayrolls] = useState([]);
  const { get, del } = useApi()
  useEffect(() => {
    fetchPayRoll()
  }, [])
  const fetchPayRoll = async () => {
    try {
      const response = await get(endpoints.getPayrolls)
      setPayrolls(response.data)

    } catch (error) {
      console.log("Error Fetching Payroll")

    }
  }

 

  const deletePayroll = async (id) => {
    try {
      const res = await del(`${endpoints.deletePayroll}/${id}`);
      toast.success(res.message);
      setPayrolls((prev) => prev.filter((item) => item.id !== id));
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
          onClick: () => deletePayroll(id),
        },
        {
          label: "No",
        },
      ],
    });
  };

  const handleView = (id) => {
    console.log("View:", id);
    // TODO: Show modal or navigate to detailed view
  };

  return (
<div className="container p-4">
  <div className="bg-white p-4 rounded-3 shadow-sm">
    {/* Header */}
    <div className="d-flex flex-wrap justify-content-between align-items-start mt-4">
      {/* Left Section */}
      <div className="col-12 col-md-4 mb-3">
        <h3 className="fw-bold">Payroll Management</h3>
        <p className="text-muted">Home / HR / Payroll Management</p>
      </div>

      {/* Right Section: Button (Search optional) */}
      <div className="col-12 col-md-8 d-flex flex-column flex-md-row justify-content-md-end align-items-md-center gap-3">
        <button
          className="btn btn-primary px-4 py-2"
          onClick={() => navigate("/addpayroll")}
        >
          Add Payroll
        </button>

        {/* Optional Search Field */}
        {/* <input
          type="text"
          placeholder="Search by staff name..."
          className="form-control"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: "300px", borderRadius: "6px" }}
        /> */}
      </div>
    </div>

    {/* Table */}
    <div className="table-responsive mt-5">
      <table className="table table-bordered table-striped text-center align-middle">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Staff Name</th>
            <th>Basic Salary</th>
            <th>Deductions</th>
            <th>Additions</th>
            <th>Final Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {payrolls.length > 0 ? (
            payrolls.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.staff?.fullName || "-"}</td>
                <td>₹{item.basicSalary || 0}</td>
                <td>₹{item.deductions || 0}</td>
                <td>₹{item.additions || 0}</td>
                <td>₹{item.finalSalary || 0}</td>
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    <button
                      className="btn p-1"
                      title="Edit"
                      onClick={() => navigate(`/editpayroll/${item.id}`)}
                    >
                      <i className="fa-regular fa-pen-to-square text-warning fs-5" />
                    </button>
                    <button
                      className="btn p-1"
                      title="Delete"
                      onClick={() => handleDeleteClick(item.id)}
                    >
                      <i className="fa-regular fa-trash-can text-danger fs-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-muted py-4">
                No payroll records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* Optional Pagination (if needed) */}
    {/* <nav className="mt-4">
      <ul className="pagination justify-content-center flex-wrap">
        ...
      </ul>
    </nav> */}
  </div>
</div>


  );
}

export default Payroll;
