import React, { useState, useRef, useEffect } from "react";
import styles from "./header-style.module.css";

export default function CategoryDropdown({ categories, theme, navigate }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownVisible((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownVisible(false);
        setActiveCategory(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleParentClick = (categoryId) => {
    if (window.innerWidth <= 991) {
      setActiveCategory((prev) => (prev === categoryId ? null : categoryId));
    }
  };

  return (
    <div
      className={styles.categoryDropdown}
      ref={dropdownRef}
      onMouseEnter={() => window.innerWidth > 991 && setIsDropdownVisible(true)}
      onMouseLeave={() => window.innerWidth > 991 && setIsDropdownVisible(false)}
    >
      <span
        className={
          theme === "dark" ? styles.categoryText : styles.categoryTextLight
        }
        onClick={toggleDropdown}
      >
        Категории
      </span>
      <div
        className={`${theme === "dark" ? styles.dropdownMenu : styles.dropdownMenuLight} ${
          isDropdownVisible ? styles.visible : styles.hidden
        }`}
      >
        {categories.length > 0 ? (
          categories.map((parentCategory) => (
            <div
              key={parentCategory.category_id}
              className={
                theme === "dark" ? styles.parentItem : styles.parentItemLight
              }
              onMouseEnter={() =>
                window.innerWidth > 991 &&
                setActiveCategory(parentCategory.category_id)
              }
              onMouseLeave={() => window.innerWidth > 991 && setActiveCategory(null)}
              onClick={() => handleParentClick(parentCategory.category_id)}
            >
              <div
                className={
                  theme === "dark"
                    ? styles.parentContent
                    : styles.parentContentLight
                }
              >
                <span>{parentCategory.category_name}</span>
                {parentCategory.childCategories?.length > 0 && (
                  <span className={styles.chevron}>›</span>
                )}
              </div>
              {activeCategory === parentCategory.category_id &&
                parentCategory.childCategories?.length > 0 && (
                  <div
                    className={
                      theme === "dark" ? styles.childMenu : styles.childMenuLight
                    }
                  >
                    {parentCategory.childCategories.map((childCategory) => (
                      <div
                        key={childCategory.category_id}
                        className={
                          theme === "dark"
                            ? styles.childItem
                            : styles.childItemLight
                        }
                        onClick={() => {
                          navigate(`/category/${childCategory.category_id}`);
                          setIsDropdownVisible(false); // Закрываем меню после выбора
                        }}
                      >
                        {childCategory.category_name}
                      </div>
                    ))}
                  </div>
                )}
            </div>
          ))
        ) : (
          <div className={styles.parentItem}>Загрузка...</div>
        )}
      </div>
    </div>
  );
}