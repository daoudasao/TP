import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SignOut() {
  const { signout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    signout();
    navigate("/", { replace: true });
  }, [signout, navigate]);

  return (
    <main style={{ padding: "50px", textAlign: "center" }}>
      <h2>Déconnexion en cours...</h2>
    </main>
  );
}

export default SignOut;
