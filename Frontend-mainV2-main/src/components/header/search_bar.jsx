import React, { useState, useRef, useEffect } from "react";
import { Form, InputGroup, Button } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import axios from "axios";
import styles from "./header-style.module.css";

export default function SearchBar({ theme, navigate }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState(null);
  const searchRef = useRef(null);

  const handleSearchChange = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query) {
      try {
        const response = await axios.get(
          `https://youtalok-ustod-api-a728.twc1.net/api/course_search?course=${query}`
        );
        setSearchResults(response.data);
        setSearchError(null);
      } catch {
        setSearchResults([]);
        setSearchError("Курсы не найдены");
      }
    } else {
      setSearchResults([]);
      setSearchError(null);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={searchRef} className={styles.searchContainer}>
      <InputGroup className={styles.searchGroup}>
        <Form.Control
          type="search"
          placeholder="Поиск"
          value={searchQuery}
          onChange={handleSearchChange}
          className={theme === "dark" ? styles.searchInput : styles.searchInpLight}
        />
        <Button
          variant="outline-secondary"
          className={theme === "dark" ? styles.searchButton : styles.inp}
        >
          <FaSearch />
        </Button>
      </InputGroup>

      {searchResults.length > 0 && (
        <div
          className={
            theme === "dark" ? styles.searchResults : styles.searchResultsLight
          }
        >
          <ul>
            {searchResults.map((course) => (
              <li
                key={course.id}
                className={
                  theme === "dark"
                    ? styles.searchResultItem
                    : styles.searchResultItemLight
                }
                onClick={() => navigate(`/course/${course.id}`)}
              >
                <FaSearch className={styles.searchIcon} />
                <div>{course.title}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}