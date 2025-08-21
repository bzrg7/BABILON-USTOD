import { useState, useEffect } from "react";
import axios from "axios";
import {
  Button,
  Form,
  Container,
  Row,
  Col,
  Alert,
  Spinner,
} from "react-bootstrap";

const AddCourseSection = () => {
    const userData = localStorage.getItem("data");
    const parsedData = JSON.parse(userData);
    const instructorId = parsedData?.user?.id;
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [title, setTitle] = useState("");
  const [position, setPosition] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get(
        `https://youtalok-ustod-api-a728.twc1.net/api/courses/${instructorId}`
      )
      .then((response) => setCourses(response.data))
      .catch((error) => console.error("Ошибка загрузки курсов:", error));
  }, []);

  const handleAddSection = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !title || position === "") {
      setMessage("Все поля обязательны!");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "https://youtalok-ustod-api-a728.twc1.net/api/course_sections/add",
        {
          course_id: selectedCourse,
          title,
          position,
        }
      );

      if (response.status === 201) {
        setMessage("Секция успешно добавлена!");
        setTitle("");
        setPosition("");
      }
    } catch (error) {
      setMessage("Ошибка при добавлении секции.");
      console.error("Ошибка:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={6}>
          <div className="bg-light p-4 rounded shadow-sm">
            <h2 className="mb-4 text-center">Добавить секцию</h2>
            <Form onSubmit={handleAddSection}>
              <Form.Group controlId="courseSelect">
                <Form.Label>Выберите курс:</Form.Label>
                <Form.Control
                  as="select"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  <option value="">Выберите курс</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>

              <Form.Group controlId="title">
                <Form.Label>Название секции:</Form.Label>
                <Form.Control
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Введите название секции"
                />
              </Form.Group>

              <Form.Group controlId="position">
                <Form.Label>Позиция:</Form.Label>
                <Form.Control
                  type="number"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  placeholder="Введите позицию"
                />
              </Form.Group>

              <Button
                variant="primary"
                type="submit"
                disabled={loading}
                className="w-100"
              >
                {loading ? (
                  <Spinner animation="border" size="sm" />
                ) : (
                  "Добавить секцию"
                )}
              </Button>
            </Form>

            {message && (
              <Alert
                variant={message.includes("успешно") ? "success" : "danger"}
                className="mt-4 text-center"
              >
                {message}
              </Alert>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default AddCourseSection;
