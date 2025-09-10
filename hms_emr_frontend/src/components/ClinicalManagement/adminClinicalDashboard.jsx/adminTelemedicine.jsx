// import { useEffect, useState } from "react";
// import ClinicalEmrHeader from "./adminClinicalEMrHeader";
// import moment from "moment";
// import { Calendar, momentLocalizer } from "react-big-calendar";
// import "react-big-calendar/lib/css/react-big-calendar.css";

// import { Tooltip } from "react-bootstrap";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import useApi from "../../../hooks/useApi";
// import endpoints from "../../../api/endPoints";

// const localizer = momentLocalizer(moment);

// const AdminTelemedicineScheduleModule = () => {
//   const [events, setEvents] = useState([]);
//   const [view, setView] = useState("daily");
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [tooltipData, setTooltipData] = useState(null);
//   const { get } = useApi();

//   useEffect(() => {
//     fetchAppointments();
//   }, [selectedDate, view]);

//   const fetchAppointments = async () => {
//     try {
//       const filterType = view === "month" ? "monthly" : view === "week" ? "weekly" : "daily";
//       const month = moment(selectedDate).format("MM");
//       const year = moment(selectedDate).format("YYYY");
//       const day = moment(selectedDate).format("DD");

//       const response = await get(`${endpoints.getTeleAppointmentsByAdmin}?filterType=${filterType}&month=${month}&year=${year}&day=${day}`);
//       console.log(response.data)

//       if (!response || !response.data || !Array.isArray(response.data)) {
//         setEvents([]);
//         return;
//       }
//       const appointments = response.data.map((appointment) => ({
//         id: appointment.id,
//          title: `${appointment?.patient?.fullName || "Unknown Patient"} - with Dr. ${appointment?.doctor?.fullName || "Unknown Doctor"} - ${appointment?.reasonForVisit || "No Reason"}`,
//         start: moment(appointment.appointmentDate).toDate(),
//         end: moment(appointment.appointmentDate).add(30, 'minutes').toDate(),
//         status: appointment.status,
//         doctorId: appointment.doctor.id,
//         notes: appointment.notes,
//         patientId: appointment.patient.id,
//       }));
//       setEvents(appointments);
//     } catch (error) {
//       console.error("Error fetching appointments:", error);
//       setEvents([]);
//     }
//   };

//   const eventPropGetter = () => {
//     return {
//       style: { backgroundColor: "#007bff", color: "white" }, 
//     };
//   };

//   const handleSelectEvent = (event) => {
//     setTooltipData({
//       title: event?.title,
//       time: `${moment(event.start).format("hh:mm A")} - ${moment(event.end).format("hh:mm A")}`,
//       notes: event.notes,
//     });
//   };

//   const handleViewChange = (newView) => setView(newView);
//   const handleNavigate = (direction) => {
//     const newDate = direction === "NEXT" ? moment(selectedDate).add(1, view).toDate() : moment(selectedDate).subtract(1, view).toDate();
//     setSelectedDate(newDate);
//   };

//   const CustomToolbar = () => {
//     return (
//       <div className="d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
//         <div className="btn-group">
//           <button className="btn btn-outline-primary" onClick={() => setSelectedDate(new Date())}>Today</button>
//           <button className="btn btn-outline-secondary" onClick={() => handleNavigate("PREV")}> <FaChevronLeft /> </button>
//           <button className="btn btn-outline-secondary" onClick={() => handleNavigate("NEXT")}> <FaChevronRight /> </button>
//         </div>
//         <h5 className="fw-bold text-dark mb-0">
//           {view === "day" ? moment(selectedDate).format("dddd, MMM D, YYYY") : moment(selectedDate).format("MMMM YYYY")}
//         </h5>
//         <div className="btn-group">
//           <button className={`btn ${view === "month" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => handleViewChange("month")}>Month</button>
//           <button className={`btn ${view === "week" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => handleViewChange("week")}>Week</button>
//           <button className={`btn ${view === "day" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => handleViewChange("day")}>Day</button>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="add-tele-schedule">
//       <div className="container">
//         <ClinicalEmrHeader />
//         <div className="tele-schedule-module-sec mt-4">
//           <div className="p-4 rounded-3 shadow-sm bg-white">
//             <h2 className="fw-bold">Telemedicine Schedule Appointment</h2>
//             <p>Home / Telemedicine Schedule Appointment</p>
//             <div className="p-3 border rounded shadow-sm bg-white position-relative">
//               <Calendar
//                 localizer={localizer}
//                 events={events}
//                 startAccessor="start"
//                 endAccessor="end"
//                 selectable
//                 defaultView={view}
//                 date={selectedDate}
//                 onNavigate={setSelectedDate}
//                 view={view}
//                 onView={setView}
//                 style={{ height: 600 }}
//                 eventPropGetter={eventPropGetter}
//                 onSelectEvent={handleSelectEvent}
//                 components={{ toolbar: CustomToolbar}} 

//               />
//               {tooltipData && (
//                 <Tooltip className="custom-tooltip" show>
//                   <div>
//                     <strong>{tooltipData?.title}</strong>
//                     <p>{tooltipData.time}</p>
//                     <p>{tooltipData.notes}</p>
//                   </div>
//                 </Tooltip>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminTelemedicineScheduleModule;
import { useEffect, useState } from "react";
import ClinicalEmrHeader from "./adminClinicalEMrHeader";
import moment from "moment";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";

const AdminTelemedicineScheduleModule = () => {
  const [appointments, setAppointments] = useState([]);
  const { get } = useApi();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await get(endpoints.getTeleAppointmentsByAdmin);
      console.log(response.data);

      if (!response || !response.data || !Array.isArray(response.data)) {
        setAppointments([]);
        return;
      }

      const formatted = response.data.map((appointment) => ({
        id: appointment.id,
        patientName: appointment?.patient?.fullName || "Unknown Patient",
        doctorName: appointment?.doctor?.fullName || "Unknown Doctor",
        reason: appointment?.reasonForVisit || "No Reason",
        date: moment(appointment.appointmentDate).format("YYYY-MM-DD"),
        time: `${appointment.startTime || "N/A"} - ${appointment.endTime || "N/A"}`,
        status: appointment.status,
        notes: appointment.notes || "No notes available",
      }));

      setAppointments(formatted);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setAppointments([]);
    }
  };

  return (
    <div className="add-tele-schedule">
      <div className="container">
        <ClinicalEmrHeader />
        <div className="tele-schedule-module-sec mt-4">
          <div className="p-4 rounded-3 shadow-sm bg-white">
            <h2 className="fw-bold">Telemedicine Schedule Appointment</h2>
            <p>Home / Telemedicine Schedule Appointment</p>

            {appointments.length === 0 ? (
              <p className="text-muted">No appointments found.</p>
            ) : (
              <table className="table table-hover border mt-3">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Reason</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.patientName}</td>
                      <td>{item.doctorName}</td>
                      <td>{item.reason}</td>
                      <td>{item.date}</td>
                      <td>{item.time}</td>
                      <td>
                        <span
                          className={`badge ${
                            item.status === "scheduled"
                              ? "bg-success"
                              : item.status === "cancelled"
                              ? "bg-danger"
                              : "bg-secondary"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>{item.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTelemedicineScheduleModule;

