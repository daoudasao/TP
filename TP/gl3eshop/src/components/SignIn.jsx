import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SignIn() {
  const { user, signin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!email || !password) {
      setErrorMsg("Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);
    const result = await signin(email, password);
    setLoading(false);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setErrorMsg(result.msg);
    }
  };

  return (
    <main>
      <div id="auth-form">
        <h2>Connexion</h2>
        {errorMsg && <p className="erreur">{errorMsg}</p>}
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="lo">Email:</label>
            <input
              type="email"
              name="lo"
              id="lo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="mp">Mot de passe:</label>
            <input
              type="password"
              name="mp"
              id="mp"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Connexion en cours..." : "Se connecter"}
            </button>
          </div>
          <hr />
          <p>
            Vous n'avez pas de compte ? <Link to="/signup">Créez votre compte</Link>
          </p>
          <p style={{ marginTop: "10px" }}>
            <Link to="/forgot-password" style={{ color: "#d9534f", fontSize: "0.9em" }}>
              Mot de passe oublié ?
            </Link>
          </p>
        </form>
      </div>
      <div id="auth-img">
        <img src={require("../img/auth_img.png")} alt="Connexion" />
      </div>
    </main>
  );
}

export default SignIn;