import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contex/AuthContex';
import API from '../api/Api';

const Home = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  const logout = async () => {
    try {
      await API.post("/logout");
      setUser(null); 
      navigate("/login");
    } catch (err) {
      console.log("Logout failed:", err);
    }
  };

  return (
    <div>
      <h1>Home Page</h1>
      <p>Name: {user?.name}</p>
      <p>Email: {user?.email}</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Home;
