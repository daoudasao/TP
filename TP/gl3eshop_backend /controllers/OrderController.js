import db from "../lib/prisma.js";

export default class OrderController {
  prisma = db;

  createOrder = async (req, res) => {
    try {
      const userId = req.user.id;
      const { items } = req.body;

      if (!items || items.length === 0) {
        return res.status(400).json({ status: false, msg: "Le panier est vide." });
      }

      let total = 0;
      for (const item of items) {
        total += Number(item.prix) * Number(item.qte);
      }

      const num = "CMD-" + Date.now() + "-" + Math.floor(Math.random() * 1000);

      const newCommande = await this.prisma.$transaction(async (tx) => {
        const cmd = await tx.commande.create({
          data: {
            num,
            userId,
            total,
            status: "Non payé"
          }
        });

        for (const item of items) {
          await tx.detailsCommande.create({
            data: {
              commandeId: cmd.id,
              produitId: Number(item.produitId),
              quantite: Number(item.qte),
              prix: Number(item.prix)
            }
          });
        }

        return cmd;
      });

      res.status(200).json({
        status: true,
        msg: "Commande créée avec succès",
        commande: newCommande
      });
    } catch (error) {
      console.error("Order creation error:", error);
      res.status(500).json({ status: false, msg: "Erreur lors de la création de la commande." });
    }
  };

  getIncompleteOrders = async (req, res) => {
    try {
      const userId = req.user.id;
      const incomplete = await this.prisma.commande.findMany({
        where: {
          userId: userId,
          status: "Non payé"
        },
        include: {
          DetailsCommandes: {
            include: {
              produit: true
            }
          }
        },
        orderBy: {
          createdAt: "desc"
        }
      });

      res.status(200).json({
        status: true,
        data: incomplete
      });
    } catch (error) {
      console.error("Fetch incomplete orders error:", error);
      res.status(500).json({ status: false, msg: "Erreur lors de la récupération des commandes." });
    }
  };

  payOrder = async (req, res) => {
    try {
      const { commandeId, paymentMethod } = req.body;
      if (!commandeId || !paymentMethod) {
        return res.status(400).json({ status: false, msg: "Informations de paiement manquantes." });
      }

      const order = await this.prisma.commande.findUnique({
        where: { id: Number(commandeId) }
      });

      if (!order) {
        return res.status(404).json({ status: false, msg: "Commande non trouvée." });
      }

      if (order.status === "Payé") {
        return res.status(400).json({ status: false, msg: "Cette commande est déjà payée." });
      }

      const updatedOrder = await this.prisma.commande.update({
        where: { id: Number(commandeId) },
        data: {
          status: "Payé"
        }
      });

      res.status(200).json({
        status: true,
        msg: `Paiement de ${order.total} FCFA effectué avec succès via ${paymentMethod}.`,
        commande: updatedOrder
      });
    } catch (error) {
      console.error("Order payment error:", error);
      res.status(500).json({ status: false, msg: "Erreur lors de la validation du paiement." });
    }
  };
}
