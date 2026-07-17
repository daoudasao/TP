import React from 'react'
import Logo from '../img/icons/ico-eshop-s.png'
import User_avatar from '../img/user.png'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Header({ panier = [] }) {
    const { user } = useAuth();

    function userMenuToggle(event) {
        const menu = document.querySelector('.menu')
        event.preventDefault()
        menu.classList.toggle('active')
    }  

    const panierQte = panier.reduce( 
      (nbr, item) => nbr + item.qte, 0 
    ) 

    const formattedDate = new Date().toLocaleDateString('fr-FR');

    let avatarSrc = User_avatar;
    if (user && user.avatar && user.avatar !== "user.png") {
        try {
            avatarSrc = require(`../img/${user.avatar}`);
        } catch (e) {
            avatarSrc = User_avatar;
        }
    }

    return (
        <header>
            <div id="header-top">
                <div id="logo-nom">
                    <img src={Logo} alt="Logo de eshop" />
                    <h1>Shopez en toute sécurité !</h1>
                </div>
                <div id="user-nav">
                    <div id="user">
                        <div className="profile" onClick={userMenuToggle}>
                            <h3>
                              {user ? (user.firstname || user.username || user.email) : "Visiteur"}
                              <br/>
                              <span>Vu le {formattedDate}</span>
                            </h3>
                            <div className="imgBx">
                                <img src={avatarSrc} alt="Avatar" />
                            </div>
                        </div>
                        <div className="menu">
                            <ul>
                                {!user ? (
                                    <>
                                        <li><NavLink to="/signin"><ion-icon name="log-in-outline"></ion-icon>Connexion</NavLink></li>
                                        <li><NavLink to="/signup"><ion-icon name="person-add-outline"></ion-icon>Inscription</NavLink></li>
                                    </>
                                ) : (
                                    <>
                                        <li><NavLink to="/profile"><ion-icon name="person-outline"></ion-icon>Profile</NavLink></li>
                                        <li><NavLink to="/commandes"><ion-icon name="cart-outline"></ion-icon>Mes commandes</NavLink></li>
                                        <li><NavLink to="/signout"><ion-icon name="log-out-outline"></ion-icon>Déconnexion</NavLink></li>
                                    </>
                                )}
                            </ul>
                        </div>
                    </div>
                    <nav>
                        <ul>
                            <li><NavLink to="/" className={({isActive}) => (isActive ? 'active' : '')}>
                             Accueil</NavLink></li>
                            <li><NavLink to="/panier" className="">
                            Panier (<span id="nav-panier">{ panierQte }</span>)</NavLink></li> 
                        </ul>
                    </nav>
                </div>
            </div>
            <div id="header-banniere">
                <div id="banniere_promo">
                    -20% <br />
                    Faites le plein du panier &#129321;
                </div>
                <div id="banniere_bouton">
                    <marquee behavior direction>
                    Livraison partout au Mali. Satisfait ou remboursé sur 3 jours !
                    </marquee>
                    <Link to="/" className="bouton_rouge">Voir les produits <img src={require("../img/icons/fleche.png")} 
                    alt="produit" /></Link>
                </div>
            </div>
        </header>
  )
}

export default Header;