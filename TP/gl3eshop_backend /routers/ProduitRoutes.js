import express from "express" 
import ProduitController from "../controllers/ProduitController.js" 

const produitRouter = express.Router() 
const produitController = new ProduitController() 

produitRouter.get("/produits/:element", produitController.findProduit) 
produitRouter.get("/produits", produitController.getProduits) 
produitRouter.post("/produits", produitController.createProduit) 
produitRouter.put("/produits/:id", produitController.updateProduit) 
produitRouter.delete("/produits/:id", produitController.deleteProduct) 

export default produitRouter 