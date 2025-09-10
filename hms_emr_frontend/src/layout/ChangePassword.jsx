import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import endpoints from '../api/endPoints';
import useApi from '../hooks/useApi';
import { toast } from 'react-toastify';



const ChangePassword = () => {
  const { id } = useParams();
  const { patch } = useApi();
  const navigate=useNavigate()

  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const { oldPassword, newPassword, confirmPassword } = formData;

    if (!oldPassword || !newPassword || !confirmPassword) {
      return setError('Please fill all the fields.');
    }

    if (newPassword !== confirmPassword) {
      return setError('New password and confirm password do not match.');
    }

    try {
      
      const payload = {
        oldPassword,
        newPassword,
      };

      const response = await patch(`${endpoints.changePassword}?userId=${id}`, payload);
      toast.success(response.message)
      console.log(response)
    setTimeout(() => {
  navigate(-1);
}, 1500);
 
      

     
      setFormData({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (err) {
      toast.error('Failed to change password. Please try again.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="mb-3 d-flex justify-content-end">
          <button
            className="btn-outline-[#333333]  rounded-3 px-4 py-2 shadow-sm"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
        </div>
      <div className="card mx-auto shadow" style={{ maxWidth: '500px' }}>
        
        <div className="card-header  text-center" style={{backgroundColor:"#333333",color:"white"}}>
          <h4>Change Password</h4>
        </div>
        <div className="card-body p-4">
          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                name="oldPassword"
                className="form-control"
                value={formData.oldPassword}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                name="newPassword"
                className="form-control"
                value={formData.newPassword}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
     
    </div>
  );
};

export default ChangePassword;
