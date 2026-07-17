import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SignUp() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !password || !confirmPassword) {
      setErrorMsg("Veuillez remplir tous les champs.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    const result = await signup(email, password);
    setLoading(false);

    if (result.success) {
      navigate("/", { replace: true });
    } else {
      setErrorMsg(result.msg);
    }
  };

  return (
    <main>
      <div id="auth-form">
        <h2>Inscription</h2>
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
            <label htmlFor="mp2">Mot de passe à nouveau:</label>
            <input
              type="password"
              name="mp2"
              id="mp2"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Création du compte..." : "Créer le compte"}
            </button>
          </div>
          <hr />
          <p>
            Vous avez déjà un compte ? <Link to="/signin">Connectez-vous</Link>
          </p>
        </form>
      </div>
      <div id="auth-img">
        <img src={require("../img/auth_img.png")} alt="Inscription" />
      </div>
    </main>
  );
}

export default SignUp;