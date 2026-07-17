import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { APP_URI } from "../conf";

function Checkout() {
  const { user, updateUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.commande;

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [tel, setTel] = useState("");
  const [Adresse, setAdresse] = useState("");
  
  const [paymentMethod, setPaymentMethod] = useState("CreditCard");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/signin");
      return;
    }
    setFirstname(user.firstname || "");
    setLastname(user.lastname || "");
    setTel(user.tel || "");
    setAdresse(user.Adresse || "");
  }, [user, navigate]);

  if (!order) {
    return (
      <main style={{ padding: "50px", textAlign: "center" }}>
        <h2>Aucune commande active à régler.</h2>
        <p>Veuillez d'abord ajouter des produits à votre panier et le confirmer.</p>
        <Link className="like-btn" to="/" style={{ display: "inline-block", marginTop: "20px" }}>
          Retour aux achats
        </Link>
      </main>
    );
  }

  const handleUpdateAndProceed = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const response = await axios.put(`${APP_URI}/auth/profile`, {
        firstname,
        lastname,
        tel,
        Adresse
      });

      if (response.data.status) {
        updateUser(response.data.user);
        navigate("/paiement", {
          state: {
            commande: order,
            paymentMethod
          }
        });
      } else {
        setMsg(response.data.msg);
      }
    } catch (err) {
      console.error("Error updating shipping info:", err);
      setMsg("Une erreur s'est produite lors de l'enregistrement de l'adresse.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ flexDirection: "column", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px", fontFamily: "Dayrom, serif" }}>Finalisation de la Commande</h2>
      
      {msg && <p className="erreur" style={{ textAlign: "center", fontWeight: "bold" }}>{msg}</p>}

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", justifyContent: "space-between" }}>
        
        <div style={{ flex: "1 1 45%", minWidth: "300px", padding: "20px", background: "#fff", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
          <h3 style={{ borderBottom: "2px solid #ccc", paddingBottom: "10px", marginBottom: "20px" }}>1. Informations de Livraison</h3>
          <form onSubmit={handleUpdateAndProceed}>
            <div style={{ display: "flex", flexDirection: "column", marginBottom: "15px" }}>
              <label htmlFor="fname" style={{ marginBottom: "5px", fontWeight: "bold" }}>Prénom :</label>
              <input
                type="text"
                id="fname"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                required
                style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginBottom: "15px" }}>
              <label htmlFor="lname" style={{ marginBottom: "5px", fontWeight: "bold" }}>Nom :</label>
              <input
                type="text"
                id="lname"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
                required
                style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginBottom: "15px" }}>
              <label htmlFor="telephone" style={{ marginBottom: "5px", fontWeight: "bold" }}>Téléphone :</label>
              <input
                type="text"
                id="telephone"
                value={tel}
                onChange={(e) => setTel(e.target.value)}
                required
                style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginBottom: "15px" }}>
              <label htmlFor="address" style={{ marginBottom: "5px", fontWeight: "bold" }}>Adresse de livraison :</label>
              <input
                type="text"
                id="address"
                value={Adresse}
                onChange={(e) => setAdresse(e.target.value)}
                required
                placeholder="Ex: Rue 214, Porte 12, Baco-Djikoroni"
                style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              />
            </div>
          </form>
        </div>

        <div style={{ flex: "1 1 45%", minWidth: "300px", padding: "20px", background: "#fff", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <h3 style={{ borderBottom: "2px solid #ccc", paddingBottom: "10px", marginBottom: "20px" }}>2. Récapitulatif & Mode de Paiement</h3>
            
            <div style={{ padding: "15px", background: "#f8fafc", borderRadius: "6px", marginBottom: "20px" }}>
              <p style={{ margin: "5px 0" }}><strong>N° Commande :</strong> {order.num}</p>
              <p style={{ margin: "5px 0" }}><strong>Date :</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
              <p style={{ margin: "5px 0", fontSize: "1.2em", color: "#2563eb" }}><strong>Montant Total :</strong> {order.total} FCFA</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", marginBottom: "20px" }}>
              <label style={{ fontWeight: "bold", marginBottom: "10px" }}>Sélectionner le mode de paiement :</label>
              
              <label style={{ display: "flex", alignItems: "center", marginBottom: "10px", cursor: "pointer" }}>
                <input
                  type="radio"
                  name="payment"
                  value="CreditCard"
                  checked={paymentMethod === "CreditCard"}
                  onChange={() => setPaymentMethod("CreditCard")}
                  style={{ marginRight: "10px", height: "auto" }}
                />
                💳 Carte Bancaire (Stripe / Visa)
              </label>

              <label style={{ display: "flex", alignItems: "center", marginBottom: "10px", cursor: "pointer" }}>
                <input
                  type="radio"
                  name="payment"
                  value="PayPal"
                  checked={paymentMethod === "PayPal"}
                  onChange={() => setPaymentMethod("PayPal")}
                  style={{ marginRight: "10px", height: "auto" }}
                />
                🅿️ PayPal
              </label>

              <label style={{ display: "flex", alignItems: "center", marginBottom: "10px", cursor: "pointer" }}>
                <input
                  type="radio"
                  name="payment"
                  value="MobileMoney"
                  checked={paymentMethod === "MobileMoney"}
                  onChange={() => setPaymentMethod("MobileMoney")}
                  style={{ marginRight: "10px", height: "auto" }}
                />
                📱 Orange Money / Sini Pay / CinetPay
              </label>
            </div>
          </div>

          <div>
            <button
              onClick={handleUpdateAndProceed}
              disabled={loading}
              className="submit-btn"
              style={{ width: "100%", height: "45px" }}
            >
              {loading ? "Traitement..." : "Procéder au paiement"}
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Checkout;
