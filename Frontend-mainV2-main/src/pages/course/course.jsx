import { useState, useEffect } from "react";
import axios from "axios";
import {
  Form,
  Button,
  Container,
  Row,
  Col,
  Alert,
  Spinner,
  Tabs,
  Tab,
} from "react-bootstrap";
import AddCourseSection from "./section-add";
import AddLesson from "./lesson-add";

const AddCourseForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [level, setLevel] = useState("");
  const [duration, setDuration] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [videoPreview, setVideoPreview] = useState("");
  const [categories, setCategories] = useState([]);
  const [levels, setLevels] = useState([]);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("course"); // Состояние для активной вкладки

  useEffect(() => {
    axios
      .get("https://youtalok-ustod-api-a728.twc1.net/api/category")
      .then((response) => setCategories(response.data.childCategory))
      .catch((error) => console.error("Ошибка загрузки категорий:", error));

    axios
      .get("https://youtalok-ustod-api-a728.twc1.net/api/levels")
      .then((response) => setLevels(response.data))
      .catch((error) => console.error("Ошибка загрузки уровней:", error));
  }, []);

  const userData = localStorage.getItem("data");
  const parsedData = JSON.parse(userData);
  const instructorId = parsedData?.user?.id;

  const handleSubmitCourse = async (e) => {
    e.preventDefault();

    const newCourse = {
      instructor_id: instructorId,
      title,
      description,
      price,
      category_id: categoryId,
      level,
      duration,
      thumbnail,
      video_preview: videoPreview,
    };

    setLoading(true);

    try {
      const response = await axios.post(
        "https://youtalok-ustod-api-a728.twc1.net/api/addCourse",
        newCourse
      );
      setMessage({ type: "success", text: response.data.message });
    } catch (error) {
      console.error("Ошибка при добавлении курса:", error);
      setMessage({ type: "danger", text: "Ошибка при добавлении курса" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container style={{height:"150vh"}} className="mt-4">
      <h2 className="text-center mb-4">Управление курсами</h2>

      {message && (
        <Alert variant={message.type} className="text-center">
          {message.text}
        </Alert>
      )}

      <Tabs
        activeKey={activeTab}
        onSelect={(key) => setActiveTab(key)}
        id="course-management-tabs"
        className="mb-3"
      >
        <Tab eventKey="course" title="Добавление курса">
          <Form
            onSubmit={handleSubmitCourse}
            className="p-4 border rounded shadow-sm bg-light"
          >
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Название курса</Form.Label>
                  <Form.Control
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="Введите название курса"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Цена</Form.Label>
                  <Form.Control
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    placeholder="Введите цену курса"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Описание</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Введите описание курса"
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Категория</Form.Label>
                  <Form.Select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    required
                  >
                    <option value="">Выберите категорию</option>
                    {categories.map((category) => (
                      <option
                        key={category.category_id}
                        value={category.category_id}
                      >
                        {category.category_name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Уровень</Form.Label>
                  <Form.Select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    required
                  >
                    <option value="">Выберите уровень</option>
                    {levels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Длительность</Form.Label>
                  <Form.Control
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="Введите длительность курса"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Ссылка на изображение</Form.Label>
                  <Form.Control
                    type="text"
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    placeholder="Ссылка на изображение"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Ссылка на видео-превью</Form.Label>
              <Form.Control
                type="text"
                value={videoPreview}
                onChange={(e) => setVideoPreview(e.target.value)}
                placeholder="Ссылка на видео-превью"
              />
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              className="w-100"
              disabled={loading}
            >
              {loading ? (
                <Spinner animation="border" size="sm" />
              ) : (
                "Добавить курс"
              )}
            </Button>
          </Form>
        </Tab>

        <Tab eventKey="sections" title="Добавление секций">
          <AddCourseSection />
        </Tab>

        <Tab eventKey="lessons" title="Добавление уроков">
          <AddLesson />
        </Tab>
      </Tabs>
    </Container>
  );
};

export default AddCourseForm;
