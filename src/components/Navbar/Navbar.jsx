import React, { useContext, useState } from 'react'
import './Navbar.css'
import {assets} from '../../assets/assets'
import {Link} from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'

const Navbar = ({setShowLogin}) => {

  const [menu, setMenu] = useState("Home");

  const {getTotalCartAmount} = useContext(StoreContext);
  return (
    <div className='Navbar'>
      <Link to='/'><img src={assets.logo} alt="" className='logo'/></Link>
      <ul className="navbar-menu">
        <Link to='/' onClick={()=> setMenu("Home")} className={menu === "Home"?"Active":""}>Home</Link>
        <a href='#explore-menu' onClick={()=> setMenu("Menu")} className={menu === "Menu"?"Active":""}>Menu</a>
        <a href='#app-download' onClick={()=> setMenu("Mobile-app")} className={menu === "Mobile-app"?"Active":""}>Mobile-app</a>
        <a href='#footer' onClick={()=> setMenu("Contact-us")} className={menu === "Contact-us"?"Active":""}>Contact-us</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
            <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
            <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        <button onClick={()=>setShowLogin(true)}>Sign In</button>
      </div>
    </div>
  )
}

export default Navbar
