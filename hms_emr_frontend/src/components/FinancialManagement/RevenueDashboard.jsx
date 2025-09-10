import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import useApi from "../../hooks/useApi";
import { toast } from "react-toastify";
import endpoints from "../../api/endPoints";

const RevenueDashboard = () => {
  const { get } = useApi();
  const [claimSummary, setClaimSummary] = useState({
    approved: 0,
    denied: 0,
    pending: 0,
    rejected: 0,
    totalClaims: 0,
  });
  const [incomeExpense, setIncomeExpense] = useState({});
  const incomeExpenseChartRef = useRef(null);
  const revenueBreakdownChartRef = useRef(null);
  const incomeExpenseChartInstance = useRef(null);
  const revenueBreakdownChartInstance = useRef(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await get(endpoints.getClaimSummary);
        setClaimSummary(response.data);
        console.log("Summary", response.data);
      } catch (error) {
        console.log("Error fetching Claim Summary", error);
      }
    };

    const fetchIncomeExpenseSummary = async () => {
      try {
        const res = await get(endpoints.getIncomeExpenseSummary);
        setIncomeExpense(res?.data || []);
        console.log("Income Expense", res?.data);
      } catch (error) {
        console.log("Error fetching Income Expense Summary", error);
      }
    };

    fetchSummary();
    fetchIncomeExpenseSummary();
  }, []);

  useEffect(() => {
    if (incomeExpenseChartInstance.current) {
      incomeExpenseChartInstance.current.destroy();
    }

    if (revenueBreakdownChartInstance.current) {
      revenueBreakdownChartInstance.current.destroy();
    }

    // Prepare dynamic data
    const incomeExpenseData = incomeExpense?.data || [];

    const labels = incomeExpenseData.length
      ? incomeExpenseData.map((item) => {
          const date = new Date(item.month + "-01");
          return date.toLocaleString("default", {
            month: "short",
            year: "2-digit",
          });
        })
      : ["Feb '25", "Mar '25", "Apr '25"];

    const incomeData = incomeExpenseData.length
      ? incomeExpenseData.map((item) => item.income)
      : [599, 750, 980];

    const expenseData = incomeExpenseData.length
      ? incomeExpenseData.map((item) => item.expense)
      : [0, 200, 250];

    // Income vs Expense Chart
    if (incomeExpenseChartRef.current) {
      incomeExpenseChartInstance.current = new Chart(
        incomeExpenseChartRef.current,
        {
          type: "bar",
          data: {
            labels: labels,
            datasets: [
              {
                label: "Income",
                data: incomeData,
                backgroundColor: "#4a3aff",
                borderRadius: 5,
              },
              {
                label: "Expenses",
                data: expenseData,
                backgroundColor: "#c893fd",
                borderRadius: 5,
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: true,
              },
              tooltip: {
                enabled: true,
                backgroundColor: "black",
                titleColor: "white",
                bodyColor: "white",
                callbacks: {
                  label: (tooltipItem) =>
                    `₹ ${tooltipItem.raw?.toLocaleString()}`,
                },
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: function (value) {
                    return "₹" + value;
                  },
                },
              },
            },
          },
        }
      );
    }

    // Static Pie Chart
    if (revenueBreakdownChartRef.current) {
      revenueBreakdownChartInstance.current = new Chart(
        revenueBreakdownChartRef.current,
        {
          type: "pie",
          data: {
            labels: [
              "Product A",
              "Product B",
              "Product C",
              "Product D",
              "Product E",
            ],
            datasets: [
              {
                data: [30, 25, 20, 15, 10],
                backgroundColor: [
                  "#4a3aff",
                  "#2d5bff",
                  "#93aafd",
                  "#c6d2fd",
                  "#e5eafc",
                ],
              },
            ],
          },
          options: { responsive: true },
        }
      );
    }

    return () => {
      if (incomeExpenseChartInstance.current) {
        incomeExpenseChartInstance.current.destroy();
      }
      if (revenueBreakdownChartInstance.current) {
        revenueBreakdownChartInstance.current.destroy();
      }
    };
  }, [incomeExpense]);

  return (
    <>
      <div className="container p-4">
        <div className="bg-white p-4 rounded-3">
          <div className="heading">
            <div className="row">
              <div className="col-md-8">
                <h2 className="fw-bold">Revenue Dashboard</h2>
                <p>Home / Financial Management / Revenue Dashboard</p>
              </div>
              <div className="head col-sm-6 col-md-4">
                <input
                  type="text"
                  className="form-control p-3 border-secondary"
                  placeholder="Search..."
                  style={{ height: 50 }}
                />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-5 mt-5">
            <h4>Filter</h4>
            <hr />
            <div className="row">
              <div className="col-md-4">
                <input
                  type="date"
                  className="form-control p-3 border-secondary my-1"
                />
              </div>
              <div className="col-md-4">
                <select className="form-select p-3 border-secondary">
                  <option selected="">Department</option>
                  <option>Finance</option>
                  <option>HR</option>
                  <option>IT</option>
                </select>
              </div>
            </div>
          </div>

          {/* Charts & Summary */}
          <div className="row mt-5">
            {/* Income vs Expense Chart */}
            <div className="col-md-5 my-1">
              <div className="shadow-sm p-4 rounded-3">
                <h6 className="text-muted">Statistics</h6>
                <h5 className="fw-bold">Income vs Expense Chart</h5>
                <canvas ref={incomeExpenseChartRef} />
              </div>
            </div>

            {/* Revenue Breakdown */}
            <div className="col-md-3 my-1">
              <div className="shadow-sm p-4 rounded-3">
                <h6 className="text-muted">Statistics</h6>
                <h5 className="fw-bold">Revenue Breakdown</h5>
                <hr />
                <canvas ref={revenueBreakdownChartRef} />
              </div>
            </div>

            {/* Claims Summary */}
            <div className="col-md-4">
              <div className="container mt-4">
                <h5 className="fw-bold">Claims Summary Widget</h5>
                <div className="claims-container">
                  <div className="row">
                    <div className="col-6 w-100 m-1">
                      <div className="claims-widget px-4">
                        <h3 className="mb-0">{claimSummary.totalClaims}</h3>
                        <p className="mb-0">Total Claims Submitted</p>
                      </div>
                    </div>
                    <div className="col-6 w-100 m-1">
                      <div className="claims-widget">
                        <h3 className="mb-0">{claimSummary.approved}</h3>
                        <p className="mb-0">Approved Claims</p>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-6 w-100 m-1">
                      <div className="claims-widget">
                        <h3 className="mb-0">{claimSummary.denied}</h3>
                        <p className="mb-0">Denied Claims</p>
                      </div>
                    </div>
                    <div className="col-6 w-100 m-1">
                      <div className="claims-widget">
                        <h3 className="mb-0">{claimSummary.pending}</h3>
                        <p className="mb-0">Pending Claims</p>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-6 w-100 m-1">
                      <div className="claims-widget">
                        <h3 className="mb-0">{claimSummary.rejected}</h3>
                        <p className="mb-0">Rejected Claims</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RevenueDashboard;
