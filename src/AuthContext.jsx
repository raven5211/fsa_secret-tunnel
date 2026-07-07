import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  useEffect(() => {
    function initializeToken() {
      const sessionToken = sessionStorage.getItem("token");
      if (!token && sessionToken) {
        setToken(sessionToken);
        setLocation("TABLET");
        //console.log(sessionToken);
      }
    }
    initializeToken();
  }, []);

  // TODO: signup
  async function signup(name) {
    try {
      const user = {
        username: name,
        //password: name,
      };

      const response = await axios.post(
        "https://fsa-jwt-practice.herokuapp.com/signup",
        user,
      );

      setToken(response.data.token);
      sessionStorage.setItem("token", response.data.token);
      setLocation("TABLET");
    } catch (error) {
      console.error();
    }
  }

  // TODO: authenticate
  async function authenticate() {
    if (!token) {
      throw new Error("No token Exists");
    }

    try {
      const headers = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const response = await axios.get(
        "https://fsa-jwt-practice.herokuapp.com/authenticate",
        headers,
      );

      console.log(response);
      if (response.data.success) {
        setLocation("TUNNEL");
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (error) {
      console.error(error);
    }
  }

  const value = { location, signup, authenticate };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
