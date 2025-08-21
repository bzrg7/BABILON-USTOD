import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from 'react-markdown';
import { Accordion, Container, Row, Col, Spinner, Card, Image, Button } from "react-bootstrap";
import { BsBook, BsPlayCircle, BsArrowRight } from "react-icons/bs";
import styles from "./course-learn.module.css";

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

async function fetchCourseData(id) {
  const response = await axios.get(
    "https://youtalok-ustod-api-a728.twc1.net/api/courses"
  );
  const courses = response.data;
  return courses.find((c) => c.id === Number.parseInt(id));
}

export default function CourseLearn() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [sections, setSections] = useState([]);
  const [lessons, setLessons] = useState({});
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourseData = async () => {
      try {
        const sectionsData = await fetchSections(id);
        setSections(sectionsData);
        const selectedCourse = await fetchCourseData(id);
        if (!selectedCourse) {
          setCourse(null);
          return;
        }
        setCourse(selectedCourse);
        const lessonsData = {};
        for (const section of sectionsData) {
          lessonsData[section.id] = await fetchLessons(section.id);
        }
        setLessons(lessonsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadCourseData();
  }, [id]);

  if (loading) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container fluid className={`mt-4 ${styles.screen}`}>
      {course && (
        <Card className="mb-4 shadow border-0">
          <div
            className={styles.courseHeader}
            style={{
              // position: "relative",
              height: "300px",
              overflow: "hidden",
              borderRadius: "0.5rem"
            }}
          >
            <Image
              src={course.thumbnail}
              alt={course.title}
              fluid
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "brightness(70%)",
              }}
            />
            <div
              className={styles.overlay}
              style={{
                color: "#fff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                padding: "0 20px",
              }}
            >
              <h1 className="display-4">{course.title}</h1>
              <p className="lead">{course.description}</p>
              <div className="mt-2">
              
                {course.video_preview && (
                  <Button variant="light" href={course.video_preview} target="_blank" className="ms-2">
                    Смотреть превью
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Card>
      )}

      <Row className="p-3 flex align-items-start">
        <Col md={4} className=" p-3 border rounded">
          <h4 className="mb-3">
            <BsBook className="me-2" /> Разделы курса
          </h4>
          {sections.length === 0 ? (
            <p>Разделы отсутствуют</p>
          ) : (
            <Accordion>
              {sections.map((el, index) => (
                <Accordion.Item eventKey={index.toString()} key={el.id}>
                  <Accordion.Header>{el.title}</Accordion.Header>
                  <Accordion.Body>
                    {lessons[el.id]?.length > 0 ? (
                      lessons[el.id].map((lesson) => (
                        <div
                          key={lesson.id}
                          className="d-flex align-items-center p-2 border-bottom"
                          style={{ cursor: "pointer" }}
                          onClick={() => setSelectedLesson(lesson)}
                        >
                          <BsPlayCircle className="text-primary me-2" />
                          <span>{lesson.title}</span>
                        </div>
                      ))
                    ) : (
                      <p>Уроки отсутствуют</p>
                    )}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          )}
        </Col>

        <Col md={8} className="">
          <Card className="shadow">
          <Card.Body>
  {selectedLesson ? (
    <>
      <h3>{selectedLesson.title}</h3>
      <hr />
      <div className="text-content">
        <ReactMarkdown
          components={{
            a: ({ node, ...props }) => (
              <a {...props} target="_blank" rel="noopener noreferrer">
                {props.children}
              </a>
            ),
          }}
        >
          {selectedLesson.content}
        </ReactMarkdown>
      </div>
      {selectedLesson.video_url && (
        <div className="mt-3">
          <Button variant="primary" href={selectedLesson.video_url} target="_blank">
            Смотреть видео <BsArrowRight className="ms-2" />
          </Button>
        </div>
      )}
    </>
  ) : (
    <>
      <h3>Выберите урок для просмотра</h3>
      <p>Содержимое урока будет отображаться здесь</p>
    </>
  )}
</Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
