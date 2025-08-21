import { Button } from "react-bootstrap";
import styles from "./course-by-id.module.css";

export default function CourseBanner({ course, theme }) {
  return (
    <div className={styles.courseBanner}>
      <div className={`d-flex gap-2 align-items-center ${styles.bannerOverlay}`}>
        <h1 className={styles.bannerTitle}>{course.title}</h1>
        <div className={styles.bannerRating}></div>
        {course.video_preview && (
          <Button
            variant="light"
            href={course.video_preview}
            target="_blank"
            className={styles.previewButton}
          >
            Смотреть превью
          </Button>
        )}
      </div>
    </div>
  );
}