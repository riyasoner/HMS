import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useApi from "../hooks/useApi";
import endpoints from '../api/endPoints';
import { toast } from 'react-toastify';

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const { get, patch } = useApi();
  const { id } = useParams();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await get(`${endpoints.getUserById}/${id}`);
        setUser(response.data);
        setFormData(response.data);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImage") {
      setFormData({ ...formData, profileImage: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleUpdateClick = () => {
    setEditMode(true);
  };

  const handleCancel = () => {
    setEditMode(false);
    setFormData(user);
  };

  const handleSave = async () => {
    try {
      const updatedFormData = new FormData();
      for (let key in formData) {
        if (formData[key] !== null && formData[key] !== undefined) {
          updatedFormData.append(key, formData[key]);
        }
      }

      const response = await patch(`${endpoints.updateUserProfile}`, updatedFormData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setUser(response.data);
      setEditMode(false);
      toast.success(response.message || "Profile updated successfully");
    } catch (error) {
      console.error("Failed to update user:", error);
      toast.error("Failed to update profile");
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (!user) return <div className="text-danger mt-5 text-center">User not found</div>;

  return (
 <div className="container mt-5">
  <div className="card shadow p-4 rounded-4">
    <h3 className="mb-4 fw-bold text-[#333333] text-center">User Profile</h3>

    {/* Profile Image - Centered */}
    <div className="d-flex flex-column align-items-center mb-4">
      <label className="form-label fw-semibold">Profile Image</label>
      {formData.profileImage && typeof formData.profileImage === "string" && (
        <img
          src={formData.profileImage}
          alt="Profile"
          className="mb-2 rounded-circle shadow"
          style={{
            width: "130px",
            height: "130px",
            objectFit: "cover",
            border: "3px solid #dee2e6",
          }}
        />
      )}
      {editMode && (
        <input
          type="file"
          name="profileImage"
          className="form-control mt-2 w-50"
          accept="image/*"
          onChange={handleChange}
        />
      )}
    </div>

    {/* Profile Fields */}
    <div className="row row-cols-1 row-cols-md-2 g-3 px-md-5">
      {[
        { label: "First Name", name: "firstName" },
        { label: "Last Name", name: "lastName" },
        { label: "Email", name: "email", type: "email" },
        { label: "Phone Number", name: "phoneNo" },
        { label: "Gender", name: "gender" },
        { label: "User Type", name: "userType" },
        { label: "City", name: "city" },
        { label: "State", name: "state" },
        { label: "Country", name: "country" },
      ].map((field) => (
        <div className="col" key={field.name}>
          <label className="form-label fw-semibold">{field.label}</label>
          <input
            type={field.type || "text"}
            className="form-control"
            name={field.name}
            value={formData[field.name] || ""}
            onChange={handleChange}
            readOnly={!editMode}
          />
        </div>
      ))}
    </div>

    {/* Action Buttons */}
    <div className="mt-4 text-center">
      {editMode ? (
        <>
          <button className="btn btn-success me-2 px-4" onClick={handleSave}>
            Save
          </button>
          <button className="btn btn-outline-secondary px-4" onClick={handleCancel}>
            Cancel
          </button>
        </>
      ) : (
        <button className="btn btn-primary px-4" onClick={handleUpdateClick}>
          Update
        </button>
      )}
    </div>
  </div>
</div>


  );
}

export default Profile;
