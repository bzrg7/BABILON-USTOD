"use client";

import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import styles from "./category-page.module.css";
import { useSelector } from "react-redux";
import { FaChalkboardTeacher, FaMoneyBillWave } from "react-icons/fa";

export default function CategoryPage() {
  const params = useParams();
  const id = params?.id;
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(null);
  const [instructors, setInstructors] = useState({});
  const {mode:theme}=useSelector((store)=>store.mode)
  const defaultImage = '/default-image.jpg';

  useEffect(() => {
    async function fetchCourses() {
      try {
        const response = await axios.get("https://youtalok-ustod-api-a728.twc1.net/api/courses");
        setCourses(response.data);
        setLoading(false);
  
        const instructorIds = [...new Set(response.data.map(course => course.instructor_id))]; 
        const instructorData = {};
        await Promise.all(instructorIds.map(async (id) => {
          const res = await axios.get(`https://youtalok-ustod-api-a728.twc1.net/api/getById?id=${id}`);
          instructorData[id] = res.data.username; 
        }));
  
        setInstructors(instructorData);
      } catch (error) {
        console.error(error);
        setError("Ошибка загрузки курсов, попробуйте позже.");
        setLoading(false);
      }
    }
  
    fetchCourses();
  }, []);
  

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `https://youtalok-ustod-api-a728.twc1.net/api/categories`
        );
        const categoryData = response.data.find(
          (cat) => cat.category_id === Number.parseInt(id)
        );
        if (categoryData) {
          setCategory(categoryData);
        } else {
          setError("Категория не найдена.");
        }
      } catch (err) {
        console.error(err);
        setError("Ошибка при загрузке категории.");
      }
    };

    fetchCategories();
  }, [id]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div className={styles.categoryPage}>
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={styles.content}
        >
          {loading ? (
            <Col xs={12} className="text-center">
              <Spinner animation="border" className={styles.spinner} />
              <p className={styles.loadingText}>Загрузка курсов...</p>
            </Col>
          ) : error ? (
            <Col xs={12} className="text-center">
              <p className={styles.errorText}>{error}</p>
            </Col>
          ) : courses.length > 0 ? (
            <Row className="g-4">
              {courses.map((course) => (
                <Col xs={12} sm={12} md={6} lg={4} key={course.id}>
                  <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <div
                      className={
                        theme === "dark"
                          ? styles.courseCard
                          : styles.courseCardLight
                      }
                    >
                      <motion.img
                        src={course.thumbnail || defaultImage}
                        alt={course.title}
                        className={styles.courseImage}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <motion.div
                        className={styles.courseContent}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <h3
                          className={
                            theme === "dark"
                              ? styles.courseTitle
                              : styles.courseTitleLight
                          }
                        >
                          {course.title}
                        </h3>
                        <p
                          className={
                            theme === "dark"
                              ? styles.courseDescription
                              : styles.courseDescriptionLight
                          }
                        >
                          {course.description.slice(0, 32)}...
                        </p>
                        <div className={styles.courseInfo}>
                          <p
                            className={
                              theme === "dark"
                                ? styles.courseInstructor
                                : styles.courseInstructorLight
                            }
                          >
                            <FaChalkboardTeacher className={styles.icon} />
                            <span>
                              Наставник:{" "}
                              <strong>
                                {instructors[course.instructor_id] ||
                                  "Загрузка..."}
                              </strong>
                            </span>
                          </p>
                          <p
                            className={
                              theme === "dark"
                                ? styles.coursePrice
                                : styles.coursePriceLight
                            }
                          >
                            <FaMoneyBillWave className={styles.icon} />
                            <span>
                              <strong>{course.price} сомони</strong>
                            </span>
                          </p>

                          {course.average_rating ? (
                            <p
                              className={
                                theme === "dark"
                                  ? styles.courseInstructor
                                  : styles.courseInstructorLight
                              }
                            >
                              <span>
                                Рейтинг:{" "}
                                <strong>
                                  {Array(course.average_rating)
                                    .fill("⭐")
                                    .join("")}
                                    ({course.user_rate})
                                </strong>
                              </span>
                            </p>
                          ) : (
                            <p
                              className={
                                theme === "dark"
                                  ? styles.courseInstructor
                                  : styles.courseInstructorLight
                              }
                            >
                              <span>Рейтинг: Не определено</span>
                            </p>
                          )}
                        </div>
                        <motion.button
                          onClick={() => navigate(`/course/${course.id}`)}
                          className={styles.detailsButton}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Подробнее
                        </motion.button>
                      </motion.div>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          ) : (
            <Col xs={12}>
              <p className={styles.noCourses}>Курсы не найдены.</p>
            </Col>
          )}
        </motion.div>
      </Container>
    </div>
  );
}
