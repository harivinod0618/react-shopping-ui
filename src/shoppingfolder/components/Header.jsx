import React from 'react';
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";

const Header = () => {
  return (
    <div className='header-section'>

      {/* Left - Logo */}
      <div className="left">
        <h2 className="logo">Shop on Hands</h2>
      </div>

      {/* Center - Navigation */}
      <div className="center">
        <ul>
          <li>Men</li>
          <li>Women</li>
          <li>Kids</li>
          <li>Fashion</li>
        </ul>
      </div>

      {/* Search */}
      <div className="search">
        <input type="text" placeholder="Search your style..." />
        <FaSearch className="search-icon" />
      </div>

      {/* Right - User + Cart */}
      <div className="right">
        <div className="signin">
          <FaUser />
          <span>Signin</span>
        </div>

        <div className="cart">
          <FaShoppingCart />
          <span>Cart</span>
        </div>
      </div>

    </div>
  );
};

export default Header;