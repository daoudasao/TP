import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { APP_URI } from "../conf";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("token", token);
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
      setUser(null);
    }
  }, [token]);

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get(`${APP_URI}/auth/me`);
        if (response.data.status) {
          setUser(response.data.user);
        } else {
          setToken(null);
        }
      } catch (error) {
        console.error("Failed to load user profile:", error);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [token]);

  const signin = async (email, password) => {
    try {
      const response = await axios.post(`${APP_URI}/auth/signin`, { email, password });
      if (response.data.status) {
        setToken(response.data.token);
        setUser(response.data.user);
        return { success: true, msg: response.data.msg };
      }
      return { success: false, msg: response.data.msg || "Erreur de connexion" };
    } catch (error) {
      const msg = error.response?.data?.msg || "Identifiants incorrects ou erreur serveur.";
      return { success: false, msg };
    }
  };

  const signup = async (email, password) => {
    try {
      const response = await axios.post(`${APP_URI}/auth/signup`, { email, password });
      if (response.data.status) {
        setToken(response.data.token);
        setUser(response.data.user);
        return { success: true, msg: response.data.msg };
      }
      return { success: false, msg: response.data.msg || "Erreur d'inscription" };
    } catch (error) {
      const msg = error.response?.data?.msg || "Erreur lors de la création du compte.";
      return { success: false, msg };
    }
  };

  const signout = () => {
    setToken(null);
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, signin, signup, signout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
