import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { APP_URI } from "../conf";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (newPassword !== confirmPassword) {
      setMsg("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${APP_URI}/auth/forgot`, {
        email,
        telephone,
        newPassword
      });

      if (response.data.status) {
        setIsSuccess(true);
        setMsg(response.data.msg);
        setTimeout(() => {
          navigate("/signin");
        }, 3000);
      } else {
        setMsg(response.data.msg);
      }
    } catch (error) {
      setMsg(error.response?.data?.msg || "Une erreur s'est produite lors de la récupération.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div id="auth-form">
        <h2>Mot de passe oublié</h2>
        {msg && <p className={isSuccess ? "succes" : "erreur"} style={{ color: isSuccess ? "#4caf50" : "#d9534f" }}>{msg}</p>}
        
        {!isSuccess && (
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Adresse E-mail:</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="telephone">Information Secrète (Numéro de Téléphone associé) :</label>
              <input
                type="text"
                id="telephone"
                placeholder="Ex: +223 70 00 00 00"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="newPassword">Nouveau Mot de passe:</label>
              <input
                type="password"
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="confirmPassword">Confirmez le nouveau Mot de passe:</label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Réinitialisation..." : "Réinitialiser mon mot de passe"}
              </button>
            </div>
            <hr />
            <p>
              <Link to="/signin">Retour à la connexion</Link>
            </p>
          </form>
        )}
      </div>
      <div id="auth-img">
        <img src={require("../img/auth_img.png")} alt="Mot de passe oublié" />
      </div>
    </main>
  );
}

export default ForgotPassword;
