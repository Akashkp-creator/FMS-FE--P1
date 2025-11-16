// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import {
  publicNavLinks,
  roleBasedNavLinks,
  commonAuthLinks,
} from "../../config/navigation";
import {
  Menu,
  X,
  LogIn,
  Home,
  Building2,
  Users,
  BarChart3,
  Phone,
} from "lucide-react";
import styles from "./Navbar.module.css";
// import { Link, NavLink } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/authSlice/authSlice";
import api from "../../utils/axiosConfig"; // 👈 your custom axios instance
// import { useLocation } from "react-router-dom";
import { Link, NavLink } from "react-router-dom";

const logoutUser = async () => {
  try {
    const res = await api.post("/auth/logout"); // ✅ your backend logout route
    return res.data;
  } catch (error) {
    console.error("Logout failed:", error.response?.data || error.message);
    throw error;
  }
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ===============================
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  // console.log(user, isAuthenticated);
  // Get role-specific navigation links
  const getRoleBasedLinks = () => {
    if (!user || !user.role) return [];
    return roleBasedNavLinks[user.role] || [];
  };
  // console.log(getRoleBasedLinks());

  const getAllNavLinks = () => {
    if (!isAuthenticated || !user || !user.role) {
      return [...publicNavLinks];
    }

    const roleLinks = getRoleBasedLinks();
    return [...roleLinks, ...commonAuthLinks]; // add shared links if needed
  };
  // console.log(getAllNavLinks());
  // ===============================

  // const navItems = [
  //   { label: "Home", href: "/", icon: <Home size={18} /> },
  //   { label: "Features", href: "/features", icon: <BarChart3 size={18} /> },
  //   { label: "Franchises", href: "/franchises", icon: <Building2 size={18} /> },
  //   { label: "Partners", href: "/partners", icon: <Users size={18} /> },
  //   { label: "Contact", href: "/contact", icon: <Phone size={18} /> },
  // ];
  const navItems = getAllNavLinks();

  return (
    <>
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
        <div className={styles.navContainer}>
          {/* Logo */}
          <div className={styles.logo}>
            <Building2 className={styles.logoIcon} />
            <span className={styles.logoText}>Snipe Partner</span>
          </div>

          {/* Navigation Links - Desktop */}
          <div className={styles.navLinks}>
            {navItems.map((item, index) => (
              <NavLink
                key={item.label}
                to={item.href} // ✅ use "to" instead of "href"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.activeLink : ""}`
                }
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className={styles.ctaButtons}>
            {/* <button className={styles.loginBtn}>
              <LogIn size={18} />
              <span>Login</span>
            </button> */}
            {/* <NavLink
              to="/login"
              className={({ isActive }) =>
                `${styles.loginBtn} ${isActive ? styles.activeLoginBtn : ""}`
              }
            >
              <LogIn size={18} />
              <span>Login</span>
            </NavLink> */}
            {isAuthenticated ? (
              <>
                {/* <span className={styles.welcomeText}>
                  {user?.name || "User"}😊
                </span> */}
                {/* // ✅ Show Logout when user is logged in */}
                <button
                  className={styles.loginBtn}
                  onClick={() => {
                    // Optional: dispatch logout action here if using Redux
                    dispatch(logout());
                    logoutUser();
                    console.log("User logged out");
                  }}
                >
                  <LogIn size={18} style={{ transform: "rotate(180deg)" }} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                {/* // ✅ Show Login when user is not authenticated */}
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `${styles.loginBtn} ${
                      isActive ? styles.activeLoginBtn : ""
                    }`
                  }
                >
                  <LogIn size={18} />
                  <span>Login</span>
                </NavLink>
                <button className={styles.getStartedBtn}>Get Started</button>{" "}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {/* <div
        className={`${styles.mobileMenu} ${
          isMenuOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <div className={styles.mobileMenuContent}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={styles.mobileNavLink}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className={styles.mobileNavIcon}>{item.icon}</span>
              {item.label}
            </a>
          ))}
          <div className={styles.mobileCtaButtons}>
            <Link to="/login" className={styles.mobileLoginBtn}>
              <LogIn size={18} />
              <span>Login</span>
            </Link>

            <button className={styles.mobileGetStartedBtn}>Get Started</button>
          </div>
        </div>
      </div> */}
      {/* Mobile Menu */}
      <div
        className={`${styles.mobileMenu} ${
          isMenuOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <div className={styles.mobileMenuContent}>
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={styles.mobileNavLink}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className={styles.mobileNavIcon}>{item.icon}</span>
              {item.label}
            </Link>
          ))}

          <div className={styles.mobileCtaButtons}>
            {isAuthenticated ? (
              <>
                <p className={styles.mobileWelcome}>
                  👋 Welcome, {user?.name || "User"}
                </p>

                <button
                  className={styles.mobileLoginBtn}
                  onClick={() => {
                    dispatch(logout());
                    logoutUser();
                    setIsMenuOpen(false);
                  }}
                >
                  <LogIn size={18} style={{ transform: "rotate(180deg)" }} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className={styles.mobileLoginBtn}
                onClick={() => setIsMenuOpen(false)}
              >
                <LogIn size={18} />
                <span>Login</span>
              </Link>
            )}

            <button
              className={styles.mobileGetStartedBtn}
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop for mobile menu */}
      {isMenuOpen && (
        <div className={styles.backdrop} onClick={() => setIsMenuOpen(false)} />
      )}
    </>
  );
};

export default Navbar;
