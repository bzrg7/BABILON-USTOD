import { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import axios from "axios";

export default function TeacherForm() {
  const URL = `https://youtalok-ustod-api-a728.twc1.net`;
  const userData = localStorage.getItem("data");
  const parsedData = JSON.parse(userData);
  const userId = parsedData?.user?.id;

  const [formData, setFormData] = useState({
    user_id: userId,
    full_name: "",
    date_of_birth: "",
    phone_number: "",
    email: "",
    country: "",
    city: "",
    skills: "",
    certificates: "",
    target: "",
    teaching_experience: "",
    portfolio_links: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.full_name ||
      !formData.date_of_birth ||
      !formData.phone_number ||
      !formData.email ||
      !formData.country ||
      !formData.city ||
      !formData.target ||
      !formData.skills
    ) {
      alert("Пожалуйста, заполните все обязательные поля.");
      return;
    }

    axios
      .post(`${URL}/api/instructors/add`, formData)
      .then((response) => {
        console.log("Response:", response.data);
        alert("Форма успешно отправлена!");
      })
      .catch((error) => {
        if (error.response) {
          console.error("Server responded with:", error.response.data);
          alert("Ошибка: " + error.response.data.error);
        } else {
          console.error("Request failed:", error.message);
          alert("Ошибка при отправке запроса: " + error.message);
        }
      });
  };

  return (
    <Form
      onSubmit={handleSubmit}
      className="p-4 border w-100 rounded shadow-sm"
    >
      <Row className="mb-3">
        <Col md={6}>
          <Form.Group controlId="full_name">
            <Form.Label>ФИО*</Form.Label>
            <Form.Control
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder="Введите ФИО"
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="date_of_birth">
            <Form.Label>Дата рождения*</Form.Label>
            <Form.Control
              type="date"
              name="date_of_birth"
              value={formData.date_of_birth}
              onChange={handleChange}
              placeholder="dd.mm.yyyy"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group controlId="phone_number">
            <Form.Label>Номер телефона*</Form.Label>
            <Form.Control
              type="text"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              placeholder="Введите номер телефона"
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="email">
            <Form.Label>Электронная почта*</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Введите почту"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group controlId="country">
            <Form.Label>Страна*</Form.Label>
            <Form.Control
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="Введите страну"
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="city">
            <Form.Label>Город*</Form.Label>
            <Form.Control
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Введите город"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group controlId="skills">
            <Form.Label>Навыки*</Form.Label>
            <Form.Control
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Введите свои навыки"
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="target">
            <Form.Label>Цель*</Form.Label>
            <Form.Control
              type="text"
              name="target"
              value={formData.target}
              onChange={handleChange}
              placeholder="Почему вы хотите стать наставником?"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group controlId="teaching_experience">
            <Form.Label>Учительский опыт</Form.Label>
            <Form.Control
              type="text"
              name="teaching_experience"
              value={formData.teaching_experience}
              onChange={handleChange}
              placeholder="Введите свой опыт преподования"
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="certificates">
            <Form.Label>Сертификаты</Form.Label>
            <Form.Control
              type="text"
              name="certificates"
              value={formData.certificates}
              onChange={handleChange}
              placeholder="Введите названия своих сертификатов (через запятую)"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={12}>
          <Form.Group controlId="portfolio_links">
            <Form.Label>Ссылка на портфолио</Form.Label>
            <Form.Control
              type="text"
              name="portfolio_links"
              value={formData.portfolio_links}
              onChange={handleChange}
              placeholder="Ссылка на портфолио"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Button style={{color:"white"}} type="submit" variant="warning" className="w-100">
        Отправить форму
      </Button>
    </Form>
  );
}
