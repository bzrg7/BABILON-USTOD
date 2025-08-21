import { Card, Button, Image } from "react-bootstrap";
import { FaClock, FaBook, FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import defimage from "../../assets/img/default-image.jpg";
import styles from "./course-by-id.module.css";

export default function PurchaseCard({ course, bookmark, toggleBookmark, theme, sectionsCount }) {
  const navigate = useNavigate();
  return (
    <Card className={`sticky-top ${styles.purchaseCard}`}>
      <Card.Body>
        <Image
          src={course.thumbnail || defimage}
          alt={course.title}
          fluid
          className={styles.bannerImage}
        />
        <div>
          <div className={styles.priceTag}>
            <span className={styles.amount}>{course.price}</span>
            <span className={styles.currency}> сомон</span>
          </div>
          {course?.price > 0 ? (
            <Button
              variant="primary"
              onClick={() => navigate(`/purchase/${course.id}`)}
              className={styles.buyButton}
            >
              Купить курс
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={() => navigate(`/learn/${course.id}`)}
              className={styles.buyButton}
            >
              Перейти к обучению
            </Button>
          )}
          <div className="d-flex gap-3">
            <div className={styles.purchaseStats}>
              <div className={styles.statItem}>
                <FaClock className={styles.statIcon} /> {course.duration} часов
              </div>
              <div className={styles.statItem}>
                <FaBook className={styles.statIcon} /> {sectionsCount} разделов
              </div>
            </div>
            <div className={styles.statItem} onClick={toggleBookmark}>
              {bookmark ? (
                <FaBookmark className={styles.bookmarkIcon} />
              ) : (
                <FaRegBookmark className={styles.bookmarkIcon} />
              )}
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}