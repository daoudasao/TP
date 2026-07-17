import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { APP_URI } from "../conf";

function Profile() {
  const { user, updateUser, loading } = useAuth();
  const navigate = useNavigate();

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [username, setUsername] = useState("");
  const [tel, setTel] = useState("");
  const [Adresse, setAdresse] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
    } else if (user) {
      setFirstname(user.firstname || "");
      setLastname(user.lastname || "");
      setUsername(user.username || "");
      setTel(user.tel || "");
      setAdresse(user.Adresse || "");
    }
  }, [user, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setSubmitting(true);

    try {
      const response = await axios.put(`${APP_URI}/auth/profile`, {
        firstname,
        lastname,
        tel,
        Adresse,
        password
      });

      if (response.data.status) {
        setIsSuccess(true);
        setMsg(response.data.msg);
        updateUser(response.data.user);
        setPassword("");
      } else {
        setIsSuccess(false);
        setMsg(response.data.msg);
      }
    } catch (error) {
      setIsSuccess(false);
      setMsg(error.response?.data?.msg || "Erreur lors de la mise à jour.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main style={{ padding: "50px", textAlign: "center" }}>
        <h2>Chargement du profil...</h2>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main>
      <div id="auth-form" style={{ maxWidth: "600px", margin: "20px auto" }}>
        <h2>Mon Compte Client</h2>
        {msg && <p style={{ color: isSuccess ? "#4caf50" : "#d9534f", fontWeight: "bold" }}>{msg}</p>}
        
        <form onSubmit={handleSubmit}>
          <div>
            <label>Adresse E-mail (non modifiable) :</label>
            <input type="text" value={user.email} disabled style={{ backgroundColor: "#eaeaea" }} />
          </div>
          <div>
            <label htmlFor="username">Nom d'utilisateur :</label>
            <input type="text" value={username} disabled style={{ backgroundColor: "#eaeaea" }} />
          </div>
          <div style={{ display: "flex", gap: "10px", flexDirection: "row" }}>
            <div style={{ flex: 1 }}>
              <label htmlFor="firstname">Prénom :</label>
              <input
                type="text"
                id="firstname"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label htmlFor="lastname">Nom :</label>
              <input
                type="text"
                id="lastname"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label htmlFor="tel">Téléphone (Information secrète pour récupération) :</label>
            <input
              type="text"
              id="tel"
              value={tel}
              onChange={(e) => setTel(e.target.value)}
              placeholder="Ex: +223 70 00 00 00"
            />
          </div>
          <div>
            <label htmlFor="Adresse">Adresse de livraison par défaut :</label>
            <input
              type="text"
              id="Adresse"
              value={Adresse}
              onChange={(e) => setAdresse(e.target.value)}
              placeholder="Ex: Baco-Djikoroni, Bamako, Mali"
            />
          </div>
          <div>
            <label htmlFor="password">Changer le mot de passe (laisser vide pour ne pas modifier) :</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nouveau mot de passe"
            />
          </div>
          <div>
            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? "Enregistrement..." : "Enregistrer les modifications"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Profile;
