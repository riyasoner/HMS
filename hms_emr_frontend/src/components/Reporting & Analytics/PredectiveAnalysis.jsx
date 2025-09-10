import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import ChartDataLabels from "chartjs-plugin-datalabels";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";

const PredictiveAnalysis = () => {
  const { get } = useApi();

  const [predictive, setPredictive] = useState({});
  const [days, setDays] = useState(30);

  const statusChartRef = useRef(null);
  const statusChartInstance = useRef(null);
  const trendChartRef = useRef(null);
  const trendChartInstance = useRef(null);
  const doctorChartRef = useRef(null);
  const doctorChartInstance = useRef(null);

  useEffect(() => {
    fetchPredictiveData();
  }, [days]);

  const fetchPredictiveData = async () => {
    try {
      const res = await get(`${endpoints.getPredictiveAnalytics}?days=${days}`);
      if (res.status) setPredictive(res.data);
    } catch (err) {
      console.log("Error fetching predictive analytics", err);
    }
  };

  // Status Breakdown Chart (Doughnut)
  useEffect(() => {
    if (!statusChartRef.current) return;
    if (statusChartInstance.current) statusChartInstance.current.destroy();

    const ctx = statusChartRef.current.getContext("2d");
    const labels = predictive?.statusBreakdown?.map(i => i.status) || ["No Data"];
    const values = predictive?.statusBreakdown?.map(i => i.count) || [1];
    const bgColors = ["#4a3aff", "#28a745", "#ffc107", "#dc3545"];

    statusChartInstance.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [{ data: values, backgroundColor: bgColors }],
      },
      options: {
        responsive: true,
        plugins: {
          datalabels: {
            formatter: (val, ctx) => {
              const total = ctx.chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
              return ((val / total) * 100).toFixed(1) + "%";
            },
            color: "#fff",
            font: {
              weight: "bold",
              size: 14,
            },
          },
          legend: { position: "bottom" },
        },
      },
      plugins: [ChartDataLabels],
    });
  }, [predictive]);

  // Daily Trend Chart (Line)
  useEffect(() => {
    if (!trendChartRef.current) return;
    if (trendChartInstance.current) trendChartInstance.current.destroy();

    const ctx = trendChartRef.current.getContext("2d");
    const labels = predictive?.dailyTrend?.map(i => i.date) || [];
    const values = predictive?.dailyTrend?.map(i => i.count) || [];

    trendChartInstance.current = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Daily Appointments",
            data: values,
            borderColor: "#007bff",
            backgroundColor: "rgba(0,123,255,0.2)",
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true, position: "top" },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
    });
  }, [predictive]);

  // Doctor Load Chart (Bar)
  useEffect(() => {
    if (!doctorChartRef.current) return;
    if (doctorChartInstance.current) doctorChartInstance.current.destroy();

    const ctx = doctorChartRef.current.getContext("2d");
    const labels = predictive?.doctorLoad?.map(i => `Dr. #${i.doctorId}`) || [];
    const values = predictive?.doctorLoad?.map(i => i.count) || [];

    doctorChartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Appointments",
            data: values,
            backgroundColor: "#6f42c1",
            borderRadius: 8,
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
  }, [predictive]);

  return (
    <div className="p-4 bg-white rounded-3">
      <h4 className="fw-bold mb-3">Predictive Analytics Overview</h4>

      {/* Days input */}
      <div className="d-flex flex-wrap gap-3 mb-4 align-items-end">
        <div>
          <label className="form-label fw-bold">Enter Days</label>
          <input
            type="number"
            className="form-control"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            placeholder="e.g. 30"
          />
        </div>
        <button className="btn btn-primary" onClick={fetchPredictiveData}>
          Load Data
        </button>
      </div>

      {/* KPI */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="bg-light border shadow-sm p-4 rounded text-center">
            <h6 className="text-muted">Total Appointments</h6>
            <h2 className="fw-bold text-primary">{predictive?.totalAppointments || 0}</h2>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="shadow-sm p-4 rounded-3 h-100 d-flex flex-column">
            <h6 className="mb-3 text-center">Status Breakdown</h6>
            <canvas ref={statusChartRef} style={{ height: "300px" }}></canvas>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="shadow-sm p-4 rounded-3 h-100 d-flex flex-column">
            <h6 className="mb-3 text-center">Daily Appointment Trend</h6>
            <canvas ref={trendChartRef} style={{ height: "300px" }}></canvas>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="shadow-sm p-4 rounded-3 h-100 d-flex flex-column">
            <h6 className="mb-3 text-center">Doctor Load</h6>
            <canvas ref={doctorChartRef} style={{ height: "300px" }}></canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalysis;
