import React from "react";
import { Link, useParams } from "react-router-dom";
import axios from 'axios';
import useSWR from 'swr';
import { APP_URI } from '../conf.js';

function DetailsProduit({ panier, setPanier }) {
  const { id } = useParams();

  const getProduit = async () => {
    try {
      const response = await axios.get(`${APP_URI}/produits/${id}`);
      const { data } = response.data;
      return data;
    } catch (err) {
      return null;
    }
  };

  const { data: produit, error, isLoading } = useSWR(`produit-${id}`, getProduit);

  const addToPanier = () => {
    if (!produit) return;
    const produitInPanier = panier.find(
      (item) => item.produit.id === produit.id,
    );
    if (produitInPanier) {
      const panierSansProduit = panier.filter(
        (item) => item.produit.id !== produit.id,
      );
      const newPanier = [
        ...panierSansProduit,
        { produit, qte: produitInPanier.qte + 1 },
      ];
      setPanier(newPanier);
    } else {
      const newPanier = [...panier, { produit, qte: 1 }];
      setPanier(newPanier);
    }
  };

  if (isLoading) {
    return (
      <main style={{ padding: "50px", textAlign: "center" }}>
        <h2>Chargement du produit en cours...</h2>
      </main>
    );
  }

  if (error || !produit) {
    return (
      <main style={{ padding: "50px", textAlign: "center" }}>
        <h2 style={{ color: "#d9534f" }}>Erreur 404 - Produit non existant</h2>
        <p>Le produit demandé n'existe pas ou a été supprimé.</p>
        <Link className="like-btn" to="/" style={{ display: "inline-block", marginTop: "20px" }}>
          Retour à l'accueil
        </Link>
      </main>
    );
  }

  let imageSrc;
  try {
    imageSrc = require(`../img/products/${produit.photo}`);
  } catch (e) {
    imageSrc = require("../img/user.png");
  }

  return (
    <main>
      <div id="details-photo">
        <img
          src={imageSrc}
          alt={produit.nom}
        />
      </div>
      <div id="details-droite">
        <div id="details-nom-cat-prix">
          <div id="details-nom-cat">
            <h2>{produit.nom}</h2>
            <span>{produit.categorie}</span>
          </div>
          <div id="details-prix">
            <span>{produit.prix}</span> FCFA
          </div>
        </div>
        <div id="details-description">{produit.description}</div>
        <div id="details-boutons">
          <Link className="like-btn" to="/">
            Retour
          </Link>
          <button className="like-btn">Liker</button>
          <button className="ajout-panier-btn" onClick={addToPanier}>
            +Panier
          </button>
        </div>
      </div>
    </main>
  );
}

export default DetailsProduit;
