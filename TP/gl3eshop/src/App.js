import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import SignOut from "./components/SignOut";
import DetailsProduit from "./components/DetailsProduit";
import ForgotPassword from "./components/ForgotPassword";
import Profile from "./components/Profile";
import Checkout from "./components/Checkout";
import Orders from "./components/Orders";
import Payment from "./components/Payment";
import { AuthProvider } from "./context/AuthContext";

function App() {
  const savedPanier = localStorage.getItem("panier");
  const [panier, setPanier] = useState(() => {
    if (!savedPanier) return [];
    try {
      const parsed = JSON.parse(savedPanier);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  });
//console.log("panier", panier);
  useEffect(() => {
    localStorage.setItem("panier", JSON.stringify(panier));
  }, [panier]);

  return (
    <AuthProvider>
      <Router>
        <Header panier={panier} />
        <Routes>
          <Route
            path="/"
            element={<Home panier={panier} setPanier={setPanier} />}
          />
          <Route
            path="/cart"
            element={<Cart panier={panier} setPanier={setPanier} />}
          />
          <Route
            path="/panier"
            element={<Cart panier={panier} setPanier={setPanier} />}
          />
          <Route
            path="/details/:id"
            element={<DetailsProduit panier={panier} setPanier={setPanier} />}
          />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/connexion" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/inscription" element={<SignUp />} />
          <Route path="/signout" element={<SignOut />} />
          <Route path="/deconnexion" element={<SignOut />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/commandes" element={<Orders />} />
          <Route path="/paiement" element={<Payment />} />
        </Routes>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
