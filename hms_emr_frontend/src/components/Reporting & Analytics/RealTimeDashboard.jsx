import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const RealTimeDashboard = () => {
  const activeUsersChartRef = useRef(null);
  const averageViewsChartRef = useRef(null);
  const bedChartRef = useRef(null);
  const bedChartInstance = useRef(null);

  const testStatusChartRef = useRef(null);
  const testStatusChartInstance = useRef(null);

  const [bedSummary, setBedSummary] = useState({});
  const [testStatusData, setTestStatusData] = useState([]);
  const [fromDate, setFromDate] = useState("2025-01-01");
  const [toDate, setToDate] = useState("2025-06-30");
  const [predictive, setPredictive] = useState({});
  const predictiveChartRef = useRef(null);
  const predictiveChartInstance = useRef(null);
  const [predictiveDays, setPredictiveDays] = useState(30);
  const [pharmacySummary, setPharmacySummary] = useState([]);
  const [startDate, setStartDate] = useState("2025-01-01");
  const [endDate, setEndDate] = useState("2025-06-27");
  const pharmacyChartRef = useRef(null);
  const pharmacyChartInstance = useRef(null);
  const [orderSummary, setOrderSummary] = useState(null)
  const [patientFlow, setPatientFlow] = useState(null)
  const activeUsersChartInstance = useRef(null); // Track chart
  const [revenueTrends, setRevenueTrends] = useState(null)

  const revenueTrendChartRef = useRef(null);

  const { get } = useApi();

  useEffect(() => {
    fetchPharmacySummary();
    fetchProcurement();
    fetchPatientFlow();
    fetchRevenue();
    fetchBedSummary();

  }, []);

  const fetchPharmacySummary = async () => {
    try {
      const queryParams = `?startDate=${startDate}&endDate=${endDate}`;
      const response = await get(`${endpoints.getPharmacyBillingSummary}${queryParams}`);
      if (response.status) {
        setPharmacySummary(response.data);
        console.log("Pharmacy Summary", response.data)
      }
    } catch (error) {
      console.log("Error fetching pharmacy summary:", error);
    }
  };


  const fetchPatientFlow = async () => {
    try {
      const response = await get(endpoints.getWeeklyPatientFlow);
      setPatientFlow(response.data)
      console.log("Fetching Patient Flow", response.data)

    } catch (error) {
      console.log("Error Fetching Patient Flow", error)

    }
  }

  const fetchProcurement = async () => {
    try {
      const res = await get(endpoints.getDashboardSummary)
      setOrderSummary(res || {})

    } catch (error) {
      console.log("Error Fetching Procurement Summary", error)

    }
  }










  useEffect(() => {
    fetchPredictiveAnalytics();
  }, [predictiveDays]);

  const fetchPredictiveAnalytics = async () => {
    try {
      const response = await get(`${endpoints.getPredictiveAnalytics}?days=${predictiveDays}`);
      setPredictive(response.data);
      console.log("Predictive", response.data);
    } catch (error) {
      console.log("Error Fetching PredictiveAnalytics", error);
    }
  };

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
  const fetchRevenue = async () => {
    try {
      const response = await get(endpoints.getRevenueTrends);
      setRevenueTrends(response.data)
      console.log("Fetching Revenue Trends", response.data)

    } catch (error) {
      console.log("Error Fetching Revenue Trends", error)

    }
  }

  useEffect(() => {
    fetchTestStatusData();
  }, [fromDate, toDate]);

  // useEffect(() => {
  //   if (activeUsersChartRef.current) {
  //     const ctx = activeUsersChartRef.current.getContext("2d");
  //     new Chart(ctx, {
  //       type: "line",
  //       data: {
  //         labels: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
  //         datasets: [
  //           {
  //             label: "Active Users",
  //             data: [4000, 800, 1150, 600, 1800, 3000, 2500],
  //             borderColor: "#007bff",
  //             backgroundColor: "rgba(0, 123, 255, 0.2)",
  //             fill: true,
  //             tension: 0.3,
  //             pointBackgroundColor: "#007bff",
  //             pointBorderColor: "#fff",
  //             pointRadius: 5,
  //           },
  //         ],
  //       },
  //       options: {
  //         responsive: true,
  //         plugins: {
  //           legend: { display: false },
  //         },
  //         scales: {
  //           y: { beginAtZero: true },
  //         },
  //       },
  //     });
  //   }

  //   if (averageViewsChartRef.current) {
  //     const ctx1 = averageViewsChartRef.current.getContext("2d");
  //     new Chart(ctx1, {
  //       type: "bar",
  //       data: {
  //         labels: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
  //         datasets: [
  //           {
  //             label: "Average Views",
  //             data: [1500, 700, 1800, 1000, 2313, 500, 1400],
  //             backgroundColor: [
  //               "#f0e5fc",
  //               "#f0e5fc",
  //               "#f0e5fc",
  //               "#f0e5fc",
  //               "#962dff",
  //               "#f0e5fc",
  //               "#f0e5fc",
  //             ],
  //             borderRadius: 5,
  //           },
  //         ],
  //       },
  //       options: {
  //         responsive: true,
  //         plugins: {
  //           legend: { display: false },
  //         },
  //         scales: {
  //           y: { beginAtZero: true },
  //         },
  //       },
  //     });
  //   }
  // }, []);

  // useEffect(() => {
  //   if (bedChartRef.current && bedSummary) {
  //     if (bedChartInstance.current) {
  //       bedChartInstance.current.destroy();
  //     }

  //     const ctx3 = bedChartRef.current.getContext("2d");
  //     bedChartInstance.current = new Chart(ctx3, {
  //       type: "doughnut",
  //       data: {
  //         labels: ["Available", "Occupied", "Maintenance", "Cleaning"],
  //         datasets: [
  //           {
  //             data: [
  //               bedSummary.available || 0,
  //               bedSummary.occupied || 0,
  //               bedSummary.maintenance || 0,
  //               bedSummary.cleaning || 0,
  //             ],
  //             backgroundColor: ["#4a3aff", "#c6d2fd", "#ffc107", "#f44336"],
  //           },
  //         ],
  //       },
  //       options: {
  //         responsive: true,
  //         maintainAspectRatio: false,
  //       },
  //     });
  //   }
  // }, [bedSummary]);

  // useEffect(() => {
  //   if (testStatusChartRef.current) {
  //     if (testStatusChartInstance.current) {
  //       testStatusChartInstance.current.destroy();
  //     }

  //     const ctx = testStatusChartRef.current.getContext("2d");

  //     const hasValidData = testStatusData.length > 0;

  //     const labels = hasValidData ? testStatusData.map(item => item.label) : ["No Data"];
  //     const values = hasValidData ? testStatusData.map(item => item.value) : [1];

  //     testStatusChartInstance.current = new Chart(ctx, {
  //       type: "pie",
  //       data: {
  //         labels,
  //         datasets: [
  //           {
  //             data: values,
  //             backgroundColor: [
  //               "#4a3aff", "#28a745", "#ffc107", "#dc3545", "#6f42c1", "#00bcd4"
  //             ],
  //           },
  //         ],
  //       },
  //       options: {
  //         responsive: true,
  //         plugins: {
  //           legend: {
  //             position: "bottom",
  //           },
  //         },
  //       },
  //     });
  //   }
  // }, [testStatusData]);

  // useEffect(() => {
  //   if (predictiveChartRef.current) {
  //     if (predictiveChartInstance.current) {
  //       predictiveChartInstance.current.destroy();
  //     }

  //     const ctx = predictiveChartRef.current.getContext("2d");

  //     const hasValidData =
  //       predictive?.statusBreakdown && predictive.statusBreakdown.length > 0;

  //     const labels = hasValidData
  //       ? predictive.statusBreakdown.map((item) => item.status)
  //       : ["No Data"];

  //     const values = hasValidData
  //       ? predictive.statusBreakdown.map((item) => item.count)
  //       : [1];

  //     const backgroundColor = hasValidData
  //       ? ["#4a3aff", "#28a745", "#ffc107", "#dc3545", "#6f42c1", "#00bcd4"]
  //       : ["#d3d3d3"];

  //     predictiveChartInstance.current = new Chart(ctx, {
  //       type: "pie",
  //       data: {
  //         labels,
  //         datasets: [
  //           {
  //             data: values,
  //             backgroundColor,
  //           },
  //         ],
  //       },
  //       options: {
  //         responsive: true,
  //         plugins: {
  //           legend: {
  //             position: "bottom",
  //           },
  //         },
  //       },
  //     });
  //   }
  // }, [predictive]);
  useEffect(() => {
    if (pharmacyChartRef.current) {
      if (pharmacyChartInstance.current) {
        pharmacyChartInstance.current.destroy();
      }

      const ctx = pharmacyChartRef.current.getContext("2d");
      const labels = pharmacySummary.map(item => item.date);
      const values = pharmacySummary.map(item => parseFloat(item.totalSales));

      pharmacyChartInstance.current = new Chart(ctx, {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Pharmacy Sales (₹)",
              data: values,
              borderColor: "#28a745",
              backgroundColor: "rgba(40,167,69,0.2)",
              fill: true,
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: "bottom" },
          },
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: "₹ Sales",
              },
            },
          },
        },
      });
    }
  }, [pharmacySummary]);

  useEffect(() => {
    const ctx = activeUsersChartRef.current?.getContext("2d");

    if (!ctx) return;

    // Default data
    let chartLabels = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
    let chartData = [4000, 800, 1150, 600, 1800, 3000, 2500];

    if (patientFlow && patientFlow.data) {
      chartData = patientFlow.data.map(item => item.count);
      chartLabels = patientFlow.data.map(item => item.day.substring(0, 3).toUpperCase());
    }

    // Destroy existing chart if exists
    if (activeUsersChartInstance.current) {
      activeUsersChartInstance.current.destroy();
    }

    // Create new chart
    activeUsersChartInstance.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: chartLabels,
        datasets: [
          {
            label: "Active Users",
            data: chartData,
            borderColor: "#007bff",
            backgroundColor: "rgba(0, 123, 255, 0.2)",
            fill: true,
            tension: 0.3,
            pointBackgroundColor: "#007bff",
            pointBorderColor: "#fff",
            pointRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  }, [patientFlow]);

 useEffect(() => {
  const ctx = revenueTrendChartRef.current?.getContext("2d");
  if (!ctx) return;

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  let labels = ["Feb 2025", "Mar 2025", "Apr 2025"];
  let incomeData = [599, 1200, 1500];
  let expenseData = [0, 200, 300];
  let profitData = [599, 1000, 1200];

  if (revenueTrends?.data?.length > 0) {
    labels = revenueTrends.data.map(item => {
      const [year, month] = item.month.split("-");
      return `${monthNames[parseInt(month) - 1]} ${year}`;
    });
    incomeData = revenueTrends.data.map(item => item.income || 0);
    expenseData = revenueTrends.data.map(item => item.expense || 0);
    profitData = revenueTrends.data.map(item => item.profit || 0);
  }

  if (window.revenueTrendChart) {
    window.revenueTrendChart.destroy();
  }

  window.revenueTrendChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Income (₹)",
          data: incomeData,
          backgroundColor: "#4caf50",
        },
        {
          label: "Expense (₹)",
          data: expenseData,
          backgroundColor: "#f44336",
        },
        {
          label: "Profit (₹)",
          data: profitData,
          backgroundColor: "#2196f3",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "top" },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (value) => `₹${value}`,
          },
        },
      },
    },
  });
}, [revenueTrends]);








  return (
    <div className="container p-4">
      <div className="bg-white p-4 rounded-3">
        {/* Header */}
        <div className="row heading d-flex justify-content-between">
          <div className="head col-md-10">
            <h2 className="fw-bold">Real-Time Analytics Dashboard</h2>
            <p>Home / Analytics / Real-Time Analytics Dashboard</p>
          </div>
          <div className="col-md-2">
            <input
              type="text"
              className="form-control p-3 border-secondary"
              placeholder="Search..."
              style={{ height: 50 }}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="dashboard-container mb-4">
          <h4 className="mt-4">Filter</h4>
          <hr />
          <div className="row">
            <div className="col-md-4">
              <select className="form-select p-3 mt-2 border-secondary">
                <option selected="">Date Range</option>
                <option>Last 7 Days</option>
                <option>Last Month</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select p-3 mt-2 border-secondary">
                <option selected="">Departments</option>
                <option>Cardiology</option>
                <option>Orthopedics</option>
              </select>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="row">
          <h4 className="mt-3">KPIs</h4>
          <div className="col-md-3">
            <div className="kpi-box mt-2">
              <h3>{orderSummary?.totalPatients || 0}</h3>
              <p>Patient Flow</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="kpi-box mt-2">
              <h3>{orderSummary?.totalAppointments || 0}</h3>
              <p>Total Appointments</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="kpi-box mt-2">
              <h3>{orderSummary?.bed || 0}</h3>
              <p>Available Beds</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="kpi-box mt-2">
              <h3>{orderSummary?.telemedicineAppointments || 0}</h3>
              <p>Telemedicine</p>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="row mt-5">
          <div className="col-md-6">
            <h5 className="mb-4">Patient Flow Chart</h5>
            <div className="shadow-sm p-4 rounded-3">
              <div className="d-flex justify-content-between">
                <div className="texthead">
                  <h6 className="text-muted">Active users</h6>
                  <h2 className="fw-bold">6,345</h2>
                </div>
                <div className="text">
                  <p className="mt-3 text-success fw-bold">
                    1.3% <i className="fa-solid fa-circle" /> <br />
                    <span className="text-muted">VS LAST WEEK</span>
                  </p>
                </div>
              </div>
              <hr />
              <canvas ref={activeUsersChartRef} />
            </div>
          </div>
          <div className="col-md-6">
            <h5 className="mb-4">Revenue Trends</h5>
            <div className="p-4 shadow-sm rounded-3">
              <div className="d-flex justify-content-between">
                <div>
                  <p className="text-muted">Financial Overview</p>
                  <h5 className="fw-bold">Revenue vs Expense</h5>
                </div>
                <div>
                  <select
                    className="form-select rounded-pill px-5"
                    style={{ backgroundColor: "#f8f8ff", border: "none" }}
                    disabled // placeholder if you want to enable in future
                  >
                    <option selected="">Monthly</option>
                  </select>
                </div>
              </div>
              <hr />
              <canvas ref={revenueTrendChartRef} />
            </div>
          </div>

        </div>

        {/* Bed Allocation */}
        {/* Charts Row for Bed Allocation and Test Status */}
        {/* <div className="row mt-5"> */}
        {/* Bed Allocation */}
        {/* <div className="col-md-6">
            <h5 className="mb-4">Resource Utilization</h5>
            <div className="shadow-sm p-4 rounded-3">
              <h6 className="text-muted">Statistics</h6>
              <h5 className="fw-bold">Bed Allocation</h5>
              <hr />
              <div className="d-flex justify-content-center">
                <canvas ref={bedChartRef} width={300} height={300} />
              </div>
            </div>
          </div> */}

        {/* Test Status Chart */}
        {/* <div className="col-md-6">
            <h5 className="mb-4">Test Status Distribution</h5>
            <div className="mb-3 d-flex gap-3">
              <div className="flex-fill">
                <label className="form-label fw-bold">From Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>
              <div className="flex-fill">
                <label className="form-label fw-bold">To Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </div>
            </div>
            <div
              className="shadow-sm p-4 rounded-3 d-flex justify-content-center align-items-center"
              style={{ minHeight: 300 }}
            >
              <canvas ref={testStatusChartRef} width={250} height={250} />
            </div>

          </div> */}
        {/* </div> */}

        {/* Predictive Analytics Pie Chart */}
        {/* <div className="mb-4 d-flex gap-3 align-items-end">
          <div>
            <label className="form-label fw-bold">Enter Days</label>
            <input
              type="number"
              className="form-control"
              value={predictiveDays}
              onChange={(e) => setPredictiveDays(e.target.value)}
              placeholder="e.g. 30"
            />
          </div>
          <div>
            <button
              className="btn btn-primary"
              onClick={fetchPredictiveAnalytics}
            >
              Load Predictive Data
            </button>
          </div>
        </div> */}


        {/* <div className="col-md-6 mt-5">
          <h5 className="mb-4">Predictive Appointment Status</h5>
          <div
            className="shadow-sm p-4 rounded-3 d-flex justify-content-center align-items-center"
            style={{ minHeight: 300 }}
          >
            {predictive?.statusBreakdown?.length > 0 ? (
              <canvas ref={predictiveChartRef} width={250} height={250} />
            ) : (
              <p className="text-muted">No predictive analytics data available</p>
            )}
          </div>
        </div> */}

        <div className="mb-4 d-flex gap-3 align-items-end">
          <div>
            <label className="form-label fw-bold">Start Date</label>
            <input
              type="date"
              className="form-control"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div>
            <label className="form-label fw-bold">End Date</label>
            <input
              type="date"
              className="form-control"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div>
            <button className="btn btn-primary" onClick={fetchPharmacySummary}>
              Load Pharmacy Summary
            </button>
          </div>
        </div>

        <div className="col-md-6 mt-3">


          <h5 className="mb-4">Pharmacy Billing Summary</h5>
          <div
            className="shadow-sm p-4 rounded-3 d-flex justify-content-center align-items-center"
            style={{ minHeight: 300 }}
          >
            {pharmacySummary.length > 0 ? (
              <canvas ref={pharmacyChartRef} width={300} height={300} />
            ) : (
              <p className="text-muted">No pharmacy billing data available</p>
            )}
          </div>
        </div>



      </div>
    </div>
  );
};

export default RealTimeDashboard;
