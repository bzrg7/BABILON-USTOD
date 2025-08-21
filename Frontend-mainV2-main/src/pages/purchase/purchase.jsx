import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Button, Spinner, Card, Form } from "react-bootstrap";
import styles from "./purchase.module.css";

async function fetchCourseData(id) {
  const response = await axios.get("https://youtalok-ustod-api-a728.twc1.net/api/courses");
  const courses = response.data;
  return courses.find((c) => c.id === Number.parseInt(id));
}

export default function PurchasePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCourseData = async () => {
      setLoading(true);
      try {
        const selectedCourse = await fetchCourseData(id);
        if (selectedCourse) {
          setCourse(selectedCourse);
        } else {
          setError("Курс не найден");
        }
      } catch (err) {
        console.error("Ошибка при загрузке курса:", err);
        setError("Ошибка при загрузке курса");
      } finally {
        setLoading(false);
      }
    };
    loadCourseData();
  }, [id]);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Spinner animation="border" />
        <p>Загрузка данных...</p>
      </div>
    );
  }

  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  return (
    <Container className={styles.purchasePage}>
      <Card className={styles.miniCourseCard}>
        <Card.Img variant="top" src={course.thumbnail} alt={course.title} className={styles.miniCourseImage} />
        <Card.Body className={styles.miniCourseBody}>
          <Card.Title className={styles.miniCourseTitle}>{course.title}</Card.Title>
          <h4 className={styles.miniCoursePrice}>{course.price} сомон</h4>
        </Card.Body>
      </Card>

      <div className={styles.paymentContainer}>
        <h2>Оплата</h2>
        <div className={styles.cardLogos}>
            <p>myBabilon</p>
          
        </div>
        <Form className={styles.paymentForm}>
          <Form.Group>
            <Form.Label>Номер карты</Form.Label>
            <Form.Control type="text" placeholder="1234 5678 9012 3456" />
          </Form.Group>
          <Form.Group>
            <Form.Label>Имя на карте</Form.Label>
            <Form.Control type="text" placeholder="Имя Фамилия" />
          </Form.Group>
          <div className={styles.cardDetailsRow}>
            <Form.Group>
              <Form.Label>Срок действия</Form.Label>
              <Form.Control type="text" placeholder="MM/YY" />
            </Form.Group>
            <Form.Group>
              <Form.Label>CVV</Form.Label>
              <Form.Control type="text" placeholder="123" />
            </Form.Group>
          </div>
          <div className={styles.totalAmount}>
            <h4>Итого: {course.price} сомон</h4>
          </div>
          <Button variant="primary" className={styles.payButton} onClick={() => navigate("/payment-success")}>Завершить покупку</Button>
        </Form>
      </div>
    </Container>
  );
}
