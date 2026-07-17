import { Link } from "react-router-dom";

const BadgeProduit = ({ produit, panier, setPanier }) => {
  const addToPanier = () => {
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

  return (
    <>
      <div className="produit-badge">
        <div className="produit-image">
          <img
            src={require(`../img/products/${produit.photo}`)}
            alt={produit.nom}
          />
        </div>
        <div className="produit-details">
          <h2>{produit.nom}</h2>
          <h3>{produit.prix} FCFA</h3>
        </div>
        <div className="produit-bouton">
          <button className="ajout-panier-btn" onClick={addToPanier}>
            +Panier
          </button>
          <Link to={`/details/${produit.id}`} className="details-btn">
            <button className="details-btn">Détails</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default BadgeProduit;
