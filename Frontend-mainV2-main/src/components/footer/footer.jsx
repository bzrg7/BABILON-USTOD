import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";
import styles from "./footer.module.css";
import Memorial from '../memorial/memorial';

export default function Footer() {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.row}>
          <Memorial/>
          <div className={styles.column}>
            <h5 className={styles.columnTitle}>Информация</h5>
            <ul className={styles.list}>
              {[
                { title: "Главная", path: "/" },
                { title: "О нас", path: "/" },
                { title: "Пройти тест", path: "/quiz" },
              ].map((item, index) => (
                <li key={index}>
                  <Link to={item.path} className={styles.link}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h5 className={styles.columnTitle}>Время работы</h5>
            <ul className={styles.list}>
              <li>ул. Дехлави 4 | Душанбе, Таджикистан</li>
              <li>24/7</li>
              <li>Без перерыва</li>
            </ul>
          </div>

          <div className={styles.column}>
            <h5 className={styles.columnTitle}>Контакты</h5>
            <ul className={styles.list}>
              {[
                { href: "tel:+992 918 61-61-61", text: "+992 918 61-61-61" },
                { href: "mailto:info@babilon-m.tj", text: "info@babilon-m.tj" },
              ].map((contact) => (
                <li key={contact.href}>
                  <a href={contact.href} className={styles.link}>
                    {contact.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h5 className={styles.columnTitle}>Социальные сети</h5>
            <div className={styles.socialIcons}>
              {[
                {
                  Icon: FaFacebook,
                  href: "https://www.facebook.com/babilon.mobile.tajikistan",
                },
                {
                  Icon: FaInstagram,
                  href: "https://www.instagram.com/babilon.mobile/",
                },
              ].map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={24} />
                  <span className={styles.visuallyHidden}>
                    Social Media Link
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.copyright}>
          <p>
            &copy; {new Date().getFullYear()} Babilon Ustod. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
