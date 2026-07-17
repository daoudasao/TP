import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { APP_URI } from "../conf";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.commande;
  const initialMethod = location.state?.paymentMethod || "CreditCard";

  const [paymentMethod, setPaymentMethod] = useState(initialMethod);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [msg, setMsg] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");
  const [mobilePhone, setMobilePhone] = useState("");

  if (!order) {
    return (
      <main style={{ padding: "50px", textAlign: "center" }}>
        <h2>Aucune commande sélectionnée pour le paiement.</h2>
        <Link className="like-btn" to="/commandes" style={{ display: "inline-block", marginTop: "20px" }}>
          Voir mes commandes
        </Link>
      </main>
    );
  }

  const handlePay = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const response = await axios.post(`${APP_URI}/orders/pay`, {
        commandeId: order.id,
        paymentMethod
      });

      if (response.data.status) {
        setSuccess(true);
        setMsg(response.data.msg);
        setTimeout(() => {
          navigate("/");
        }, 4000);
      } else {
        setErrorMsg(response.data.msg);
      }
    } catch (err) {
      console.error("Payment error:", err);
      setErrorMsg(err.response?.data?.msg || "Erreur lors du traitement du paiement.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: "20px", flexDirection: "column", maxWidth: "600px", margin: "20px auto" }}>
      <div style={{ background: "#fff", borderRadius: "8px", padding: "30px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
        
        {success ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "5em", color: "#4caf50", marginBottom: "15px" }}>✅</div>
            <h2 style={{ color: "#4caf50", marginBottom: "15px" }}>Paiement Réussi !</h2>
            <p style={{ fontSize: "1.1em", color: "#555" }}>{msg}</p>
            <p style={{ marginTop: "20px", fontStyle: "italic", color: "#888" }}>
              Vous allez être redirigé vers l'accueil d'ici quelques secondes...
            </p>
            <Link className="like-btn" to="/" style={{ display: "inline-block", marginTop: "20px" }}>
              Retour à l'accueil
            </Link>
          </div>
        ) : (
          <div>
            <h2 style={{ fontFamily: "Dayrom, serif", textAlign: "center", marginBottom: "20px" }}>Paiement de la Commande</h2>
            
            <div style={{ padding: "15px", background: "#f8fafc", borderRadius: "6px", marginBottom: "20px" }}>
              <p style={{ margin: "5px 0" }}><strong>N° Commande :</strong> {order.num}</p>
              <p style={{ margin: "5px 0", fontSize: "1.2em", color: "#2563eb" }}><strong>Montant à régler :</strong> {order.total} FCFA</p>
            </div>

            {errorMsg && <p className="erreur" style={{ color: "#d9534f", fontWeight: "bold", marginBottom: "15px" }}>{errorMsg}</p>}

            <div style={{ display: "flex", gap: "10px", marginBottom: "25px" }}>
              <button
                onClick={() => setPaymentMethod("CreditCard")}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: paymentMethod === "CreditCard" ? "#2563eb" : "#f1f5f9",
                  color: paymentMethod === "CreditCard" ? "#fff" : "#333",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                💳 Carte
              </button>
              <button
                onClick={() => setPaymentMethod("PayPal")}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: paymentMethod === "PayPal" ? "#2563eb" : "#f1f5f9",
                  color: paymentMethod === "PayPal" ? "#fff" : "#333",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                🅿️ PayPal
              </button>
              <button
                onClick={() => setPaymentMethod("MobileMoney")}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: paymentMethod === "MobileMoney" ? "#2563eb" : "#f1f5f9",
                  color: paymentMethod === "MobileMoney" ? "#fff" : "#333",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                📱 Mobile Money
              </button>
            </div>

            <form onSubmit={handlePay}>
              {paymentMethod === "CreditCard" && (
                <div>
                  <div style={{ display: "flex", flexDirection: "column", marginBottom: "15px" }}>
                    <label style={{ fontWeight: "bold", marginBottom: "5px" }}>Numéro de Carte :</label>
                    <input
                      type="text"
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      required
                      style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", marginBottom: "15px" }}>
                      <label style={{ fontWeight: "bold", marginBottom: "5px" }}>Expiration :</label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                      />
                    </div>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", marginBottom: "15px" }}>
                      <label style={{ fontWeight: "bold", marginBottom: "5px" }}>CVV :</label>
                      <input
                        type="password"
                        placeholder="123"
                        maxLength="3"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        required
                        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "PayPal" && (
                <div>
                  <div style={{ display: "flex", flexDirection: "column", marginBottom: "15px" }}>
                    <label style={{ fontWeight: "bold", marginBottom: "5px" }}>Adresse Email PayPal :</label>
                    <input
                      type="email"
                      placeholder="client@example.com"
                      value={paypalEmail}
                      onChange={(e) => setPaypalEmail(e.target.value)}
                      required
                      style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "MobileMoney" && (
                <div>
                  <div style={{ display: "flex", flexDirection: "column", marginBottom: "15px" }}>
                    <label style={{ fontWeight: "bold", marginBottom: "5px" }}>Numéro Mobile Money (Orange Money, Moov Money, Sini Pay) :</label>
                    <input
                      type="text"
                      placeholder="Ex: +223 70 00 00 00"
                      value={mobilePhone}
                      onChange={(e) => setMobilePhone(e.target.value)}
                      required
                      style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="submit-btn"
                style={{ width: "100%", height: "45px", marginTop: "20px", backgroundColor: "#4caf50" }}
              >
                {loading ? "Traitement de la transaction..." : `Régler ${order.total} FCFA`}
              </button>
            </form>
          </div>
        )}

      </div>
    </main>
  );
}

export default Payment;
