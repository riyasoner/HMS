import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { debounce } from "lodash";
import useApi from "../../../hooks/useApi";
import endpoints from "../../../api/endPoints";
import DoctorMyProfile from "../../pages/myProfile/MyProfile";
const API_BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;
const defaultImage = "https://i.ibb.co/j9hyV5Ng/Vector-3.png";
export const DoctorProfileLogic = () => {

    const [doctors, setDoctors] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const { get } = useApi();
    const userType = localStorage.getItem("userType")
    // Fetch doctors with search query
    const fetchDoctors = async (query = "") => {
        try {
            let response;
            if (userType === "doctor") {
                response = await get(`${endpoints.getDoctorProfile}`);
                setDoctors(response.data ? [response.data] : []);
            } else {
                response = await get(`${endpoints.getAllDoctors}?search=${query}`);
                setDoctors(response.data || []);
            }
        } catch (error) {
            console.error("Error fetching Doctors:", error);
        }
    };

    // Debounced search function
    const handleSearch = debounce((query) => {
        fetchDoctors(query);
    }, 500); // Delays API call by 500ms

    useEffect(() => {
        fetchDoctors();
    }, []);

    return <>

      <DoctorMyProfile 
      doctors={doctors}
      userType={userType}
      handleSearch={handleSearch}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      />
    </>

}