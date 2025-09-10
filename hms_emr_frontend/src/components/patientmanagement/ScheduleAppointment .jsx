import React, { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Modal, Button, Form } from "react-bootstrap";
import useApi from "../../hooks/useApi";
import endpoints from "../../api/endPoints";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const localizer = momentLocalizer(moment);

const ScheduleAppointment = () => {
  const [events, setEvents] = useState([]);
  const [modalShow, setModalShow] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState("day");


  const [appointmentData, setAppointmentData] = useState({
    doctorId: "",
    patientId: "",
    appointmentDate: "",
    appointmentStartTime: "",
    appointmentEndTime: "",
    purposeOfVisit: "",
    notes: "",
    type: "default",
    appointmentType: ""
  });

  const { get, post, patch, del } = useApi();
  const userType = localStorage.getItem("userType");
  const userId = localStorage.getItem("userId");
  const [patients,setPatients]=useState([])

  useEffect(() => {
    fetchAppointments();
  }, [selectedDate, view]);



  const fetchAppointments = async () => {
    try {
      // Construct the query parameters for the API call
      const filterType = view === "month" ? "monthly" : view === "week" ? "weekly" : "daily";
      const month = moment(selectedDate).format("MM");
      const year = moment(selectedDate).format("YYYY");
      const day = moment(selectedDate).format("DD");

      const response = await get(`${endpoints.getAppointmentsByAdmin}?filterType=${filterType}&month=${month}&year=${year}&day=${day}`);


      if (!response.data || !Array.isArray(response.data)) {
        setEvents([]);
        return;
      }

      const appointments = response.data.map((appointment) => ({
        id: appointment.id,
        title: `${appointment.patientName} with Dr. ${appointment.doctorName} - ${appointment.purposeOfVisit}`,
        start: moment(`${appointment.appointmentDate.split("T")[0]}T${appointment.appointmentStartTime}`).toDate(),
        end: moment(`${appointment.appointmentDate.split("T")[0]}T${appointment.appointmentEndTime}`).toDate(),
        status: appointment.status,
        doctorId: appointment.doctorId,
        notes: appointment.notes,
        patientId: appointment.patientId,
        appointmentType: appointment.appointmentType || "",

      }));
      setEvents(appointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setEvents([]); // Reset state on error
    }
  };
  const fetchDoctors = async () => {
    try {
      const response = await get(endpoints.getAllDoctors); // Fetch doctor list
      if (response.data && Array.isArray(response.data)) {
        setDoctors(response.data);
      }
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }

  }


   const fetchPatients = async () => {
    try {
      const response = await get(endpoints.getAllPatients); // Fetch doctor list
      if (response.data && Array.isArray(response.data)) {
        setPatients(response.data);
      }
    } catch (error) {
      console.error("Error fetching patients:", error);
    }

  }
  useEffect(() => {
    fetchDoctors()
    fetchPatients()
  }, [])
  useEffect(() => {
    if (selectedDate) {
      console.log("Fetching Appointments for:", selectedDate);
      fetchAppointments();
    }
  }, [selectedDate, view]);  // Runs whenever `selectedDate` or `view` changes

  const handleSelectSlot = async ({ start }) => {
    setModalShow(true);
    const end = moment(start).add(1, "hour").toDate();


    setAppointmentData({
      doctorId: "",
      patientId: "",
      appointmentDate: moment(start).format("YYYY-MM-DD"),
      appointmentStartTime: moment(start).format("HH:mm:ss"),
      appointmentEndTime: moment(end).format("HH:mm:ss"),
      purposeOfVisit: "",
      notes: "",
      appointmentType:""
    });
  };
  const handleSelectEvent = (event) => {
     console.log("Selected Event:", event);
    setSelectedEvent(event);
    setModalShow(true);
    setAppointmentData({
      doctorId: event.doctorId || "",
      patientId: event.patientId || "",
      appointmentDate: moment(event.start).format("YYYY-MM-DD"),
      appointmentStartTime: moment(event.start).format("HH:mm:ss"),
      appointmentEndTime: moment(event.end).format("HH:mm:ss"),
      purposeOfVisit: event.title.split(" - ")[1], // Extract purpose from title
      notes: event?.notes || "",
      appointmentType: event?.appointmentType || "",
    });
  };
  const handleUpdate = async () => {
    if (!selectedEvent) return;
    try {
      const response = await patch(`${endpoints.updateAppointment}/${selectedEvent.id}`, { ...appointmentData });

      fetchAppointments();
      setModalShow(false);
      setSelectedEvent(null);
      setAppointmentData({  // Reset form
        doctorId: "",
        patientId: "",
        appointmentDate: "",
        appointmentStartTime: "",
        appointmentEndTime: "",
        purposeOfVisit: "",
        notes: "",
        appointmentType:""
      });
      toast.success(response.message || "Appointment updated successfully!");

    } catch (error) {
      console.error("Error updating appointment:", error);
      toast.error(error.message || "Could not update appointment. Please try again.");

    }
  };

  const handleDelete = async () => {
    if (!selectedEvent) return;
    try {
      const response = await del(`${endpoints.deleteAppointment}/${selectedEvent.id}`);

      fetchAppointments();
      setModalShow(false);
      setSelectedEvent(null);
      setAppointmentData({  // Reset form
        doctorId: "",
        patientId: "",
        appointmentDate: "",
        appointmentStartTime: "",
        appointmentEndTime: "",
        purposeOfVisit: "",
        notes: "",
        appointmentType:""
      });
      toast.success(response.message || "Appointment deleted successfully!");

    } catch (error) {
      console.error("Error deleting appointment:", error);
      toast.error(error.message || "Could not delete appointment. Please try again.");

    }
  };


  const handleSave = async () => {
    let doctorId = "";
    let patientId = "";

    if (userType === "doctor") {
      doctorId = userId;
    } else if (userType === "patient") {
      if (!appointmentData.doctorId) {
        toast.error("Please select a doctor.");
        return;
      }
      patientId = userId;
      doctorId = appointmentData.doctorId;
    } else if (userType === "admin") {
      if (!appointmentData.doctorId || !appointmentData.patientId) {
        toast.error("Please provide both doctor and patient IDs.");
        return;
      }
      doctorId = appointmentData.doctorId;
      patientId = appointmentData.patientId;
    }

    try {
      const response = await post(endpoints.addAppointment, {
        doctorId,
        patientId,
        appointmentDate: appointmentData.appointmentDate,
        appointmentStartTime: appointmentData.appointmentStartTime,
        appointmentEndTime: appointmentData.appointmentEndTime,
        purposeOfVisit: appointmentData.purposeOfVisit,
        notes: appointmentData.notes,
        type: appointmentData.type,
        appointmentType:appointmentData.appointmentType 
      });

      fetchAppointments();
      setModalShow(false);
      setSelectedEvent(null);
      setAppointmentData({
        doctorId: "",
        patientId: "",
        appointmentDate: "",
        appointmentStartTime: "",
        appointmentEndTime: "",
        purposeOfVisit: "",
        notes: "",
         appointmentType: "", 
      });
      toast.success(response.message || "Appointment added successfully!");

    } catch (error) {
      console.error("Error adding appointment:", error);
      toast.error(error.message || "Could not add appointment. Please try again.");

    }
  };
  const handleCustomClick = () => {
    setAppointmentData((prev) => ({ ...prev, type: "custom" })); // Set type to "custom"
  };


  const CustomToolbar = () => {
    return (
      <div className="d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
        {/* Left Side: Navigation Buttons */}
        <div className="btn-group">
          <button className="btn btn-outline-primary" onClick={() => setSelectedDate(new Date())}>Today</button>
          <button className="btn btn-outline-secondary" onClick={() => handleNavigate("PREV")}>
            <FaChevronLeft />
          </button>
          <button className="btn btn-outline-secondary" onClick={() => handleNavigate("NEXT")}>
            <FaChevronRight />
          </button>
        </div>

        {/* Center: Month & Year */}
        <h5 className="fw-bold text-dark mb-0">
          {view === "day"
            ? moment(selectedDate).format("dddd, MMM D, YYYY") // Show full date in day view
            : moment(selectedDate).format("MMMM YYYY") // Show month & year in other views
          }
        </h5>

        {/* Right Side: View Toggle Buttons */}
        <div className="btn-group">
          <button className={`btn ${view === "month" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => handleViewChange("month")}>Month</button>
          <button className={`btn ${view === "week" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => handleViewChange("week")}>Week</button>
          <button className={`btn ${view === "day" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => handleViewChange("day")}>Day</button>
        </div>
      </div>
    );
  };
  const handleViewChange = (newView) => {
    setView(newView);
  };
  const handleNavigate = (action) => {
    setSelectedDate((prevDate) => {
      let newDate = new Date(prevDate);

      if (view === "month") {
        newDate = moment(prevDate).add(action === "NEXT" ? 1 : -1, "month").toDate();
      } else if (view === "week") {
        newDate = moment(prevDate).add(action === "NEXT" ? 1 : -1, "week").toDate();
      } else if (view === "day") {
        newDate = moment(prevDate).add(action === "NEXT" ? 1 : -1, "day").toDate();
      }

      console.log("New Selected Date:", newDate);
      return newDate; // Correctly update state
    });
  };


  return (
    <div className="schedule-container">
      <div className="calendar-card">
        <h2 className="calendar-title">Schedule Appointment</h2>
        <p>Home / Patient Management / Schedule Appointment</p>

        {message.text && (
          <div
            style={{
              padding: "10px",
              borderRadius: "5px",
              marginBottom: "10px",
              textAlign: "center",
              color: message.type === "success" ? "green" : "red",
              backgroundColor: message.type === "success" ? "#d4edda" : "#f8d7da",
              border: message.type === "success" ? "1px solid #c3e6cb" : "1px solid #f5c6cb",
            }}
          >
            {message.text}
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
          <Button
            variant="primary"
            onClick={() => {
              setModalShow(true);
              handleCustomClick();
            }}
          >
            Add Appointment
          </Button>
        </div>

        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          selectable
          defaultView={view}
          date={selectedDate}  // Make sure calendar updates on date change
          onNavigate={(newDate) => setSelectedDate(newDate)}  // Ensures state updates properly

          view={view}
          onView={(newView) => setView(newView)}  // Ensures view state updates
          onSelectSlot={handleSelectSlot}
          onSelectEvent={handleSelectEvent}
          style={{ height: 600 }}
          components={{ toolbar: CustomToolbar }}
        />
      </div>

      <Modal show={modalShow} onHide={() => setModalShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedEvent ? "Update Appointment" : "Add Appointment"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {(userType === "admin" || userType === "doctor") && (
              <Form.Group>
                <Form.Label>Patient ID</Form.Label>
                {/* <Form.Control
                  type="text"
                  value={appointmentData.patientId}
                  onChange={(e) => setAppointmentData({ ...appointmentData, patientId: e.target.value })}
                  required
                /> */}
                 <Form.Control
                  as="select"
                  value={appointmentData.patientId}
                  onChange={(e) =>
                    setAppointmentData((prevData) => ({ ...prevData, patientId: e.target.value }))
                  }
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.fullName}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
            )}
            {(userType === "admin" || userType === "patient") && (
              <Form.Group>
                <Form.Label>Doctor</Form.Label>
                <Form.Control
                  as="select"
                  value={appointmentData.doctorId}
                  onChange={(e) =>
                    setAppointmentData((prevData) => ({ ...prevData, doctorId: e.target.value }))
                  }
                  required
                >
                  <option value="">Select Doctor</option>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.fullName}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
            )}
            <Form.Group>
              <Form.Label>Appointment Date</Form.Label>
              <Form.Control
                type="date"
                value={appointmentData.appointmentDate}
                onChange={(e) => setAppointmentData({ ...appointmentData, appointmentDate: e.target.value })}
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Start Time</Form.Label>
              <Form.Control type="time" value={appointmentData.appointmentStartTime} onChange={(e) => setAppointmentData({ ...appointmentData, appointmentStartTime: e.target.value })} />
            </Form.Group>
            <Form.Group>
              <Form.Label>End Time</Form.Label>
              <Form.Control type="time" value={appointmentData.appointmentEndTime} onChange={(e) => setAppointmentData({ ...appointmentData, appointmentEndTime: e.target.value })} />
            </Form.Group>

            <Form.Group>
              <Form.Label>Purpose of Visit</Form.Label>
              <Form.Control
                type="text"
                value={appointmentData.purposeOfVisit}
                onChange={(e) => setAppointmentData({ ...appointmentData, purposeOfVisit: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
  <Form.Label>Appointment Type</Form.Label>
  <Form.Select
    value={appointmentData.appointmentType}
    onChange={(e) => setAppointmentData({ ...appointmentData, appointmentType: e.target.value })}
  >
    <option value="">Select Type</option>
    <option value="OPD">OPD</option>
    <option value="IPD">IPD</option>
    <option value="Emergency">Emergency</option>
    <option value="Follow-up">Follow-up</option>
    <option value="Telemedicine">Telemedicine</option>
    <option value="Home Visit">Home Visit</option>
    <option value="Surgery">Surgery</option>
    <option value="Vaccination">Vaccination</option>
    <option value="Health Check-up">Health Check-up</option>
  </Form.Select>
</Form.Group>

            <Form.Group>
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={appointmentData.notes}
                onChange={(e) => setAppointmentData({ ...appointmentData, notes: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setModalShow(false);
              setSelectedEvent(null);
              setAppointmentData({
                doctorId: "",
                patientId: "",
                appointmentDate: "",
                appointmentStartTime: "",
                appointmentEndTime: "",
                purposeOfVisit: "",
                notes: "",
                appointmentType:""
              }); // Reset form on cancel
            }}
          >
            Cancel
          </Button>
          {selectedEvent ? (
            <>
              <Button variant="danger" onClick={handleDelete}>
                Delete
              </Button>
              <Button variant="primary" onClick={handleUpdate}>
                Update
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={handleSave}>
              Save
            </Button>
          )}
        </Modal.Footer>
      </Modal>

      <style jsx>{`
        .schedule-container {
          background-color: white;
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
          max-width: 1150px;
          margin: auto;
          margin-top: 30px;
        }
        .calendar-card {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.1);
        }
        .calendar-title {
          font-size: 20px;
          font-weight: bold;
          text-align: left;
          margin-bottom: 15px;
        }
      `}</style>
      <ToastContainer />
    </div>
  );
};

export default ScheduleAppointment;
