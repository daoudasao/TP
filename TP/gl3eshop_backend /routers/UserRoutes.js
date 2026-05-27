import express from "express";
import UserController from "../controllers/UserController.js";
import OrderController from "../controllers/OrderController.js";
import { requireAuth } from "../lib/auth.js";

const router = express.Router();
const userController = new UserController();
const orderController = new OrderController();

router.post("/auth/signup", userController.signup);
router.post("/auth/signin", userController.signin);
router.get("/auth/me", requireAuth, userController.getProfile);
router.put("/auth/profile", requireAuth, userController.updateProfile);
router.post("/auth/forgot", userController.forgotPassword);

router.post("/orders", requireAuth, orderController.createOrder);
router.get("/orders/incomplete", requireAuth, orderController.getIncompleteOrders);
router.post("/orders/pay", requireAuth, orderController.payOrder);

export default router;
