import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaSun, FaMoon } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import logoLight from "../../assets/img/light-logo.png";
import logoDark from "../../assets/img/dark-logo.png";
import styles from "./header-style.module.css";
import AvatarIcon from "../avatar_profile/avatar_profile";
import SearchBar from "./search_bar";
import CategoryDropdown from "./category-dropdown";

export default function Header({ theme, setTheme }) {
  const userData = localStorage.getItem("data");
  const navigate = useNavigate();
  const { category } = useSelector((store) => store.header);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          "https://youtalok-ustod-api-a728.twc1.net/api/parentCategory"
        );
        const parentCategories = response.data.parentCategory;
        if (Array.isArray(parentCategories)) {
          const fetchChildCategories = await Promise.all(
            parentCategories.map(async (parent) => {
              try {
                const res = await axios.get(
                  `https://youtalok-ustod-api-a728.twc1.net/api/category?parent_id=${parent.category_id}`
                );
                return {
                  ...parent,
                  childCategories: res.data.childCategory || [],
                };
              } catch {
                return { ...parent, childCategories: [] };
              }
            })
          );
          setCategories(fetchChildCategories);
        }
      } catch {
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  return (
    <Navbar expand="lg" className={`${styles.navbar} ${theme=="light"?styles.bgLight:styles.bgDark}`} >
      <Container fluid>
        <Navbar.Brand onClick={() => navigate("/")} className={styles.brand}>
          <img
            className={styles.headerLogo}
            src={theme === "light" ? logoLight : logoDark}
            alt="Вавилон"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <SearchBar theme={theme} navigate={navigate} />
          
          <Nav className={styles.nav}>
            <CategoryDropdown
              categories={categories}
              theme={theme}
              navigate={navigate}
            />
            <Nav.Link
              onClick={() => navigate("/be-teacher")}
              className={theme === "dark" ? styles.navLink : ""}
            >
              Стать наставником
            </Nav.Link>
            <Nav.Link
              className={theme === "dark" ? styles.navLink : ""}
              onClick={() => navigate("/quiz")}
            >
              Пройдите тест
            </Nav.Link>
          </Nav>

          <Button
            variant="link"
            onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
            className={styles.themeButton}
          >
            {theme === "dark" ? (
              <FaSun className={styles.themeIcon} />
            ) : (
              <FaMoon className={styles.themeIcon} />
            )}
          </Button>

          {userData == null ? (
            <Button
              className={styles.authButton}
              onClick={() => navigate("/register")}
            >
              Регистрация
            </Button>
          ) : (
            <AvatarIcon />
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}