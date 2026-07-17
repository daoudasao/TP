import React, { useState } from "react";
import btnPlus from "../img/icons/add.png";
import btnMoins from "../img/icons/minus.png";
import btnDelete from "../img/icons/delete.png";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { APP_URI } from "../conf";

function Cart({ panier, setPanier }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const plusQtePanier = (produit) => {
    const newPanier = panier.map((item) => {
      if (item.produit.id === produit.id) return { ...item, qte: item.qte + 1 };
      return item;
    });
    setPanier(newPanier);
  };

  const minusQtePanier = (produit) => {
    const newPanier = panier.map((item) => {
      if (item.produit.id === produit.id)
        if (item.qte > 1) return { ...item, qte: item.qte - 1 };
      return item;
    });
    setPanier(newPanier);
  };

  const suppItemPanier = (produit) => {
    const newPanier = panier.filter((item) => item.produit.id !== produit.id);
    setPanier(newPanier);
  };

  const handleCheckout = async () => {
    setErrorMsg("");
    if (panier.length === 0) {
      setErrorMsg("Votre panier est vide.");
      return;
    }

    if (!user) {
      navigate("/signin", { state: { from: { pathname: "/panier" } } });
      return;
    }

    setLoading(true);
    try {
      const items = panier.map((item) => ({
        produitId: item.produit.id,
        qte: item.qte,
        prix: item.produit.prix,
      }));

      const response = await axios.post(`${APP_URI}/orders`, { items });
      if (response.data.status) {
        const createdCommande = response.data.commande;
        setPanier([]);
        navigate("/checkout", { state: { commande: createdCommande } });
      } else {
        setErrorMsg(response.data.msg);
      }
    } catch (err) {
      console.error("Checkout confirmation error:", err);
      setErrorMsg(err.response?.data?.msg || "Erreur lors de la validation du panier.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div id="panier">
        {errorMsg && <p className="erreur" style={{ color: "#d9534f", fontWeight: "bold", textAlign: "center" }}>{errorMsg}</p>}
        <table>
          <thead>
            <tr>
              <th className="photo">Photo</th>
              <th className="nom">Nom</th>
              <th className="prix">Prix (F CFA)</th>
              <th className="quantite">Quantité</th>
              <th className="total">Total (F CFA)</th>
              <th className="action">Action</th>
            </tr>
          </thead>
          <tbody>
            {panier.map((item) => {
              let imageSrc;
              try {
                imageSrc = require(`../img/products/${item.produit.photo}`);
              } catch (e) {
                imageSrc = require("../img/user.png");
              }

              return (
                <tr key={item.produit.id}>
                  <td className="photo">
                    <img
                      src={imageSrc}
                      alt={item.produit.nom}
                    />
                  </td>
                  <td className="nom">{item.produit.nom}</td>
                  <td className="prix">{item.produit.prix}</td>
                  <td className="quantite">{item.qte}</td>
                  <td className="total">{item.qte * item.produit.prix}</td>
                  <td className="action">
                    <button
                      className="plus-panier"
                      onClick={() => plusQtePanier(item.produit)}
                    >
                      <img src={btnPlus} alt="Plus" />
                    </button>
                    <button
                      className="minus-panier"
                      onClick={() => minusQtePanier(item.produit)}
                    >
                      <img src={btnMoins} alt="Moins" />
                    </button>
                    <button
                      className="remove-panier"
                      onClick={() => suppItemPanier(item.produit)}
                    >
                      <img src={btnDelete} alt="Supprimer" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="2" className="grandtotal">
                GRAND TOTAL (FCFA)
              </td>
              <td colSpan="4" className="grandtotalv">
                {panier.reduce(
                  (total, item) => total + item.qte * item.produit.prix,
                  0,
                )}
              </td>
            </tr>
          </tfoot>
        </table>
        <div id="btns-confirmer-annuler-panier">
          <button id="confirmer-payer" onClick={handleCheckout} disabled={loading}>
            {loading ? "Validation..." : "Confirmer le panier et payer"}
          </button>
          <button id="vider-panier" onClick={() => setPanier([])} disabled={loading}>
            Vider le panier et reprendre
          </button>
        </div>
      </div>
    </main>
  );
}
export default Cart;
