import db from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "eshop_super_secret_jwt_key_2026";

export default class UserController {
  prisma = db;

  signup = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ status: false, msg: "Veuillez fournir l'adresse email et le mot de passe." });
    }

    try {
      const existingUser = await this.prisma.user.findUnique({
        where: { email }
      });

      if (existingUser) {
        return res.status(400).json({ status: false, msg: "Cet utilisateur existe déjà." });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await this.prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          username: email.split('@')[0],
          tel: "",
          Adresse: "",
          avatar: "user.png"
        }
      });

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "24h" });

      res.status(200).json({
        status: true,
        msg: "Compte créé avec succès",
        token,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          tel: user.tel,
          Adresse: user.Adresse,
          avatar: user.avatar
        }
      });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({ status: false, msg: "Erreur lors de l'inscription." });
    }
  };

  signin = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ status: false, msg: "Veuillez fournir l'adresse email et le mot de passe." });
    }

    try {
      const user = await this.prisma.user.findUnique({
        where: { email }
      });

      if (!user) {
        return res.status(404).json({ status: false, msg: "Utilisateur non trouvé." });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ status: false, msg: "Mot de passe incorrect." });
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "24h" });

      res.status(200).json({
        status: true,
        msg: "Connexion réussie",
        token,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          firstname: user.firstname,
          lastname: user.lastname,
          tel: user.tel,
          Adresse: user.Adresse,
          avatar: user.avatar
        }
      });
    } catch (error) {
      console.error("Signin error:", error);
      res.status(500).json({ status: false, msg: "Erreur lors de la connexion." });
    }
  };

  getProfile = async (req, res) => {
    try {
      const userId = req.user.id;
      const user = await this.prisma.user.findUnique({
        where: { id: userId }
      });

      if (!user) {
        return res.status(404).json({ status: false, msg: "Utilisateur non trouvé." });
      }

      res.status(200).json({
        status: true,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          firstname: user.firstname,
          lastname: user.lastname,
          tel: user.tel,
          Adresse: user.Adresse,
          avatar: user.avatar
        }
      });
    } catch (error) {
      res.status(500).json({ status: false, msg: "Erreur lors de la récupération du profil." });
    }
  };

  updateProfile = async (req, res) => {
    try {
      const userId = req.user.id;
      const { firstname, lastname, tel, Adresse, avatar, password } = req.body;

      const dataToUpdate = {
        firstname,
        lastname,
        tel,
        Adresse,
        avatar
      };

      if (password && password.trim() !== "") {
        dataToUpdate.password = await bcrypt.hash(password, 10);
      }

      const updatedUser = await this.prisma.user.update({
        where: { id: userId },
        data: dataToUpdate
      });

      res.status(200).json({
        status: true,
        msg: "Profil mis à jour avec succès",
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          username: updatedUser.username,
          firstname: updatedUser.firstname,
          lastname: updatedUser.lastname,
          tel: updatedUser.tel,
          Adresse: updatedUser.Adresse,
          avatar: updatedUser.avatar
        }
      });
    } catch (error) {
      console.error("Update profile error:", error);
      res.status(500).json({ status: false, msg: "Erreur lors de la mise à jour." });
    }
  };

  forgotPassword = async (req, res) => {
    const { email, telephone, newPassword } = req.body;
    if (!email || !telephone || !newPassword) {
      return res.status(400).json({ status: false, msg: "Veuillez fournir toutes les informations nécessaires." });
    }

    try {
      const user = await this.prisma.user.findUnique({
        where: { email }
      });

      if (!user) {
        return res.status(404).json({ status: false, msg: "Compte non trouvé pour cet e-mail." });
      }

      if (user.tel !== telephone) {
        return res.status(400).json({ status: false, msg: "Les informations de récupération (téléphone) sont incorrectes." });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      await this.prisma.user.update({
        where: { id: user.id },
        data: { password: hashedPassword }
      });

      res.status(200).json({
        status: true,
        msg: "Votre mot de passe a été réinitialisé avec succès."
      });
    } catch (error) {
      console.error("Forgot password error:", error);
      res.status(500).json({ status: false, msg: "Erreur lors de la récupération." });
    }
  };
}
