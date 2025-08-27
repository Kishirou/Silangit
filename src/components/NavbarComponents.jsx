import { useState, useEffect } from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { navLinks } from "../data/index";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import React from "react";

const NavbarComponents = () => {
  const [changeColor, setChangeColor] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const changeBackgroundColor = () => {
    if (window.scrollY > 10) {
      setChangeColor(true);
    } else {
      setChangeColor(false);
    }
  };

  useEffect(() => {
    changeBackgroundColor();
    window.addEventListener("scroll", changeBackgroundColor);
    const adminStatus = localStorage.getItem("isAdminLoggedIn");
    setIsAdminLoggedIn(adminStatus === "true");
    return () => {
      window.removeEventListener("scroll", changeBackgroundColor);
    };
  }, []);

  const isPeraturanActive = location.pathname.startsWith("/peraturan-");
  const isTentangKamiActive = [
    "/Profil",
    "/Struktur-Organisasi",
    "/Tujuan",
    "/Tim-Pengembang-Website",
  ].includes(location.pathname);

  const handleUserIconClick = () => {
    if (isAdminLoggedIn) {
      navigate("/admin/dashboard");
    } else {
      navigate("/login");
    }
  };

  const handleNavClick = (path) => {
    navigate(path);
  };

  return (
    <div>
      <Navbar
        expand="lg"
        className={changeColor ? "color-active" : ""}
        fixed="top"
        style={{ zIndex: 1030 }}
      >
        <Container>
          <Navbar.Brand
            as={NavLink}
            to="/"
            className="d-flex align-items-center text-decoration-none"
          >
            <div className="logo-container me-3">
              <img
                src="/src/assets/img/LOGOSK.png"
                alt="SILANGIT Logo"
                className="logo-img"
              />
            </div>
            <div>
              <div className="brand-title">SILANGIT</div>
              <div className="brand-subtitle">Sistem Informasi Sekar Langit</div>
            </div>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto text-center d-flex align-items-center">
              {navLinks.map((link) => {
                return (
                  <div className="nav-link" key={link.id}>
                    <NavLink
                      to={`/${link.path}`}
                      className={({ isActive, isPending }) =>
                        isPending ? "pending" : isActive ? "active" : ""
                      }
                      end
                    >
                      {link.text}
                    </NavLink>
                  </div>
                );
              })}

              <div className="ms-3">
                <Button
                  className={`btn btn-outline-secondary rounded-circle p-2 user-icon-btn ${
                    isAdminLoggedIn ? "admin-logged-in" : ""
                  }`}
                  onClick={handleUserIconClick}
                  title={isAdminLoggedIn ? "Dashboard Admin" : "Login Admin"}
                >
                  <i
                    className={`fa-solid ${
                      isAdminLoggedIn ? "fa-user-shield" : "fa-user"
                    }`}
                  ></i>
                </Button>
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
};

export default NavbarComponents;
