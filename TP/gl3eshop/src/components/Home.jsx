import React, { useState, useEffect } from "react";
import axios from "axios";
import useSWR from "swr";
import { APP_URI } from "../conf.js";
import BadgeProduit from "./BadgeProduit";


function Home({ panier, setPanier }) {
  const [filter, setFilter] = useState({
    nom: "",
    cat: "Tout",
    prixmin: "",
    prixmax: "",
  });

  const [loading, setLoading] = useState(true);
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    const getProduits = async () => {
      try {
        const response = await axios.get(`${APP_URI}/produits`);
        const { data } = response.data;
        setProduits(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    getProduits();
  }, []);
  if (loading) return <h2>Chargement des produits en cours...</h2>;

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter({ ...filter, [name]: value });
  };
  const produitsFiltres = produits.filter((produit) => {
    const nomMatch = produit.nom
      .toLowerCase()
      .includes(filter.nom.toLowerCase());
    const catMatch = filter.cat === "Tout" || produit.categorie === filter.cat;
    const prixMinMatch =
      filter.prixmin === "" || produit.prix >= parseFloat(filter.prixmin);
    const prixMaxMatch =
      filter.prixmax === "" || produit.prix <= parseFloat(filter.prixmax);
    return nomMatch && catMatch && prixMinMatch && prixMaxMatch;
  });
  return (
    <main>
      <section id="produits" className="produits">
        <div id="produits-liste" className="produits-liste">
          {produitsFiltres.map((produit) => (
            <div key={produit.id} className="produit-item">
              <BadgeProduit
                key={produit.id}
                produit={produit}
                panier={panier}
                setPanier={setPanier}
              />
            </div>
          ))}
        </div>
        <div id="produits-boutons">
          <a href="produits.html">Voir plus</a>
        </div>
      </section>
      <aside id="filtre">
        <form>
          <div className="form-group">
            <label htmlFor="nom">Produit:</label>
            <input
              type="search"
              className="form-control"
              name="nom"
              id="nom"
              placeholder="Que cherchez-vous?"
              onChange={handleFilterChange}
              value={filter.nom}
            />
          </div>
          <div className="form-group">
            <label htmlFor="cat">Categorie:</label>
            <select
              name="cat"
              id="cat"
              className="form-control"
              onChange={handleFilterChange}
              value={filter.cat}
            >
              <option value="Tout">Toutes les catégories</option>
              <option value="Habits/Mode">Habits/Mode</option>
              <option value="Electronique">Appareils électroniques</option>
              <option value="Meuble">Meubles</option>
              <option value="Cosmétique">Produits cosmétiques</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="prixmin">Prix min:</label>
            <input
              type="text"
              className="form-control"
              name="prixmin"
              id="prixmin"
              placeholder="Prix min"
              onChange={handleFilterChange}
              value={filter.prixmin}
            />
          </div>
          <div className="form-group">
            <label htmlFor="prixmax">Prix max:</label>
            <input
              type="text"
              className="form-control"
              name="prixmax"
              id="prixmax"
              placeholder="Prix max"
              onChange={handleFilterChange}
              value={filter.prixmax}
            />
          </div>
          <div>
            <button type="submit" className="btn btn-primary" id="btn-filter">
              Filtrer les produits
            </button>
          </div>
        </form>
      </aside>
    </main>
  );
}

export default Home;
