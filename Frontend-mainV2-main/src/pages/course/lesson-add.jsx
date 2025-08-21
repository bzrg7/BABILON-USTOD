import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import axios from "axios";
import {
  Form,
  Button,
  Container,
  Row,
  Col,
  Alert,
  Spinner,
} from "react-bootstrap";

const AddLesson = () => {
  const userData = localStorage.getItem("data");
  const parsedData = JSON.parse(userData);
  const instructorId = parsedData?.user?.id;
  const [courses, setCourses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [lessonData, setLessonData] = useState({
    title: "",
    video_url: "",
    content: "",
    duration: "",
    position: "",
  });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get(
        `https://youtalok-ustod-api-a728.twc1.net/api/courses/${instructorId}`
      )
      .then((response) => setCourses(response.data))
      .catch((error) => console.error("Ошибка при загрузке курсов:", error));
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      axios
        .get(
          `https://youtalok-ustod-api-a728.twc1.net/api/course_sections?course_id=${selectedCourse}`
        )
        .then((response) => setSections(response.data))
        .catch((error) => console.error("Ошибка при загрузке секций:", error));
    }
  }, [selectedCourse]);

  const handleFormat = (type) => {
    let { content } = lessonData;
    let selection = window.getSelection().toString();
    if (!selection) return;

    let formattedText = content;
    switch (type) {
      case "bold":
        formattedText = content.replace(selection, `**${selection}**`);
        break;
      case "link":
        formattedText = content.replace(selection, `[${selection}](https://example.com)`);
        break;
      case "image":
        formattedText = content.replace(selection, `![${selection}](https://example.com/image.jpg)`);
        break;
      case "table":
        formattedText += "\n\n| Заголовок 1 | Заголовок 2 |\n|-------------|-------------|\n| Значение 1  | Значение 2  |\n| Значение 3  | Значение 4  |";
        break;
      default:
        break;
    }
    setLessonData({ ...lessonData, content: formattedText });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !selectedCourse ||
      !selectedSection ||
      !lessonData.title ||
      lessonData.position === ""
    ) {
      setMessage({ type: "danger", text: "Заполните все обязательные поля!" });
      return;
    }

    setLoading(true);
    axios
      .post("https://youtalok-ustod-api-a728.twc1.net/api/lessons/add", {
        section_id: selectedSection,
        course_id: selectedCourse,
        ...lessonData,
      })
      .then(() => setMessage({ type: "success", text: "Урок добавлен!" }))
      .catch((error) => {
        console.error("Ошибка при добавлении урока:", error);
        setMessage({ type: "danger", text: "Ошибка при добавлении урока!" });
      })
      .finally(() => setLoading(false));
  };

  return (
    <Container className="mt-4 bg-light p-4 rounded shadow-sm">
      <h2 className="text-center mb-4">Добавить урок</h2>
      {message && (
        <Alert variant={message.type} className="text-center">
          {message.text}
        </Alert>
      )}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Выберите курс</Form.Label>
          <Form.Select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            required
          >
            <option value="">-- Выберите курс --</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Выберите секцию</Form.Label>
          <Form.Select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            required
          >
            <option value="">-- Выберите секцию --</option>
            {sections.map((section) => (
              <option key={section.id} value={section.id}>
                {section.title}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Название урока</Form.Label>
              <Form.Control
                type="text"
                value={lessonData.title}
                onChange={(e) =>
                  setLessonData({ ...lessonData, title: e.target.value })
                }
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Ссылка на видео</Form.Label>
              <Form.Control
                type="text"
                value={lessonData.video_url}
                onChange={(e) =>
                  setLessonData({ ...lessonData, video_url: e.target.value })
                }
              />
            </Form.Group>
          </Col>
        </Row>


        <Form.Group className="mb-3">
          <Form.Label>Контент</Form.Label>
          <div className="mb-2">
            <Button variant="secondary" size="sm" onClick={() => handleFormat("bold")} className="me-2">B</Button>
            <Button variant="secondary" size="sm" onClick={() => handleFormat("link")} className="me-2">🔗</Button>
            <Button variant="secondary" size="sm" onClick={() => handleFormat("image")} className="me-2">🖼️</Button>
            <Button variant="secondary" size="sm" onClick={() => handleFormat("table")} className="me-2">📊</Button>
          </div>
          <Row>
            <Col md={6}>
              <Form.Control
                as="textarea"
                rows={6}
                value={lessonData.content}
                onChange={(e) => setLessonData({ ...lessonData, content: e.target.value })}
              />
            </Col>
            <Col md={6} className="border p-2 bg-white">
              <h6>Предпросмотр</h6>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{lessonData.content}</ReactMarkdown>
            </Col>
          </Row>
        </Form.Group>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Длительность (минуты)</Form.Label>
              <Form.Control
                type="number"
                value={lessonData.duration}
                onChange={(e) =>
                  setLessonData({ ...lessonData, duration: e.target.value })
                }
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Позиция</Form.Label>
              <Form.Control
                type="number"
                value={lessonData.position}
                onChange={(e) =>
                  setLessonData({ ...lessonData, position: e.target.value })
                }
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Button
          variant="primary"
          type="submit"
          className="w-100"
          disabled={loading}
        >
          {loading ? <Spinner animation="border" size="sm" /> : "Добавить урок"}
        </Button>
      </Form>
    </Container>
  );
};

export default AddLesson;




