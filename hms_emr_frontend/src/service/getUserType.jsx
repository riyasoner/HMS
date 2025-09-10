import { useState, useEffect } from "react";

const useUserType = () => {
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const storedUserType = localStorage.getItem("userType");
    setUserType(storedUserType || "guest");  // Default to "guest" if not found
  }, []);

  return userType;
};

export default useUserType;
