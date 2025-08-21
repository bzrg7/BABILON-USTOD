import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import styles from "./course-by-id.module.css";
import CourseBanner from "../../components/course-by-id/course-by-id-banner";
import CourseStats from "../../components/course-by-id/course-by-id-state";
import InstructorInfo from "../../components/course-by-id/course-by-id-instructor";
import CourseCurriculum from "../../components/course-by-id/course-by-id-curriculum";
import PurchaseCard from "../../components/course-by-id/course-by-id-purchase";
import axios from "axios";
async function fetchCourseData(id) {
  const response = await axios.get(
    "https://youtalok-ustod-api-a728.twc1.net/api/courses"
  );
  const courses = response.data;
  return courses.find((c) => c.id === Number.parseInt(id));
}

async function fetchInstructorName(instructorId) {
  const response = await axios.get(
    `https://youtalok-ustod-api-a728.twc1.net/api/getById?id=${instructorId}`
  );
  return response.data.username || "Неизвестный";
}

async function fetchSections(courseId) {
  const response = await axios.get(
    `https://youtalok-ustod-api-a728.twc1.net/api/course_sections?course_id=${courseId}`
  );
  return response.data || [];
}

async function fetchLessons(sectionId) {
  const response = await axios.get(
    `https://youtalok-ustod-api-a728.twc1.net/api/lessons?section_id=${sectionId}`
  );
  return response.data || [];
}

async function fetchFavorites(userId) {
  const response = await axios.get(
    `https://youtalok-ustod-api-a728.twc1.net/api/favorites?user_id=${userId}`
  );
  return response.data || [];
}

async function addFavorite(userId, courseId) {
  await axios.post(
    "https://youtalok-ustod-api-a728.twc1.net/api/favorites/add",
    {
      user_id: userId,
      course_id: courseId,
    }
  );
}

async function removeFavorite(userId, courseId) {
  await axios.delete(
    "https://youtalok-ustod-api-a728.twc1.net/api/favorites/delete",
    {
      data: { user_id: userId, course_id: courseId },
    }
  );
}

export default function CourseById() {
  const [starsShow, setStarsShow] = useState(true);
  const params = useParams();
  const { mode } = useSelector((store) => store.mode);
  const theme = localStorage.getItem("mode") || "light";

  const user = JSON.parse(localStorage.getItem("data"))?.user;
  const id = params?.id;

  const [course, setCourse] = useState(null);
  const [instructorName, setInstructorName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [sections, setSections] = useState([]);
  const [lessonsBySection, setLessonsBySection] = useState({});
  const [favorites, setFavorites] = useState([]);
  const [bookmark, setBookmark] = useState(false);
  useEffect(() => {
    const loadCourseData = async () => {
      setLoading(true);
      try {
        const selectedCourse = await fetchCourseData(id);
        if (!selectedCourse) {
          setCourse(null);
          return;
        }
        setCourse(selectedCourse);

        const instructor = await fetchInstructorName(
          selectedCourse.instructor_id
        );
        setInstructorName(instructor);

        const sectionsData = await fetchSections(selectedCourse.id);
        setSections(sectionsData);

        const lessonsData = {};
        for (const section of sectionsData) {
          lessonsData[section.id] = await fetchLessons(section.id);
        }
        setLessonsBySection(lessonsData);

        const favoritesData = await fetchFavorites(user.id);
        setFavorites(favoritesData);

        const isCourseInFavorites = favoritesData.some(
          (fav) => fav.course_id === selectedCourse.id
        );
        setBookmark(isCourseInFavorites);
      } catch (err) {
        console.error(err);
        setError("Ошибка при загрузке данных курса.");
      } finally {
        setLoading(false);
      }
    };

    loadCourseData();
  }, [id, user?.id]);

  const toggleBookmark = async () => {
    try {
      if (bookmark) {
        await removeFavorite(user.id, course.id);
      } else {
        await addFavorite(user.id, course.id);
      }
      setBookmark(!bookmark);
    } catch (err) {
      console.error("Ошибка при обновлении избранного:", err);
    }
  };


  if (loading) {
    return (
      <div className={`${styles.loadingContainer} ${styles[theme]}`}>
        <Spinner animation="border" className={styles.spinner} />
        <p>Загрузка курса...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${styles.errorContainer} ${styles[theme]}`}>
        <div className={styles.error}>{error}</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={`${styles.loadingContainer} ${styles[theme]}`}>
        <Spinner animation="border" className={styles.spinner} />
        <p>Загрузка курса...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${styles.errorContainer} ${styles[theme]}`}>
        <div className={styles.error}>{error}</div>
      </div>
    );
  }

  return (
    <div className={`${styles.coursePage} ${styles[theme]}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Row className="mt-4">
            <Col md={8}>
              <Card className="mb-4 shadow">
                <Card.Body>
                  {course && <CourseBanner course={course} theme={theme} />}
                  <CourseStats
                    course={{ ...course, sectionsCount: sections.length }}
                    starsShow={starsShow}
                    setStarsShow={setStarsShow}
                    user={user}
                    theme={theme}
                  />
                  <InstructorInfo
                    instructorName={instructorName}
                    theme={theme}
                  />
                </Card.Body>
              </Card>

              <Card className="mb-4 shadow">
                <Card.Body>
                  <h3>Описание курса</h3>
                  <p>{course.description}</p>
                </Card.Body>
              </Card>

              <CourseCurriculum
                sections={sections}
                lessonsBySection={lessonsBySection}
                theme={theme}
              />
            </Col>

            <Col md={4}>
              <PurchaseCard
                course={course}
                bookmark={bookmark}
                toggleBookmark={toggleBookmark}
                theme={theme}
                sectionsCount={sections.length}
              />
            </Col>
          </Row>
        </motion.div>
      </Container>
    </div>
  );
}
