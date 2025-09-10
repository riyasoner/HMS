import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const CustomReports = () => {
  const bedChartRef = useRef(null);
  const testStatusChartRef = useRef(null);
  const bedChartInstance = useRef(null);
  const testStatusChartInstance = useRef(null);

  const [bedSummary, setBedSummary] = useState({});
  const [testStatusData, setTestStatusData] = useState([]);
  const [fromDate, setFromDate] = useState("2025-01-01");
  const [toDate, setToDate] = useState("2025-06-30");

  const { get } = useApi();

  const fetchBedSummary = async () => {
    try {
      const response = await get(`${endpoints.getBedSummary}`);
      setBedSummary(response.data);
    } catch (error) {
      console.log("Error Fetching Bed Summary", error);
    }
  };

  const fetchTestStatusData = async () => {
    try {
      const queryParams = `?groupBy=status&fromDate=${fromDate}&toDate=${toDate}`;
      const response = await get(`${endpoints.getTestPieChartData}${queryParams}`);
      if (response.status) {
        setTestStatusData(response.data);
      }
    } catch (error) {
      console.log("Error fetching test status data:", error);
    }
  };

  useEffect(() => {
    fetchBedSummary();
  }, []);

  useEffect(() => {
    fetchTestStatusData();
  }, [fromDate, toDate]);

  useEffect(() => {
    if (bedChartRef.current && bedSummary) {
      if (bedChartInstance.current) bedChartInstance.current.destroy();
      const ctx = bedChartRef.current.getContext("2d");

      bedChartInstance.current = new Chart(ctx, {
        type: "doughnut",
        data: {
          labels: ["Available", "Occupied", "Maintenance", "Cleaning"],
          datasets: [
            {
              data: [
                bedSummary.available || 0,
                bedSummary.occupied || 0,
                bedSummary.maintenance || 0,
                bedSummary.cleaning || 0,
              ],
              backgroundColor: ["#4a3aff", "#c6d2fd", "#ffc107", "#f44336"],
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
            },
          },
        },
      });
    }
  }, [bedSummary]);

  useEffect(() => {
    if (testStatusChartRef.current) {
      if (testStatusChartInstance.current) testStatusChartInstance.current.destroy();
      const ctx = testStatusChartRef.current.getContext("2d");

      const hasData = testStatusData.length > 0;
      const labels = hasData ? testStatusData.map((item) => item.label) : ["No Data"];
      const values = hasData ? testStatusData.map((item) => item.value) : [1];

      testStatusChartInstance.current = new Chart(ctx, {
        type: "pie",
        data: {
          labels,
          datasets: [
            {
              data: values,
              backgroundColor: ["#4a3aff", "#28a745", "#ffc107", "#dc3545"],
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
            },
          },
        },
      });
    }
  }, [testStatusData]);

  return (
    <div className="container mt-5">
      <h3 className="fw-bold mb-4">Custom Reports</h3>

      <div className="row mb-4">
        <div className="col-md-3">
          <label className="form-label fw-bold">From Date</label>
          <input
            type="date"
            className="form-control"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label className="form-label fw-bold">To Date</label>
          <input
            type="date"
            className="form-control"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>
        <div className="col-md-3 d-flex align-items-end">
          <button className="btn btn-primary w-100" onClick={fetchTestStatusData}>
            Refresh Test Data
          </button>
        </div>
      </div>

      <div className="row">
        {/* Bed Summary Chart */}
        <div className="col-md-6">
          <h5 className="mb-3">Resource Utilization</h5>
          <div
            className="shadow-sm p-4 rounded-3 d-flex justify-content-center align-items-center"
            style={{ height: 320 }}
          >
            <canvas ref={bedChartRef} width={300} height={300} />
          </div>
          <div className="mt-3 text-center">
            <p>
              <strong>Total Beds:</strong> {bedSummary.total || 0}
            </p>
            <p>
              <strong>Available:</strong> {bedSummary.available || 0} |{" "}
              <strong>Occupied:</strong> {bedSummary.occupied || 0} |{" "}
              <strong>Maintenance:</strong> {bedSummary.maintenance || 0} |{" "}
              <strong>Cleaning:</strong> {bedSummary.cleaning || 0}
            </p>
          </div>
        </div>

        {/* Test Status Chart */}
        <div className="col-md-6">
          <h5 className="mb-3">Test Status Distribution</h5>
          <div
            className="shadow-sm p-4 rounded-3 d-flex justify-content-center align-items-center"
            style={{ height: 320 }}
          >
            <canvas ref={testStatusChartRef} width={300} height={300} />
          </div>
          <div className="mt-3 text-center">
            {testStatusData.map((item, index) => (
              <span key={index} className="me-3">
                <strong>{item.label}:</strong> {item.value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomReports;
