import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { IoArrowBack } from "react-icons/io5";

const PatientDetail = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };
  const timeLineData = [
    {
      id: 1,
      patientName: "John Doe",
      problem: "Fever and cold",
      date: "2024-02-02",
      doctor: "Dr. Smith",
    },
    {
      id: 2,
      patientName: "Jane Smith",
      problem: "Back pain",
      date: "2024-02-05",
      doctor: "Dr. Williams",
    },
    {
      id: 3,
      patientName: "Michael Johnson",
      problem: "High blood pressure",
      date: "2024-02-07",
      doctor: "Dr. Brown",
    },
    {
      id: 4,
      patientName: "Emily Davis",
      problem: "Allergy reaction",
      date: "2024-02-10",
      doctor: "Dr. Garcia",
    },
    {
      id: 5,
      patientName: "Emily Davis",
      problem: "Allergy reaction",
      date: "2024-02-10",
      doctor: "Dr. Garcia",
    },
    {
      id: 6,
      patientName: "Emily Davis",
      problem: "Allergy reaction",
      date: "2024-02-10",
      doctor: "Dr. Garcia",
    },
  ];
  const [selectedPatient, setSelectedPatient] = useState([]);

  const handleDataClick = (patient) => {
    setSelectedPatient(patient);
  };
  console.log(selectedPatient);
  return (
    <div className="container mx-auto py-3 mt-3 rounded shadow-lg">
      {/* Header Section */}
      <div className="flex flex-wrap md:flex-nowrap justify-between items-center p-2 gap-2">
        <div>
          <h2 className="font-bold text-lg">Patient Details</h2>
          <small className="text-gray-500">Home / Patient Details</small>
        </div>

        {/* Navigation Tabs */}
        <div className="overflow-x-auto">
          <ul className="flex flex-wrap md:flex-nowrap items-center gap-2">
            {[
              "Overview",
              "History",
              "Medications",
              "Lab Result",
              "Imaging",
              "Referrals & Scan",
            ].map((item, index) => (
              <li
                key={index}
                className="border px-3 py-1 rounded-full border-black hover:bg-yellow-200 text-sm whitespace-nowrap"
              >
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Back Button */}
        <div>
          <button className="border px-4 py-1 rounded border-black text-sm flex items-center gap-1">
            <IoArrowBack /> Back
          </button>
        </div>
      </div>

      {/* Content Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* Timeline Section */}
        <div className="bg-gray-200 p-3 min-h-[400px]">
          <h3 className="font-bold text-xl underline ">Past Visits</h3>
          <div className="flex md:flex-nowrap items-center gap-2 overflow-auto mt-3">
            {timeLineData.map((item, index) => (
              <div
                key={index}
                className="border px-3 py-1 rounded border-black hover:bg-yellow-200 text-sm whitespace-nowrap"
              >
                <button onClick={() => handleDataClick(item)}>
                  {item.date}
                </button>
              </div>
            ))}
          </div>
          <div className="bg-red-400 p-3 m-5 rounded">
            <h3 className="text-lg">No Data</h3>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iure,
              dolore.
            </p>
            <button>submit</button>
          </div>
        </div>
        {/* Visit Details Section */}
        <div
          className={`bg-gray-200 rounded p-3 flex flex-col transition-all duration-300 ${
            isExpanded ? "min-h-[400px]" : "min-h-[200px]"
          }`}
        >
          <div className="flex justify-between items-center">
            <h3 className="font-bold underline">Today's Visit Detail View</h3>
            <button
              onClick={toggleExpand}
              className="p-1 rounded hover:bg-gray-300"
            >
              <RxCross2 />
            </button>
          </div>

          <p className="mt-2">
            <span className="font-semibold">Purpose of Visit:</span> Routine
            checkup
          </p>
          <p className="mt-2">All the details...</p>
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;
