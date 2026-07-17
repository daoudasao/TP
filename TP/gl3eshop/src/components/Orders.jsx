import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { APP_URI } from "../conf";

function Orders() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/signin");
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await axios.get(`${APP_URI}/orders/incomplete`);
        if (response.data.status) {
          setOrders(response.data.data);
        } else {
          setErrorMsg(response.data.msg);
        }
      } catch (err) {
        console.error("Fetch orders error:", err);
        setErrorMsg("Impossible de charger vos commandes.");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user, authLoading, navigate]);

  const toggleDetails = (orderId) => {
    if (expandedOrderId === orderId) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(orderId);
    }
  };

  if (authLoading || loading) {
    return (
      <main style={{ padding: "50px", textAlign: "center" }}>
        <h2>Chargement de vos commandes...</h2>
      </main>
    );
  }

  return (
    <main style={{ flexDirection: "column", padding: "20px", width: "100%" }}>
      <h2 style={{ fontFamily: "Dayrom, serif", borderBottom: "2px solid #ccc", paddingBottom: "10px", marginBottom: "20px" }}>
        Mes Commandes Abandonnées (Non payées)
      </h2>

      {errorMsg && <p className="erreur" style={{ color: "#d9534f" }}>{errorMsg}</p>}

      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "30px", background: "#fff", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
          <p>Vous n'avez pas de commande en attente de paiement.</p>
          <Link className="like-btn" to="/" style={{ display: "inline-block", marginTop: "15px" }}>
            Commencer mes achats
          </Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                background: "#fff",
                borderRadius: "8px",
                padding: "20px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                borderLeft: "5px solid #f97316"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", alignItems: "center" }}>
                <div>
                  <h4 style={{ margin: "0 0 5px 0", color: "#333" }}>N° Commande : {order.num}</h4>
                  <span style={{ fontSize: "0.85em", color: "#777" }}>
                    Créée le {new Date(order.createdAt).toLocaleDateString()} à {new Date(order.createdAt).toLocaleTimeString()}
                  </span>
                </div>
                <div style={{ fontSize: "1.1em", fontWeight: "bold", color: "#2563eb" }}>
                  {order.total} FCFA
                </div>
                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                  <button
                    onClick={() => toggleDetails(order.id)}
                    className="like-btn"
                    style={{ margin: 0 }}
                  >
                    {expandedOrderId === order.id ? "Masquer Détails" : "Voir Détails"}
                  </button>
                  <button
                    onClick={() => navigate("/paiement", { state: { commande: order, paymentMethod: "CreditCard" } })}
                    className="ajout-panier-btn"
                    style={{ margin: 0, backgroundColor: "#4caf50" }}
                  >
                    Procéder au paiement
                  </button>
                </div>
              </div>

              {expandedOrderId === order.id && (
                <div style={{ marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "15px" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "#f8fafc", textAlign: "left" }}>
                        <th style={{ padding: "10px" }}>Photo</th>
                        <th style={{ padding: "10px" }}>Nom</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Prix Unit. (FCFA)</th>
                        <th style={{ padding: "10px", textAlign: "center" }}>Quantité</th>
                        <th style={{ padding: "10px", textAlign: "right" }}>Total (FCFA)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.DetailsCommandes.map((item) => {
                        let imageSrc;
                        try {
                          imageSrc = require(`../img/products/${item.produit.photo}`);
                        } catch (e) {
                          imageSrc = require("../img/user.png");
                        }
                        
                        return (
                          <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                            <td style={{ padding: "10px" }}>
                              <img
                                src={imageSrc}
                                alt={item.produit.nom}
                                style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "8px" }}
                              />
                            </td>
                            <td style={{ padding: "10px" }}>{item.produit.nom}</td>
                            <td style={{ padding: "10px", textAlign: "right" }}>{item.prix}</td>
                            <td style={{ padding: "10px", textAlign: "center" }}>{item.quantite}</td>
                            <td style={{ padding: "10px", textAlign: "right" }}>
                              {item.quantite * item.prix}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Orders;
