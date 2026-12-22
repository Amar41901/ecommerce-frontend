
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  ChevronDown,
  Package,
} from "lucide-react";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/authSlice";

import "./Header.css";

const Header = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items || []);

  // Calculate total cart quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );

  const isLoggedIn = Boolean(user);
  const isAdmin = user?.role === "admin";
  const isCustomer = user?.role === "customer";

  // Product search
  const handleSearch = (e) => {
    e.preventDefault();

    const search = searchTerm.trim();

    if (search) {
      navigate(`/products?search=${encodeURIComponent(search)}`);
      setSearchTerm("");
      setIsMenuOpen(false);
    }
  };

  // Logout
  const handleLogout = () => {
    dispatch(logout());
    setIsProfileOpen(false);
    setIsMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">

        {/* Logo */}
        <Link to="/" className="header-logo" onClick={closeMenu}>
          <img
            src="/images/amarokart-logo.png"
            alt="AmaroKart Logo"
            className="logo-image"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className={`header-nav ${isMenuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/products" onClick={closeMenu}>
            Products
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          {/* Admin Navigation */}
          {isAdmin && (
            <NavLink
              to="/admin/dashboard"
              className="mobile-dashboard-link"
              onClick={closeMenu}
            >
              Admin Dashboard
            </NavLink>
          )}

          {/* Customer Navigation */}
          {isCustomer && (
            <NavLink
              to="/customer/dashboard"
              className="mobile-dashboard-link"
              onClick={closeMenu}
            >
              My Dashboard
            </NavLink>
          )}
        </nav>

        {/* Search */}
        <form className="header-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button type="submit" aria-label="Search products">
            <Search size={19} />
          </button>
        </form>

        {/* Header Actions */}
        <div className="header-actions">

          {/* Customer Cart */}
          {isCustomer && (
            <Link to="/cart" className="cart-link">
              <ShoppingCart size={22} />
              <span>Cart</span>

              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </Link>
          )}

          {/* Guest Login */}
          {!isLoggedIn && (
            <div className="auth-buttons">
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/register" className="register-btn">
                Register
              </Link>
            </div>
          )}

          {/* Logged-in User Profile */}
          {isLoggedIn && (
            <div className="profile-container">

              <button
                className="profile-btn"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                aria-expanded={isProfileOpen}
              >
                <User size={20} />

                <span>{user.name || "My Account"}</span>

                <ChevronDown size={16} />
              </button>

              {isProfileOpen && (
                <div className="profile-dropdown">

                  <div className="profile-info">
                    <strong>{user.name}</strong>
                    <small>{user.email}</small>
                    <span className="user-role">
                      {user.role}
                    </span>
                  </div>

                  <div className="dropdown-divider" />

                  {/* Admin Dashboard */}
                  {isAdmin && (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <LayoutDashboard size={17} />
                      Admin Dashboard
                    </Link>
                  )}

                  {/* Customer Dashboard */}
                  {isCustomer && (
                    <Link
                      to="/customer/dashboard"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <LayoutDashboard size={17} />
                      My Dashboard
                    </Link>
                  )}

                  {/* Profile */}
                  <Link
                    to={isAdmin ? "/admin/profile" : "/customer/profile"}
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <User size={17} />
                    My Profile
                  </Link>

                  {/* Customer Orders */}
                  {isCustomer && (
                    <Link
                      to="/customer/dashboard"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <Package size={17} />
                      My Orders
                    </Link>
                  )}

                  <div className="dropdown-divider" />

                  {/* Logout */}
                  <button
                    className="logout-btn"
                    onClick={handleLogout}
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;
